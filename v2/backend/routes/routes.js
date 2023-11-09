const express = require('express');
const { Worker } = require('worker_threads');
const router = express.Router();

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

router.post('/create-pages', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/createSpreadsheet.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/get-og-and-dup_chk', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/getOGandDUP_CHKData.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/get-waitlist-data', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/getWaitlistData.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/get-com-data', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/getCOMData.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/update-sheet', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/UpdateCOMData.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/delete-data', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/DeleteData.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/sheet-ids', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/getSheetIds.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/create-new-sheet', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/CreateNewSheet.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/delete-sheet', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/DeleteSheet.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/send-email', async (req, res) => {
  try {
    const result = await runWorker('./functions/emails/sendEmails.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

router.post('/get-all-sheets', async (req, res) => {
  try {
    const result = await runWorker('./functions/sheets/getAllSheets.js', req.body);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).send('Error processing request');
  }
});

module.exports = router;
