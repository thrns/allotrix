const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { parentPort, workerData } = require('worker_threads');

async function deleteSheet(data) {
  console.log("entered func");

  const api = assignApi();
  if (!api) {
    throw new Error('All APIs are busy. Please try again later.');
  }

  const auth = await api.client();
  const sheets = google.sheets({ version: "v4", auth });

  const spreadsheetId = data.sheet;
  const sheetId = data.sheetId;

  // Delete the sheet
  const request = {
    spreadsheetId: spreadsheetId,
    resource: {
      requests: [
        {
          deleteSheet: {
            sheetId: sheetId,
          },
        },
      ],
    },
  };

  try {
    const response = await sheets.spreadsheets.batchUpdate(request);
    console.log(response.data);
  } catch (error) {
    console.error('Error deleting sheet: ', error);
    throw error;
  }
}

if (parentPort) {
  deleteSheet(workerData)
    .then(result => parentPort.postMessage({ result }))
    .catch(error => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = deleteSheet;
}
