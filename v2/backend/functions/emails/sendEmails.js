const nodemailer = require('nodemailer');
const  {getRandomEmail} = require("../../constants/allotmentEmailList")
const { parentPort, workerData } = require('worker_threads');

require('dotenv').config();

async function sendEmails(data) {

    const { to, cc, subject, html, attachments } = data;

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
        // List of CC receivers
        cc: cc, 
        subject: subject, 
        //text: text, 
        html: html, 
        // List of attachments
        attachments: attachments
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
    sendEmails(workerData)
      .then(result => parentPort.postMessage({ result }))
      .catch(error => parentPort.postMessage({ error: error.message }));
  } else {
    module.exports = sendEmails;
  }
  