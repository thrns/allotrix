const nodemailer = require('nodemailer');
const  {getRandomEmail} = require("../../constants/allotmentEmailList")
const { parentPort, workerData } = require('worker_threads');

require('dotenv').config();

async function authDetect(data) {

    const { to, subject, html } = data;

    const fromEmail = getRandomEmail();

    let transporter = nodemailer.createTransport({
        service: 'gmail',
        host: "smtp.gmail.com",
        port: 587,
        auth: {
            user: process.env.APP_EMAIL, 
            pass: process.env.APP_PASSWORD  
        }
    });
    let mailOptions = {
        from: fromEmail, 
        // List of receivers
        to: to, 

        subject: subject, 

        html: html, 
 
    };


    // Send mail with defined transport object
    transporter.sendMail(mailOptions, (error, info) => {

        if (error) {
            return console.log(error);
        }
        console.log('Message sent: %s', info.messageId);
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    });
}

if (parentPort) {
    authDetect(workerData)
      .then(result => parentPort.postMessage({ result }))
      .catch(error => parentPort.postMessage({ error: error.message }));
  } else {
    module.exports = authDetect;
  }
  