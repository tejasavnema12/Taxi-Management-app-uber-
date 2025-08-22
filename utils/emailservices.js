const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendResetEmail = async (email, resetLink) => {
 return transporter.sendMail({
   from: process.env.EMAIL_USER,
   to: email,
   subject: "Password Reset Request",
   html: `
     <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px; border: 1px solid #ddd; border-radius: 10px; max-width: 500px; margin: auto;">
       <h2 style="color: #333;">Reset Your Password</h2>
       <p style="font-size: 16px; color: #555;">
         Click the button below to reset your password:
       </p>
       <a href="${resetLink}">
         style="background-color: #007bff; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block; margin: 10px 0;">
         Reset Password
       </a>
       <p style="font-size: 14px; color: #999;">
         If you did not request this, please ignore this email. The link will expire in 5 minutes.
       </p>
     </div>
   `,
 });
};
module.exports = { sendResetEmail };
