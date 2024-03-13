const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { parentPort, workerData } = require('worker_threads');

async function updateCOMData(data) {
  const api = assignApi();
  if (!api) {
    throw new Error('All APIs are busy. Please try again later.');
  }

  const auth = await api.client();
  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = data.sheet;
  const dataToPaste = [data.comData];
  const comIndex = data.comIndex;
  const sheetName = data.comName;

  try {
    console.log("data: ", dataToPaste);
    const pasteRange = `${sheetName}!A${comIndex}:AZ`;

    const pasteResponse = await sheets.spreadsheets.values.update({
      spreadsheetId: spreadsheetId,
      range: pasteRange,
      valueInputOption: 'RAW',
      requestBody: {
        values: dataToPaste,
      },
    });

    console.log(`Pasted com data to range: ${pasteRange}`);
    console.log(`Request processed by API: ${api.name}`);
  } catch (error) {
    console.error('Error processing sheet data:', error);
    throw error;
  }
}

if (parentPort) {
  updateCOMData(workerData)
    .then(result => parentPort.postMessage({ result }))
    .catch(error => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = updateCOMData;
}
