import nodemailer from "nodemailer";
import { logger } from "./logger.js";

const isDev = process.env.NODE_ENV !== "production";

// Create Nodemailer Transporter
export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.ethereal.email",
  port: parseInt(process.env.SMTP_PORT || "587", 10),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * Send Transactional Email
 */
export async function sendEmail(options: SendEmailOptions): Promise<boolean> {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || "SASSTY CLOTHING <noreply@sassty.com>",
      to: options.to,
      subject: options.subject,
      html: options.html,
    });

    logger.info(
      { messageId: info.messageId, recipient: options.to },
      "?? Verification Email dispatched successfully."
    );

    // In dev mode with Ethereal test accounts, log test preview URL
    if (isDev && info.messageId && nodemailer.getTestMessageUrl(info)) {
      logger.info(`?? Email Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }

    return true;
  } catch (error) {
    logger.error({ error, recipient: options.to }, "? Failed to dispatch transactional email.");
    return false;
  }
}
