const {transport} = require("../config/nodemailer");

function sendEmail (mailOptions) {
      transport.sendMail({
        from:mailOptions.from,
        to:mailOptions.to,
        subject:mailOptions.subject,
        text:mailOptions.text
      }) 
}


console.log("email sent successfully!!");


module.exports={
    transport,sendEmail
}