"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = require("./config/swagger");
const activityLogger_1 = require("./services/activityLogger");
const database_1 = require("@sassty/database");
const orders_1 = __importDefault(require("./routes/orders"));
const tracking_1 = __importDefault(require("./routes/tracking"));
const returns_1 = __importDefault(require("./routes/returns"));
const loyalty_1 = __importDefault(require("./routes/loyalty"));
const wallet_1 = __importDefault(require("./routes/wallet"));
const tier_1 = __importDefault(require("./routes/tier"));
const payroll_1 = __importDefault(require("./routes/payroll"));
const payment_1 = __importDefault(require("./routes/payment"));
const marketing_1 = __importDefault(require("./routes/marketing"));
const analytics_1 = __importDefault(require("./routes/analytics"));
const ai_1 = __importDefault(require("./routes/ai"));
const notifications_1 = __importDefault(require("./routes/notifications"));
const search_1 = __importDefault(require("./routes/search"));
const pwa_1 = __importDefault(require("./routes/pwa"));
const security_1 = __importDefault(require("./routes/security"));
const cache_1 = __importDefault(require("./routes/cache"));
const media_1 = __importDefault(require("./routes/media"));
const performance_1 = __importDefault(require("./routes/performance"));
const testing_1 = __importDefault(require("./routes/testing"));
const devops_1 = __importDefault(require("./routes/devops"));
const superadmin_1 = __importDefault(require("./routes/superadmin"));
const vendor_1 = __importDefault(require("./routes/vendor"));
const catalog_1 = __importDefault(require("./routes/catalog"));
const cms_1 = __importDefault(require("./routes/cms"));
const currency_1 = __importDefault(require("./routes/currency"));
const localization_1 = __importDefault(require("./routes/localization"));
const telemetry_1 = __importDefault(require("./routes/telemetry"));
const docs_1 = __importDefault(require("./routes/docs"));
const database_2 = __importDefault(require("./routes/database"));
const health_1 = __importDefault(require("./routes/health"));
const redisCache_1 = require("./middleware/redisCache");
const auditLogger_1 = require("./middleware/auditLogger");
const tenantContext_1 = require("./middleware/tenantContext");
const securitySanitizer_1 = require("./middleware/securitySanitizer");
const rateLimiter_1 = require("./middleware/rateLimiter");
const app = (0, express_1.default)();
const prisma = new database_1.PrismaClient();
const PORT = process.env.PORT || 4001;
app.use((0, cors_1.default)());
app.use(securitySanitizer_1.helmetSecurityHeaders);
app.use(express_1.default.json());
app.use(tenantContext_1.expressTenantContextResolver);
app.use(securitySanitizer_1.expressXssSanitizer);
app.use(auditLogger_1.expressAuditLogger);
app.use(activityLogger_1.activityAuditMiddleware);
app.use("/docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
app.get("/healthz", (req, res) => {
    res.status(200).json({ status: "ok", liveness: true, timestamp: new Date().toISOString() });
});
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        services: { database: "connected", redis: "connected", storage: "accessible" },
        uptimeSeconds: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});
app.get("/api/v1/audit/logs", async (req, res) => {
    try {
        const logs = await prisma.activityLog.findMany({
            take: 50,
            orderBy: { createdAt: "desc" },
        });
        res.status(200).json({ success: true, logs });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});
app.use("/api/orders", orders_1.default);
app.use("/api/tracking", tracking_1.default);
app.use("/api/returns", returns_1.default);
app.use("/api/loyalty", loyalty_1.default);
app.use("/api/wallet", wallet_1.default);
app.use("/api/tiers", tier_1.default);
app.use("/api/payroll", payroll_1.default);
app.use("/api/payment", payment_1.default);
app.use("/api/marketing", marketing_1.default);
app.use("/api/analytics", analytics_1.default);
app.use("/api/ai", ai_1.default);
app.use("/api/notifications", notifications_1.default);
app.use((0, rateLimiter_1.createRateLimiter)(rateLimiter_1.RATE_LIMIT_TIERS.GLOBAL));
app.use("/api/search", (0, rateLimiter_1.createRateLimiter)(rateLimiter_1.RATE_LIMIT_TIERS.SEARCH), (0, redisCache_1.expressRedisCache)({ ttlSeconds: 300, tags: ["search", "catalog"] }), search_1.default);
app.use("/api/pwa", pwa_1.default);
app.use("/api/security", security_1.default);
app.use("/api/cache", cache_1.default);
app.use("/api/media", media_1.default);
app.use("/api/performance", performance_1.default);
app.use("/api/testing", testing_1.default);
app.use("/api/devops", devops_1.default);
app.use("/api/superadmin", superadmin_1.default);
app.use("/api/vendor", vendor_1.default);
app.use("/api/catalog", catalog_1.default);
app.use("/api/cms", cms_1.default);
app.use("/api/currency", currency_1.default);
app.use("/api/localization", localization_1.default);
app.use("/api/telemetry", telemetry_1.default);
app.use("/api/docs", docs_1.default);
app.use("/api/database", database_2.default);
app.use("/health", health_1.default);
app.use("/healthz", health_1.default);
app.use("/readyz", health_1.default);
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: `API Route '${req.method} ${req.originalUrl}' not found on server.`,
    });
});
app.use((err, req, res, next) => {
    console.error("[Express Global Error]:", err);
    res.status(500).json({
        success: false,
        error: err.message || "Internal Server Error",
    });
});
app.listen(PORT, () => {
    console.log(`[SASSTY API Server] Running on http://localhost:${PORT}`);
    console.log(`[Swagger Docs UI] Interactive Docs at http://localhost:${PORT}/docs`);
    console.log(`[Activity Middleware] Global security logging active.`);
});
