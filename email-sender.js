require("dotenv").config();
const nodemailer = require("nodemailer");

const { GMAIL_USER, GMAIL_APP_PASSWORD, EMAIL_TO } = process.env;

if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !EMAIL_TO) {
  console.error(
    "Missing email configuration. Complete GMAIL_USER, GMAIL_APP_PASSWORD, and EMAIL_TO in your .env file."
  );
  process.exitCode = 1;
} else {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD,
    },
  });

  async function sendTestEmail() {
    try {
      const info = await transporter.sendMail({
        from: `Node.js Checkpoint <${GMAIL_USER}>`,
        to: EMAIL_TO,
        subject: "My first Node.js email",
        text: "Hello! This test email was sent with Node.js and Nodemailer.",
      });

      console.log("Email sent successfully.");
      console.log("Message ID:", info.messageId);
    } catch (err) {
      console.error("Email could not be sent:", err.message);
    }
  }

  sendTestEmail();
}
