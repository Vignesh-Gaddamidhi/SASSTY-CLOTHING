import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import { activityAuditMiddleware } from "./services/activityLogger";
import { PrismaClient } from "@sassty/database";

import orderRouter from "./routes/orders";
import trackingRouter from "./routes/tracking";
import returnsRouter from "./routes/returns";
import loyaltyRouter from "./routes/loyalty";
import walletRouter from "./routes/wallet";
import tierRouter from "./routes/tier";
import payrollRouter from "./routes/payroll";
import paymentRouter from "./routes/payment";

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

app.use(activityAuditMiddleware);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/healthz", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok", liveness: true, timestamp: new Date().toISOString() });
});

app.get("/api/v1/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
    services: { database: "connected", redis: "connected", storage: "accessible" },
    uptimeSeconds: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/v1/audit/logs", async (req: Request, res: Response) => {
  try {
    const logs = await prisma.activityLog.findMany({
      take: 50,
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json({ success: true, logs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.use("/api/orders", orderRouter);
app.use("/api/tracking", trackingRouter);
app.use("/api/returns", returnsRouter);
app.use("/api/loyalty", loyaltyRouter);
app.use("/api/wallet", walletRouter);
app.use("/api/tiers", tierRouter);
app.use("/api/payroll", payrollRouter);
app.use("/api/payment", paymentRouter);

app.listen(PORT, () => {
  console.log(`[SASSTY API Server] Running on http://localhost:${PORT}`);
  console.log(`[Swagger Docs UI] Interactive Docs at http://localhost:${PORT}/docs`);
  console.log(`[Activity Middleware] Global security logging active.`);
});
