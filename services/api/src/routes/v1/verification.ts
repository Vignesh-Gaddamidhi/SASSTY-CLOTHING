import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import { prisma } from "@sassty/database";
import { createAndSendVerification } from "../../utils/verification.js";
import { sendSuccess } from "../../utils/response.js";
import { AppError } from "../../utils/AppError.js";

const router = Router();

const verifyOtpSchema = z.object({
  email: z.string().email(),
  otpCode: z.string().length(6, { message: "OTP code must be exactly 6 digits" }),
});

const verifyTokenSchema = z.object({
  token: z.string(),
});

const resendSchema = z.object({
  email: z.string().email(),
});

/**
 * @openapi
 * /api/v1/auth/verification/verify-otp:
 *   post:
 *     summary: Verify account using 6-digit OTP code
 *     tags:
 *       - Verification
 */
router.post("/verify-otp", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, otpCode } = verifyOtpSchema.parse(req.body);

    // Find active verification record
    const record = await prisma.verificationToken.findFirst({
      where: {
        email,
        otpCode,
        expiresAt: { gt: new Date() },
      },
    });

    if (!record) {
      throw new AppError("Invalid or expired OTP code.", 400);
    }

    // Mark User as email verified
    await prisma.user.update({
      where: { email },
      data: { isEmailVerified: true },
    });

    // Delete used verification tokens
    await prisma.verificationToken.deleteMany({ where: { email } });

    return sendSuccess(res, null, "Email address verified successfully.");
  } catch (error: any) {
    if (error instanceof z.ZodError)
      return next(new AppError("Validation Error", 400, error.issues));
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/auth/verification/verify-link:
 *   post:
 *     summary: Verify account using email link token
 *     tags:
 *       - Verification
 */
router.post("/verify-link", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = verifyTokenSchema.parse(req.body);

    const record = await prisma.verificationToken.findUnique({
      where: { token },
    });

    if (!record || record.expiresAt < new Date()) {
      throw new AppError("Invalid or expired verification link.", 400);
    }

    await prisma.user.update({
      where: { email: record.email },
      data: { isEmailVerified: true },
    });

    await prisma.verificationToken.deleteMany({ where: { email: record.email } });

    return sendSuccess(res, null, "Email address verified successfully.");
  } catch (error: any) {
    if (error instanceof z.ZodError)
      return next(new AppError("Validation Error", 400, error.issues));
    next(error);
  }
});

/**
 * @openapi
 * /api/v1/auth/verification/resend:
 *   post:
 *     summary: Resend OTP and verification link to user email
 *     tags:
 *       - Verification
 */
router.post("/resend", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = resendSchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new AppError("User account not found.", 404);
    if (user.isEmailVerified) throw new AppError("Email is already verified.", 400);

    // Remove old tokens
    await prisma.verificationToken.deleteMany({ where: { email } });

    // Send fresh OTP and Link
    await createAndSendVerification(user.email, user.fullName);

    return sendSuccess(res, null, "Verification OTP and link dispatched to your email.");
  } catch (error: any) {
    if (error instanceof z.ZodError)
      return next(new AppError("Validation Error", 400, error.issues));
    next(error);
  }
});

export default router;
