const express = require('express');
const { Worker } = require('worker_threads');
const matrixRouter = express.Router();

const runWorker = (workerFile, data) => {
  return new Promise((resolve, reject) => {
    const worker = new Worker(workerFile, { workerData: data });

    worker.on('message', (message) => {
      if (message.error) {
        reject(new Error(message.error));
      } else {
        resolve(message.result);
      }
    });

    worker.on('error', reject);
    worker.on('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
};

matrixRouter.post('/createMatrixSheets', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/createMatrixSheets.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});

matrixRouter.post('/readMatrixSheet', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/readMatrixSheet.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});
matrixRouter.post('/deleteCommittee', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/deleteMatrixCommitteeSheet.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});

matrixRouter.post('/getMatrixSheetIds', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/getMatrixSheetIds.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});

matrixRouter.post('/deleteMatrixCountries', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/deleteMatrixCountries.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});

matrixRouter.post('/addNewMatrixCountries', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/addNewMatrixCountries.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});


matrixRouter.post('/addExtraCommittee', async (req, res) => {
  try {
    const result = await runWorker('./functions/matrixFunctions/addExtraCommittee.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});








module.exports = matrixRouter;
