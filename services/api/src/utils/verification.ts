import crypto from "crypto";
import { prisma } from "@sassty/database";
import { sendEmail } from "../config/mailer.js";

/**
 * Generate a 6-digit numeric OTP code
 */
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Create verification record and dispatch email
 */
export async function createAndSendVerification(email: string, fullName: string): Promise<void> {
  const token = crypto.randomBytes(32).toString("hex");
  const otpCode = generateOTP();
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 Minutes validity

  // Save to Database
  await prisma.verificationToken.create({
    data: {
      email,
      token,
      otpCode,
      expiresAt,
    },
  });

  const verificationLink = `http://localhost:3000/verify-email?token=${token}&email=${encodeURIComponent(email)}`;

  // Styled HTML Template
  const htmlTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #000; text-align: center;">SASSTY CLOTHING</h2>
      <hr style="border: none; border-top: 1px solid #eee;" />
      <p>Hello <strong>${fullName}</strong>,</p>
      <p>Thank you for creating an account with SASSTY CLOTHING. Please verify your email address using the 6-digit OTP code below or by clicking the verification link.</p>
      
      <div style="background-color: #f4f4f4; padding: 15px; text-align: center; border-radius: 6px; font-size: 24px; font-weight: bold; letter-spacing: 4px; margin: 20px 0;">
        ${otpCode}
      </div>

      <p style="text-align: center;">
        <a href="${verificationLink}" style="background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">Verify Email Address</a>
      </p>

      <p style="color: #666; font-size: 12px; margin-top: 30px; text-align: center;">
        This code and verification link will expire in 15 minutes. If you did not create an account, please ignore this email.
      </p>
    </div>
  `;

  await sendEmail({
    to: email,
    subject: "Verify Your SASSTY CLOTHING Account",
    html: htmlTemplate,
  });
}
