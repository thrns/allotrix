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

async function fetchData(sheets, spreadsheetId, sheetName) {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: spreadsheetId,
      range: `${sheetName}!A:Z`,
    });

    const values = response.data.values;
    const valuesWithoutHeader = values ? values.slice(1) : [];

    //console.log("Values without header:", valuesWithoutHeader);
    return values;
  } catch (error) {
    console.error('Error fetching sheet data:', error);
    throw error;
  }
}

if (parentPort) {
  getCOMData(workerData)
    .then(result => parentPort.postMessage({ result }))
    .catch(error => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = getCOMData;
}
