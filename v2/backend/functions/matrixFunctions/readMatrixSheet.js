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

async function readMatrixSheet(req) {
  const { sheetLink, committeeName } = req;

  const spreadsheetId = extractSpreadsheetId(sheetLink);

  if (!spreadsheetId) {
    throw new Error('Invalid Spreadsheet URL');
  }

  const auth = await api.client();
  const sheets = google.sheets({ version: 'v4', auth });

  // Get spreadsheet metadata, including the sheet names
  const spreadsheetData = await sheets.spreadsheets.get({
    spreadsheetId: spreadsheetId,
  });

  const sheetNames = spreadsheetData.data.sheets.map(sheet => sheet.properties.title);
  const committeesData = {}; // Store pertinency data for each committee

  // Determine whether to fetch all sheets or a specific one
  const sheetsToFetch = committeeName ? [committeeName] : sheetNames;

  for (const sheetName of sheetsToFetch) {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId,
      range: `${sheetName}!A2:C`, // Assuming header is in the first row
    });

    const rows = response.data.values || [];

    const committeeData = {
      mostPertinent: [],
      moderatelyPertinent: [],
      leastPertinent: [],
    };

    // Populate the committee data based on the columns (A, B, C)
    for (const row of rows) {
      if (row[0]) committeeData.mostPertinent.push(row[0]); // Column A
      if (row[1]) committeeData.moderatelyPertinent.push(row[1]); // Column B
      if (row[2]) committeeData.leastPertinent.push(row[2]); // Column C
    }

    // Store the data for this committee
    committeesData[sheetName] = committeeData;
  }

  console.log(`Data fetched from spreadsheet ${spreadsheetId}:`, committeesData);

  return committeesData;
}

if (parentPort) {
  readMatrixSheet(workerData)
    .then((result) => parentPort.postMessage({ result }))
    .catch((error) => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = readMatrixSheet;
}
