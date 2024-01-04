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

    // Find the maximum length among the three lists to ensure all rows are populated
    const maxLength = Math.max(
      details.mostPertinent.length,
      details.moderatelyPertinent.length,
      details.leastPertinent.length
    );

    const values = [['mostPertinent', 'moderatelyPertinent', 'leastPertinent']]; // Headers

    // Loop through and populate all rows
    for (let i = 0; i < maxLength; i++) {
      values.push([
        details.mostPertinent[i] || '', // Place the country or an empty string
        details.moderatelyPertinent[i] || '', 
        details.leastPertinent[i] || ''
      ]);
    }

    const updateRequest = {
      spreadsheetId,
      range: `${committee}!A1:C${values.length}`, // Adjusting range based on values length
      valueInputOption: 'RAW',
      resource: {
        values,
      },
    };

    await sheets.spreadsheets.values.update(updateRequest);
  };

  // Rename the default "Sheet1" to the first committee name
  const firstCommittee = Object.keys(data)[0];
  await renameFirstSheet(matrixSpreadsheetId, firstCommittee);
  await renameFirstSheet(allotmentSpreadsheetId, firstCommittee);

  let isFirstSheet = true;
  for (const [committee, details] of Object.entries(data)) {
    await updateSheet(matrixSpreadsheetId, committee, details, isFirstSheet);
    await updateSheet(allotmentSpreadsheetId, committee, details, isFirstSheet);
    isFirstSheet = false; // For next sheets, we don't rename "Sheet1"
  }

  // Set sharing permissions to "Anyone with the link can edit"
  const setSharingPermissions = async (spreadsheetId) => {
    await drive.permissions.create({
      fileId: spreadsheetId,
      requestBody: {
        role: 'writer',
        type: 'anyone',
      },
    });
  };

  await setSharingPermissions(matrixSpreadsheetId);
  await setSharingPermissions(allotmentSpreadsheetId);

  const matrixSheetUrl = `https://docs.google.com/spreadsheets/d/${matrixSpreadsheetId}/edit`;
  const allotmentSheetUrl = `https://docs.google.com/spreadsheets/d/${allotmentSpreadsheetId}/edit`;

  console.log(`Sheets created: ${matrixTitle} and ${allotmentTitle}`);
  console.log(`Matrix Sheet URL: ${matrixSheetUrl}`);
  console.log(`Allotment Sheet URL: ${allotmentSheetUrl}`);

  return {
    matrixSheetUrl,
    allotmentSheetUrl,
  };
}

if (parentPort) {
  createAndPopulateSheets(workerData)
    .then((result) => parentPort.postMessage({ result }))
    .catch((error) => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = createAndPopulateSheets;
}
