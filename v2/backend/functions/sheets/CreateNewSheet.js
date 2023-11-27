const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { doubleDelegationCommitteeColumnNames, committeeColumnNames } = require("../../constants/sheetConstants");
const { parentPort, workerData } = require('worker_threads');

async function CreateNewSheet(data) {
  console.log(data);

  const api = assignApi();
  if (!api) {
    throw new Error('All APIs are busy. Please try again later.');
  }

  try {
    // INIT ALL INSTANCES
    const auth = await api.client();
    const sheets = google.sheets({ version: "v4", auth });
    const spreadsheetId = data.sheet;

    const committeePages = [];
    Object.values(data.Committee).forEach((item) => {
      committeePages.push(item.name);
    });

    const newPageCount = committeePages.length
    //---------process--------//

    // Create New pages
    await createNewPages(sheets, committeePages, spreadsheetId);

    const [newSheetIds, newSheetNames] = await getSheetData(sheets, spreadsheetId);
    console.log("New Sheet IDs:", newSheetIds);
    console.log("New Sheet Names:", newSheetNames);

    //SET HEADERS
    await setHeaders(sheets, newSheetIds, newSheetNames, newPageCount, spreadsheetId);
    console.log("Headers are successfully set");

    const sheetIdNameMap = newSheetNames.reduce((acc, sheetName, index) => {
        acc[sheetName] = newSheetIds[index];
        return acc;
      }, {});
  
    console.log(sheetIdNameMap);
  
    return sheetIdNameMap;

  } catch (error) {
    console.error("Error processing job:", error);
    throw error;
  }
}

//--------SUB FUNCTIONS------//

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

//CREATE NEW PAGES IN SHEETS
async function createNewPages(sheets, pageList, spreadsheetId) {
  const PageLen = pageList.length;
  for (let i = 0; i < PageLen; i++) {
    const sheetTitle = pageList[i];
    const request = {
      spreadsheetId: spreadsheetId,
      resource: {
        requests: [
          {
            addSheet: {
              properties: {
                title: sheetTitle,
              },
            },
          },
        ],
      },
    };
    await sheets.spreadsheets.batchUpdate(request);
    console.log(`Sheet '${sheetTitle}' created.`);
  }
}

async function setHeaders(sheets, newSheetIds, newSheetNames, newPageCount, spreadsheetId) {
  const startIndex = newSheetNames.length - newPageCount;

  for (let i = startIndex; i < newSheetNames.length; i++) {
    const sheetName = newSheetNames[i];
    const sheetId = newSheetIds[i];

    const doubleDelegation = sheetName.toLowerCase().includes("double delegation");
    const headerValues = doubleDelegation ? doubleDelegationCommitteeColumnNames : committeeColumnNames;
    const headerValuesOBJ = headerValues.map((name) => ({
      userEnteredValue: { stringValue: name },
    }));

    const headerRequest = {
      spreadsheetId: spreadsheetId,
      resource: {
        requests: [
          {
            updateCells: {
              range: {
                sheetId: sheetId,
                startRowIndex: 0,
                startColumnIndex: 0,
              },
              rows: [
                {
                  values: headerValuesOBJ,
                },
              ],
              fields: "userEnteredValue",
            },
          },
        ],
      },
    };

    await sheets.spreadsheets.batchUpdate(headerRequest);
    console.log(`Sheet headers for '${sheetName}' are updated.`);
  }
}

if (parentPort) {
  CreateNewSheet(workerData)
    .then(result => parentPort.postMessage({ result }))
    .catch(error => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = CreateNewSheet;
}
