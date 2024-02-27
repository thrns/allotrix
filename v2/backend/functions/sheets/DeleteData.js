const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager');
const { parentPort, workerData } = require('worker_threads');

async function DeleteData(data) {
  const api = assignApi();
  if (!api) {
    throw new Error('All APIs are busy. Please try again later.');
  }

  const auth = await api.client();
  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = data.sheet;
  const rowIndex = data.rowIndex;
  const sheetId = data.comId;

  console.log(spreadsheetId);
  console.log(rowIndex);
  console.log(sheetId);

  const request = {
    spreadsheetId,
    resource: {
      requests: [
        {
          deleteDimension: {
            range: {
