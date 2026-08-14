import { Request } from "express";
import { prisma } from "@sassty/database";
import { logger } from "../config/logger.js";

/**
 * Log user login attempts for security auditing
 */
export async function recordLoginAttempt(
  userId: string,
  req: Request,
  status: "SUCCESS" | "FAILED"
): Promise<void> {
  try {
    const ipAddress = (req.ip || req.headers["x-forwarded-for"] || "127.0.0.1").toString();
    const userAgent = req.headers["user-agent"] || "Unknown Client";

    await prisma.loginHistory.create({
      data: {
        userId,
        ipAddress,
        userAgent,
        status,
      },
    });
  } catch (error) {
    logger.error({ error, userId }, "Failed to record login audit entry.");
  }
}
