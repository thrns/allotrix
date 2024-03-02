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

