
const nodemailer = require("nodemailer");

function createTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 587);

  const secure =
    String(process.env.SMTP_SECURE || "")
      .trim()
      .toLowerCase() === "true" || port === 465;

  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s/g, "");

  if (!host || !user || !pass) {
    const missing = [
      !host && "SMTP_HOST",
      !user && "SMTP_USER",
      !pass && "SMTP_PASS",
    ].filter(Boolean).join(", ");

    throw new Error(`Email service is not configured. Missing: ${missing}`);
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

// OTP email function
async function sendOtpEmail({ to, name, otp, expiresMinutes = 5 }) {
  const transporter = createTransporter();

  return transporter.sendMail({
    from: `"PromptLab" <${process.env.SMTP_USER}>`,
    to,
    subject: "Your Password Reset OTP",
    html: `
      <h2>Hello ${name || "User"},</h2>
      <p>Your password reset OTP is:</p>
      <h1>${otp}</h1>
      <p>This OTP expires in ${expiresMinutes} minutes.</p>
      <p>If you did not request this, please ignore this email.</p>
    `,
  });
}

// SMTP connection verification
async function verifyEmailConnection() {
  try {
    const transporter = createTransporter();
    await transporter.verify();

    console.log("Gmail SMTP connection verified successfully.");
    return true;
  } catch (error) {
    console.error("Gmail SMTP verification failed:", error.message);
    return false;
  }
}

module.exports = {
  sendOtpEmail,
  verifyEmailConnection,
};
