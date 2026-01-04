import { sendEmail } from "../config/mail.js";

export const sendVerificationEmail = async (user, token) => {
  const link = `${process.env.CLIENT_URL || ""}/verify-email?token=${token}&email=${encodeURIComponent(
    user.email
  )}`;
  const html = `<p>Hello ${user.name},</p>
    <p>Please verify your email to activate your account.</p>
    <p><a href="${link}">Verify Email</a></p>
    <p>If the button doesn't work, copy this URL: ${link}</p>`;
  await sendEmail({ to: user.email, subject: "Verify your email", html });
};

export const sendWelcomeEmail = async (user) => {
  const html = `<p>Welcome ${user.name}!</p><p>Your account is verified. You can now login and start validating leads.</p>`;
  await sendEmail({ to: user.email, subject: "Welcome aboard", html });
};
