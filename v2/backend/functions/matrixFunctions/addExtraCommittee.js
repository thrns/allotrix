require('dotenv').config();
const { google } = require('googleapis');
const { parentPort, workerData } = require('worker_threads');
const { assignApi } = require('../../ApiStateManager');

const api = assignApi();
if (!api) {
  throw new Error('All APIs are busy. Please try again later.');
}

// Helper function to extract spreadsheet ID from URL
function extractSpreadsheetId(url) {
    const regex = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

async function addExtraCommittee(req) {
  const { data, matrixSpreadsheetLink, allotmentSpreadsheetLink } = req;

  try {
    const auth = await api.client();
    const sheets = google.sheets({ version: 'v4', auth });
    const allotmentSpreadsheetId = await extractSpreadsheetId(matrixSpreadsheetLink);
    const matrixSpreadsheetId = await extractSpreadsheetId(allotmentSpreadsheetLink);

    // Check if a sheet with the given title exists
    const checkIfSheetExists = async (spreadsheetId, title) => {
      try {
        const spreadsheet = await sheets.spreadsheets.get({
          spreadsheetId,
        });
        const sheet = spreadsheet.data.sheets.find(
          (sheet) => sheet.properties.title === title
        );
        return !!sheet;
      } catch (error) {
        console.error(`Error checking if sheet exists: ${error.message}`);
        throw new Error(`Failed to check if sheet ${title} exists.`);
      }
    };

    const updateSheet = async (spreadsheetId, committee, details) => {
      try {
        const sheetExists = await checkIfSheetExists(spreadsheetId, committee);

        if (!sheetExists) {
          // Add new sheet if it doesn't exist
          const addSheetRequest = {
            spreadsheetId,
            resource: {
              requests: [
                {
                  addSheet: {
                    properties: {
                      title: committee,
                      gridProperties: {
                        rowCount: 100,
                        columnCount: 3,
                      },
                    },
                  },
                },
              ],
            },
          };

          try {
            await sheets.spreadsheets.batchUpdate(addSheetRequest);
          } catch (error) {
            console.error(`Error adding sheet: ${error.message}`);
            throw new Error(`Failed to add sheet ${committee}`);
          }
        }

        // Find the maximum length among the three lists to ensure all rows are populated
        const maxLength = Math.max(
          details.mostPertinent.length,
          details.moderatelyPertinent.length,
          details.leastPertinent.length
        );

        const values = [['mostPertinent', 'moderatelyPertinent', 'leastPertinent']]; // Headers

        // Loop through and populate all rows
        for (let i = 0; i < maxLength; i++) {
          values.push([
            details.mostPertinent[i] || '', // Place the country or an empty string
            details.moderatelyPertinent[i] || '',
            details.leastPertinent[i] || ''
          ]);
        }

        const updateRequest = {
          spreadsheetId,
          range: `${committee}!A1:C${values.length}`, // Adjusting range based on values length
          valueInputOption: 'RAW',
          resource: {
            values,
          },
        };

        try {
          await sheets.spreadsheets.values.update(updateRequest);
        } catch (error) {
          console.error(`Error updating sheet ${committee}: ${error.message}`);
          throw new Error(`Failed to update sheet ${committee}`);
        }
      } catch (error) {
        console.error(`Error processing committee ${committee}: ${error.message}`);
        throw error;
      }
    };

    // Loop through committees and add them to the matrix and allotment sheets
    for (const [committee, details] of Object.entries(data)) {
      await updateSheet(matrixSpreadsheetId, committee, details);
      await updateSheet(allotmentSpreadsheetId, committee, details);
    }

    return true;

  } catch (error) {
    console.error(`Error in addExtraCommittee: ${error.message}`);
    throw new Error('An error occurred while processing the committee data.');
  }
}

if (parentPort) {
  addExtraCommittee(workerData)
    .then((result) => parentPort.postMessage({ result }))
    .catch((error) => parentPort.postMessage({ error: error.message }));
} else {
  module.exports = addExtraCommittee;
}
