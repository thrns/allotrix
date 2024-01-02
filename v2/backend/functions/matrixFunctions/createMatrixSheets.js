require('dotenv').config();
const { google } = require('googleapis');
const { parentPort, workerData } = require('worker_threads');
const { assignApi } = require('../../ApiStateManager');

const api = assignApi();
if (!api) {
  throw new Error('All APIs are busy. Please try again later.');
}

async function createAndPopulateSheets(req) {
  const { data, name } = req;
  const date = new Date().toISOString().split('T')[0]; // Current date in YYYY-MM-DD format

  const auth = await api.client();
  const sheets = google.sheets({ version: 'v4', auth });
  const drive = google.drive({ version: 'v3', auth });

  const matrixTitle = `matrix-${name}-${date}`;
  const allotmentTitle = `allotmentMatrix-${name}-${date}`;

  const renameFirstSheet = async (spreadsheetId, newTitle) => {
    const renameRequest = {
      spreadsheetId: spreadsheetId,
      resource: {
        requests: [
          {
            updateSheetProperties: {
              properties: {
                sheetId: 0, // ID for the first (default) sheet
                title: newTitle, // Rename "Sheet1" to the first committee name
              },
              fields: 'title',
            },
          },
        ],
      },
    };

    await sheets.spreadsheets.batchUpdate(renameRequest);
  };

  const createSheet = async (title) => {
    const resource = {
      properties: {
        title: title,
      },
    };

    const response = await sheets.spreadsheets.create({ resource });
    return response.data.spreadsheetId;
  };

  const matrixSpreadsheetId = await createSheet(matrixTitle);
  const allotmentSpreadsheetId = await createSheet(allotmentTitle);

  const updateSheet = async (spreadsheetId, committee, details, isFirstSheet) => {
    if (!isFirstSheet) {
      const addSheetRequest = {
        spreadsheetId,
        resource: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: committee,
                  gridProperties: {
                    rowCount: 100,
                    columnCount: 3,
                  },
                },
              },
            },
          ],
        },
      };
      await sheets.spreadsheets.batchUpdate(addSheetRequest);
    }
