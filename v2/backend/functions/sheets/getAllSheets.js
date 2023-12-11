const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { parentPort, workerData } = require('worker_threads');

async function getAllSheets(data) {
  const api = assignApi();
  if (!api) {
    throw new Error('All APIs are busy. Please try again later.');
  }

  const auth = await api.client();
  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = data.sheet;

  const response = await fetchData(sheets, spreadsheetId);

  return response;
}

async function fetchData(sheets, spreadsheetId) {
  try {
    // Get the list of sheets in the spreadsheet
    const sheetInfo = await sheets.spreadsheets.get({
      spreadsheetId,
    });

    // Extract sheet names
    const sheetNames = sheetInfo.data.sheets.map(sheet => sheet.properties.title);

    // Create ranges array for all sheets
    const ranges = sheetNames.map(sheetName => `${sheetName}!A:AZ`);

    const result = await sheets.spreadsheets.values.batchGet({
      spreadsheetId,
      ranges,
    });

    console.log(`${result.data.valueRanges.length} ranges retrieved.`);
    return result.data.valueRanges;
  } catch (error) {
    console.error('Error fetching sheet data:', error);
    throw error;
  }
}

if (parentPort) {
  getAllSheets(workerData)
    .then(result => parentPort.postMessage({ result }))
    .catch(error => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = getAllSheets;
}
