import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import { activityAuditMiddleware } from "./services/activityLogger";
import { PrismaClient } from "@sassty/database";

// Import API Routers
import authRouter from "./routes/auth";
import ordersRoutes from "./routes/orders";
import posRoutes from "./routes/pos";
import fulfillmentRoutes from "./routes/fulfillment";
import shippingRoutes from "./routes/shippingCarriers";
import trackingRoutes from "./routes/tracking";
import returnsRoutes from "./routes/returns";
import customerRoutes from "./routes/customerRoutes"; // 👈 Day 78 Customer Router
import testingRoutes from "./routes/testing";
import loyaltyRoutes from "./routes/loyalty";
import walletRoutes from "./routes/wallet";
import tierRoutes from "./routes/tier";
import payrollRoutes from "./routes/payroll";
import paymentRoutes from "./routes/payment";
import analyticsRoutes from "./routes/analytics";
import aiRoutes from "./routes/ai";
import notificationRouter from "./routes/notifications";
import searchRouter from "./routes/search";
import pwaRouter from "./routes/pwa";
import securityRouter from "./routes/security";
import cacheRouter from "./routes/cache";
import mediaRouter from "./routes/media";
import performanceRouter from "./routes/performance";
import devopsRouter from "./routes/devops";
import superadminRouter from "./routes/superadmin";
import vendorRouter from "./routes/vendor";
import catalogRouter from "./routes/catalog";
import categoriesRoutes from "./routes/categories";
import brandsRoutes from "./routes/brands";
import collectionsRoutes from "./routes/collections";
import variantsRoutes from "./routes/variants";
import skusRoutes from "./routes/skus";
import qrTagsRoutes from "./routes/qrTags";
import cmsRouter from "./routes/cms";
import currencyRouter from "./routes/currency";
import localizationRouter from "./routes/localization";
import telemetryRouter from "./routes/telemetry";
import docsRouter from "./routes/docs";
import databaseRouter from "./routes/database";
import deployRouter from "./routes/deploy";
import marketingRouter from "./routes/marketingRoutes";

import { expressRedisCache } from "./middleware/redisCache";
import { expressAuditLogger } from "./middleware/auditLogger";
import { expressTenantContextResolver } from "./middleware/tenantContext";
import { expressXssSanitizer, helmetSecurityHeaders } from "./middleware/securitySanitizer";
import { createRateLimiter, RATE_LIMIT_TIERS } from "./middleware/rateLimiter";

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4001;

// Global Security & Parser Middleware
app.use(cors());
app.use(helmetSecurityHeaders);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(expressTenantContextResolver);
app.use(expressXssSanitizer);
app.use(expressAuditLogger);
app.use(activityAuditMiddleware);

// Swagger Documentation
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health Checks
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

// Domain API Routers
app.use("/api/auth", authRouter);
app.use("/api/catalog", catalogRouter);
app.use("/api/catalog/variants", variantsRoutes);
app.use("/api/catalog/skus", skusRoutes);
app.use("/api/catalog/qr-tags", qrTagsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/brands", brandsRoutes);
app.use("/api/collections", collectionsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/orders/pos", posRoutes);
app.use("/api/orders/fulfillment", fulfillmentRoutes);
app.use("/api/orders/shipping", shippingRoutes);
app.use("/api/tracking", trackingRoutes);
app.use("/api/returns", returnsRoutes);
app.use("/api/customers", customerRoutes); // 👈 MOUNTS /api/customers
app.use("/api/testing", testingRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/marketing", marketingRouter);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/notifications", notificationRouter);
app.use("/api/pwa", pwaRouter);
app.use("/api/security", securityRouter);
app.use("/api/cache", cacheRouter);
app.use("/api/media", mediaRouter);
app.use("/api/performance", performanceRouter);
app.use("/api/devops", devopsRouter);
app.use("/api/superadmin", superadminRouter);
app.use("/api/vendor", vendorRouter);
app.use("/api/cms", cmsRouter);
app.use("/api/currency", currencyRouter);
app.use("/api/localization", localizationRouter);
app.use("/api/telemetry", telemetryRouter);
app.use("/api/docs", docsRouter);
app.use("/api/database", databaseRouter);
app.use("/api/deploy", deployRouter);
app.use("/api/loyalty", loyaltyRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/tiers", tierRoutes);
app.use("/api/payroll", payrollRoutes);

app.use(
  "/api/search",
  createRateLimiter(RATE_LIMIT_TIERS.SEARCH),
  expressRedisCache({ ttlSeconds: 300, tags: ["search", "catalog"] }),
  searchRouter
);

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: `API Route '${req.method} ${req.originalUrl}' not found on server.`,
  });
});

app.listen(PORT, () => {
  console.log(`[SASSTY API Server] Running on http://localhost:${PORT}`);
});
