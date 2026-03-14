const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "youremail@gmail.com",
    pass: "yourapppassword"
  }
});

const mailOptions = {
  from: "youremail@gmail.com",
  to: "youremail@gmail.com",
  subject: "Node.js Email Test",
  text: "Hello from Node.js!"
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log("Email sent: " + info.response);
  }
});