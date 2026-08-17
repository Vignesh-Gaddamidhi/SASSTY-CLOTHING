import { Router, Request, Response } from "express";
import { redis } from "@sassty/database";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.setHeader("Content-Type", "application/json");
  res.status(200).json({
    success: true,
    status: "healthy",
    service: "@sassty/api",
    timestamp: new Date().toISOString(),
    uptimeSeconds: process.uptime()
  });
});

router.get("/redis", async (req: Request, res: Response) => {
  try {
    const pingStatus = await redis.ping();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({
      success: true,
      redisStatus: pingStatus === "PONG" ? "ONLINE" : "OFFLINE",
      redisPing: pingStatus
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      redisStatus: "OFFLINE",
      error: err.message
    });
  }
});

router.get("/ping", (req: Request, res: Response) => {
  res.status(200).send("pong");
});

export default router;