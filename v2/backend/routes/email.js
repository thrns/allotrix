const express = require('express');
const { Worker } = require('worker_threads');
const emailRouter = express.Router();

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

emailRouter.post('/allotment', async (req, res) => {
  try {
    const result = await runWorker('./functions/emails/sendEmails.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});

emailRouter.post('/auth-detect', async (req, res) => {
  try {
    const result = await runWorker('./functions/emails/authDetect.js', req.body);
    console.log(`Job completed with result:`, result);
    res.status(200).send(result);
  } catch (error) {
    console.error('Error in allotment email route:', error);
    res.status(500).send('Error processing request');
  }
});

module.exports = emailRouter;
