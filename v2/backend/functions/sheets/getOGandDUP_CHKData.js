const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager'); // Adjust the path if needed
const { parentPort, workerData } = require('worker_threads');

async function getOGandDUP_CHK(data) {
    console.log("data received:", data);

    const apiClientInfo = assignApi();
    if (!apiClientInfo) {
        throw new Error('All APIs are busy. Please try again later.');
    }

    try {
        const auth = await apiClientInfo.client();
        const sheets = google.sheets({ version: "v4", auth });
        const spreadsheetId = data.sheet;

        console.log("spreadsheetId:", spreadsheetId);

        const ogSheetData = await getOGSheet(sheets, spreadsheetId);
        console.log("OG Sheet data successfully retrieved:");

        const dup_chkSheetData = await getDUP_CHKSheet(sheets, spreadsheetId);
        console.log("DUP_CHK Sheet data successfully retrieved:");

        const sheetData = {
            ogSheetData,
            dup_chkSheetData,
        };

        console.log('sheetData:', sheetData);
        console.log(`Request processed by API: ${apiClientInfo.name}`);
        
        return sheetData;
    } catch (error) {
        console.error("Error processing request:", error);
        throw error;
    }
}

async function getOGSheet(sheets, spreadsheetId) {
    try {
        const sheetName = 'OG';

        // Getting all values from the sheet
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: spreadsheetId,
