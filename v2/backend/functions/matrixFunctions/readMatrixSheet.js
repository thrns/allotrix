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
