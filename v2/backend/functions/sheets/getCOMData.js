const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { parentPort, workerData } = require('worker_threads');

async function getCOMData(data) {
  const api = assignApi();
  if (!api) {
    throw new Error('All APIs are busy. Please try again later.');
  }

  try {
    const auth = await api.client();
    const sheets = google.sheets({ version: "v4", auth });
    const spreadsheetId = data.sheet;
    const sheetName = data.comName;

    const response = await fetchData(sheets, spreadsheetId, sheetName);
    console.log(`Request processed by API: ${api.name}`);
    
    return response;
  } catch (err) {
    console.error("Error: ", err);
    throw err;
  }
}

