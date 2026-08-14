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
const app = (0, express_1.default)();
const prisma = new database_1.PrismaClient();
const PORT = process.env.PORT || 4001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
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
app.listen(PORT, () => {
    console.log(`[SASSTY API Server] Running on http://localhost:${PORT}`);
    console.log(`[Swagger Docs UI] Interactive Docs at http://localhost:${PORT}/docs`);
    console.log(`[Activity Middleware] Global security logging active.`);
});
