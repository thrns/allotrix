require('dotenv').config();
const { google } = require('googleapis');
const { parentPort, workerData } = require('worker_threads');
const { assignApi } = require('../../ApiStateManager');

// Helper function to extract spreadsheet ID from URL
function extractSpreadsheetId(url) {
  const regex = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

const api = assignApi();
if (!api) {
  throw new Error('All APIs are busy. Please try again later.');
}

async function deleteMatrixCommitteeSheet(req) {
  const { sheetLink, sheetId} = req;

  const spreadsheetId = extractSpreadsheetId(sheetLink);
  try {
    const auth = await api.client();
    const sheets = google.sheets({ version: 'v4', auth });

    // Delete the committee sheet from Google Sheets
    const response = await sheets.spreadsheets.batchUpdate({
      spreadsheetId: spreadsheetId,
      resource: {
        requests: [
          {
            deleteSheet: {
              sheetId: sheetId
            }
          }
        ]
      }
    });

    return response.data;
  } catch (error) {
    console.error('Error deleting committee from Google Sheet:', error);
    throw error;
  }
  
}

if (parentPort) {
    deleteMatrixCommitteeSheet(workerData)
    .then((result) => parentPort.postMessage({ result }))
    .catch((error) => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = deleteMatrixCommitteeSheet;
}
