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

async function deleteMatrixCountries(req) {
  const { sheetLink, committeeName, countries, sheetId } = req;

  const spreadsheetId = extractSpreadsheetId(sheetLink);
  if (!spreadsheetId) {
    throw new Error('Invalid Spreadsheet URL');
  }

  try {
    const auth = await api.client();
    const sheets = google.sheets({ version: 'v4', auth });

    // Get the sheet ID for the committee (worksheet) we are working with
    const sheetIds = sheetId;
    if (!sheetIds) {
      throw new Error(`Sheet with name "${committeeName}" not found`);
    }

    // Fetch data from the committee sheet
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${committeeName}!A2:C`,
    });

    const rows = response.data.values || [];

    // If no rows exist, return early
    if (!rows.length) {
      return { success: true, message: `No data found in ${committeeName}` };
    }

    // Prepare the updated columns by removing the countries and shifting up
    let mostPertinentCol = [];
    let modPertinentCol = [];
    let leastPertinentCol = [];

    // Iterate through each row and filter out the countries to be deleted
    for (let row of rows) {
      const [mostPertinent, moderatelyPertinent, leastPertinent] = row;

      // Filter out countries in each pertinency column
      if (mostPertinent && !countries.includes(mostPertinent)) {
