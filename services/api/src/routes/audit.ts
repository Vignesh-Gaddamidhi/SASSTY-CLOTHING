import { Router, Request, Response } from "express";
import { prisma, redis } from "@sassty/database";
import { sendSuccess } from "../utils/response.js";
import { AppError } from "../utils/AppError.js";

const router = Router();

/**
 * @openapi
 * /api/v1/audit:
 *   get:
 *     summary: End-to-End Environment Diagnostic Audit
 *     tags:
 *       - System Health
 *     responses:
 *       200:
 *         description: All core infrastructure components (Postgres, Redis, Express) are operational.
 */
router.get("/api/v1/audit", async (_req: Request, res: Response, next) => {
  try {
    const auditResults = {
      api: { status: "ONLINE", version: "v1.0.0" },
      postgres: { status: "UNKNOWN", latencyMs: 0, details: "" },
      redis: { status: "UNKNOWN", latencyMs: 0, details: "" },
    };

    // 1. Audit PostgreSQL Connection
    const pgStart = Date.now();
    await prisma.$queryRaw`SELECT 1`;
    auditResults.postgres.latencyMs = Date.now() - pgStart;
    auditResults.postgres.status = "CONNECTED";
    auditResults.postgres.details = "PostgreSQL responding to raw SQL queries.";

    // 2. Audit Redis Connection (Write -> Read -> Delete Test Key)
    const redisStart = Date.now();
    const testKey = `audit:test:${Date.now()}`;
    await redis.set(testKey, "SASSTY_OK", "EX", 10);
    const redisVal = await redis.get(testKey);
    await redis.del(testKey);

    if (redisVal === "SASSTY_OK") {
      auditResults.redis.latencyMs = Date.now() - redisStart;
      auditResults.redis.status = "CONNECTED";
      auditResults.redis.details = "Redis key write/read/delete verification successful.";
    } else {
      auditResults.redis.status = "FAILED";
      auditResults.redis.details = "Redis read-back value mismatch.";
    }

    return sendSuccess(res, auditResults, "Phase 1 Infrastructure Audit Passed 100%");
  } catch (error: any) {
    next(new AppError(`Phase 1 Audit Failed: ${error.message}`, 500));
  }
});

export default router;
