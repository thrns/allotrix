const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { pageList, waitlistColumnNames, committeeColumnNames, doubleDelegationCommitteeColumnNames } = require("../../constants/sheetConstants");
const { parentPort, workerData } = require('worker_threads');

async function CreateSpreadSheet(data) {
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

    const pages = [...pageList, ...committeePages];
    console.log("pages = ", pages);

    //---------process--------//

    // GET SHEET DATA
    const [sheetIds, sheetNames] = await getSheetData(sheets, spreadsheetId);
    console.log("Sheet IDs:", sheetIds);
    console.log("Sheet Names:", sheetNames);

    // DELETE SHEET PAGES
    await deleteSheetPages(sheets, sheetIds, sheetNames, spreadsheetId);
    console.log("deleted pages");

    // RENAME FIRST PAGE -> OG
    await renameFirstPage(sheets, sheetIds, sheetNames, spreadsheetId);

    // Create New pages
    await createNewPages(sheets, pages, spreadsheetId);

    //GET NEWLY CREATED PAGE DATA
    const [newSheetIds, newSheetNames] = await getSheetData(sheets, spreadsheetId);
    console.log("New Sheet IDs:", newSheetIds);
    console.log("New Sheet Names:", newSheetNames);

    //SET HEADERS
    await setHeaders(sheets, newSheetIds, newSheetNames, spreadsheetId);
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

// TO GET FIRST ROW OF THE SHEET
async function getFirstSheetRowData(sheets, spreadsheetId) {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: spreadsheetId,
    range: "OG!A1:Z1",
  });

  const firstRowValues = response.data.values;
  return firstRowValues;
}

// TO DELETE ALL PAGES IN SHEETS
async function deleteSheetPages(sheets, sheetIds, sheetNames, spreadsheetId) {
  console.log("entered del func");
  for (let i = 1; i < sheetIds.length; i++) {
    const sheetId = sheetIds[i];
    const deleteRequest = {
      spreadsheetId: spreadsheetId,
      resource: {
        requests: [
          {
            deleteSheet: {
              sheetId: sheetId,
            },
          },
        ],
      },
    };
    await sheets.spreadsheets.batchUpdate(deleteRequest);
    console.log(`Sheet "${sheetNames[i]}" deleted.`);
    console.log(`Sheet "${sheetIds[i]}" deleted.`);
  }
}

//RENAME THE FIRST SHEET TO OG
async function renameFirstPage(sheets, sheetIds, sheetNames, spreadsheetId) {
  try {
    const renameRequest = {
      spreadsheetId: spreadsheetId,
      resource: {
        requests: [
          {
            updateSheetProperties: {
              properties: {
                sheetId: sheetIds[0],
                title: "OG",
              },
              fields: "title",
            },
          },
        ],
      },
    };

    console.log("Rename Request:", JSON.stringify(renameRequest, null, 2));

    const response = await sheets.spreadsheets.batchUpdate(renameRequest);
    console.log("Batch Update Response:", response.data);
