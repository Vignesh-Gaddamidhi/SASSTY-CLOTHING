import { Router, Request, Response } from "express";

const router = Router();

/**
 * @openapi
 * /healthz:
 *   get:
 *     summary: Kubernetes & Docker Container Liveness Check
 *     tags:
 *       - System Health
 *     responses:
 *       200:
 *         description: Server is online and responsive.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 uptime:
 *                   type: number
 *                   example: 124.5
 */
router.get("/healthz", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

/**
 * @openapi
 * /api/v1/health:
 *   get:
 *     summary: Detailed System Diagnostic Status
 *     tags:
 *       - System Health
 *     responses:
 *       200:
 *         description: Comprehensive diagnostic info on API runtime.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: healthy
 *                 service:
 *                   type: string
 *                   example: SASSTY-CLOTHING API Engine
 *                 version:
 *                   type: string
 *                   example: v1.0.0
 *                 timestamp:
 *                   type: string
 *                   example: 2026-08-04T12:00:00.000Z
 *                 environment:
 *                   type: string
 *                   example: development
 */
router.get("/api/v1/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
    service: "SASSTY-CLOTHING API Engine",
    version: "v1.0.0",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

export default router;
