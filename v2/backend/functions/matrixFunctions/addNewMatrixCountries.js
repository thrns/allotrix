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

async function addMatrixCountries(req) {
  const { sheetLink, committeeName, mostPertinent, moderatelyPertinent, leastPertinent, sheetId } = req;

  const spreadsheetId = extractSpreadsheetId(sheetLink);
  if (!spreadsheetId) {
    throw new Error('Invalid Spreadsheet URL');
  }

  try {
    const auth = await api.client();
    const sheets = google.sheets({ version: 'v4', auth });

    // Get the sheet ID for the committee (worksheet) we are working with
    const sheetIds = sheetId
    if (!sheetIds) {
      throw new Error(`Sheet with name "${committeeName}" not found`);
    }

    // Fetch current data from the committee sheet
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${committeeName}!A2:C`,
    });

    const rows = response.data.values || [];
    let mostPertinentCol = [], modPertinentCol = [], leastPertinentCol = [];

    // Extract existing data and append new countries without duplicates
    rows.forEach((row) => {
      const [mostPertinentItem, moderatelyPertinentItem, leastPertinentItem] = row;
      if (mostPertinentItem) mostPertinentCol.push(mostPertinentItem);
      if (moderatelyPertinentItem) modPertinentCol.push(moderatelyPertinentItem);
      if (leastPertinentItem) leastPertinentCol.push(leastPertinentItem);
    });

    // Combine new and existing countries, and remove duplicates
    mostPertinentCol = [...new Set([...mostPertinentCol, ...mostPertinent])];
    modPertinentCol = [...new Set([...modPertinentCol, ...moderatelyPertinent])];
    leastPertinentCol = [...new Set([...leastPertinentCol, ...leastPertinent])];

    // Create rows with the updated country lists
    const maxLength = Math.max(mostPertinentCol.length, modPertinentCol.length, leastPertinentCol.length);
    const updatedRows = [];
    for (let i = 0; i < maxLength; i++) {
      updatedRows.push([
        mostPertinentCol[i] || '',
        modPertinentCol[i] || '',
        leastPertinentCol[i] || '',
      ]);
    }

    // Update the sheet with the new countries
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${committeeName}!A2:C`,
      valueInputOption: 'RAW',
      resource: {
        values: updatedRows,
      },
    });

    return { success: true, message: `Countries added successfully to ${committeeName}` };
  } catch (error) {
    console.error('Error adding countries to Google Sheet:', error);
    throw error;
  }
}

if (parentPort) {
  addMatrixCountries(workerData)
    .then((result) => parentPort.postMessage({ result }))
    .catch((error) => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = addMatrixCountries;
}
