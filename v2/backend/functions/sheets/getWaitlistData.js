const { google } = require("googleapis");
const { assignApi } = require('../../ApiStateManager'); 
const { parentPort, workerData } = require('worker_threads');

const getWaitlistData = async (data) => {
    const apiClientInfo = assignApi();
    if (!apiClientInfo) {
        throw new Error('All APIs are busy. Please try again later.');
    }

    try {
        const auth = await apiClientInfo.client();
        const sheets = google.sheets({ version: "v4", auth });
        const spreadsheetId = data.sheet;

        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: spreadsheetId,
            range: `WAITLIST!A:Z`,
        });

        const values = response.data.values;
        console.log(`Request processed by API: ${apiClientInfo.name}`);

        return values;  

    } catch (error) {
        console.error('Error fetching sheet data:', error);
        throw error;
    }
}

if (parentPort) {
    getWaitlistData(workerData)
      .then(result => parentPort.postMessage({ result }))
      .catch(error => parentPort.postMessage({ error: error.message }));
} else {
    module.exports = getWaitlistData;
}
