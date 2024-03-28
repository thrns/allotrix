const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager'); // Import assignApi function from ApiStateManager
const { parentPort, workerData } = require('worker_threads');


function extractSpreadsheetId(url) {
    const regex = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  }

  const api = assignApi();
if (!api) {
  throw new Error('All APIs are busy. Please try again later.');
}


async function getMatrixSheetIds(req) {

    const { sheetLink} = req;


  try {
    // INIT ALL INSTANCES
    const auth = await api.client(); 
    const sheets = google.sheets({ version: "v4", auth });
    const spreadsheetId = extractSpreadsheetId(sheetLink)

    //---------process--------//
    console.log('process starting');
    const [newSheetIds, newSheetNames] = await getSheetData(sheets, spreadsheetId);
    console.log("New Sheet IDs:", newSheetIds);
    console.log("New Sheet Names:", newSheetNames);

    const sheetIdNameMap = newSheetNames.reduce((acc, sheetName, index) => {
      acc[sheetName] = newSheetIds[index];
      return acc;
    }, {});

    console.log(sheetIdNameMap);
    console.log(`Request processed by API: ${api.name}`);

    return sheetIdNameMap;
  } catch (error) {
    console.error("Error processing job:", error);
    throw error;
  }
}

//--------SUB FUNCTIONS------//

// TO GET SHEET DATA
async function getSheetData(sheets, spreadsheetId) {
  try {
    const response = await sheets.spreadsheets.get({
      spreadsheetId: spreadsheetId,
      ranges: [],
    });

    const sheetsData = response.data.sheets;
    const sheetIds = sheetsData.map((sheet) => sheet.properties.sheetId);
    const sheetNames = sheetsData.map((sheet) => sheet.properties.title);
    const allSheetsData = [sheetIds, sheetNames];
    return allSheetsData;
  } catch (error) {
    console.error(error);
  }
}

if (parentPort) {
    getMatrixSheetIds(workerData)
    .then(result => parentPort.postMessage({ result }))
    .catch(error => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = getMatrixSheetIds;
}
