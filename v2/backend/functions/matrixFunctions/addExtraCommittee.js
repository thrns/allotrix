require('dotenv').config();
const { google } = require('googleapis');
const { parentPort, workerData } = require('worker_threads');
const { assignApi } = require('../../ApiStateManager');

const api = assignApi();
if (!api) {
  throw new Error('All APIs are busy. Please try again later.');
}

// Helper function to extract spreadsheet ID from URL
function extractSpreadsheetId(url) {
    const regex = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

async function addExtraCommittee(req) {
  const { data, matrixSpreadsheetLink, allotmentSpreadsheetLink } = req;

  try {
    const auth = await api.client();
    const sheets = google.sheets({ version: 'v4', auth });
    const allotmentSpreadsheetId = await extractSpreadsheetId(matrixSpreadsheetLink);
    const matrixSpreadsheetId = await extractSpreadsheetId(allotmentSpreadsheetLink);

    // Check if a sheet with the given title exists
    const checkIfSheetExists = async (spreadsheetId, title) => {
      try {
        const spreadsheet = await sheets.spreadsheets.get({
          spreadsheetId,
        });
        const sheet = spreadsheet.data.sheets.find(
          (sheet) => sheet.properties.title === title
        );
        return !!sheet;
      } catch (error) {
        console.error(`Error checking if sheet exists: ${error.message}`);
        throw new Error(`Failed to check if sheet ${title} exists.`);
      }
    };

    const updateSheet = async (spreadsheetId, committee, details) => {
      try {
        const sheetExists = await checkIfSheetExists(spreadsheetId, committee);

        if (!sheetExists) {
          // Add new sheet if it doesn't exist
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

          try {
