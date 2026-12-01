const nodemailer=require('nodemailer')

require('dotenv').config()
let sendemail=async(email,username)=>{
//create a transporter
//compose your message
//send the email
const transporter=  await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:Process.env.GMAILPASS

    }
})


let messageformat={
    from: process.env.GMAILUSER, // sender address
    to:email, // list of recipients
    subject: "ACCOUNT CREATION", // subject line
    text: `HI,${username} your account is created`, // plain text body
    html: `<b>HI,${username} your account is created</b>`, // HTML body
  };
await transporter.sendMail(messageformat)
console.log("Email sent successfully")
}
module.exports=sendemail;