const nodemailer = require('nodemailer');

// Create a transporter object using SMTP transport
let transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com', // Replace with your email
    pass: 'your-app-password' // Replace with your app password
  }
});

// Email options
let mailOptions = {
  from: 'your-email@gmail.com', // Replace with your email
  to: 'your-email@gmail.com', // Replace with your email
  subject: 'Hello from Node.js',
  text: 'This is a test email sent from Node.js using nodemailer!'
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});