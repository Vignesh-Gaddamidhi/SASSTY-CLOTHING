"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expressAuditLogger = expressAuditLogger;
const auditLogService_1 = require("../services/security/auditLogService");
/**
 * Express middleware that intercepts state-modifying HTTP requests and records an immutable audit log entry.
 */
function expressAuditLogger(req, res, next) {
    // Only audit state-changing operations
    const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
    if (!isMutation) {
        return next();
    }
    const startTime = Date.now();
    // Intercept response finish
    res.on("finish", () => {
        const statusCode = res.statusCode;
        const path = req.originalUrl || req.url;
        // Determine severity
        let severity = "INFO";
        if (path.includes("login") || path.includes("roles") || path.includes("override")) {
            severity = "CRITICAL";
        }
        else if (path.includes("refund") || path.includes("delete") || path.includes("payroll")) {
            severity = "HIGH";
        }
        else if (statusCode >= 400) {
            severity = "MEDIUM";
        }
        const tenantId = (req.body?.tenantId ||
            req.query?.tenantId ||
            "11111111-1111-1111-1111-111111111111");
        const userId = req.body?.userId || "22222222-2222-2222-2222-222222222222";
        const ipAddress = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "127.0.0.1";
        const userAgent = req.headers["user-agent"] || "Unknown User Agent";
        // Non-blocking asynchronous audit record creation
        (0, auditLogService_1.createAuditLogEntry)({
            tenantId,
            userId,
            actorEmail: "vignesh@sassty.com",
            action: `${req.method}_${path.split("/")[2]?.toUpperCase() || "RESOURCE"}`,
            resource: path,
            severity,
            ipAddress,
            userAgent,
            geoSignature: "Hyderabad, TS, India",
            payload: req.body ? sanitizePayload(req.body) : undefined,
            statusCode,
        }).catch((err) => console.error("Audit logging error:", err));
    });
    next();
}
function sanitizePayload(body) {
    if (typeof body !== "object" || !body)
        return body;
    const sanitized = { ...body };
    if (sanitized.password)
        sanitized.password = "[REDACTED]";
    if (sanitized.creditCard)
        sanitized.creditCard = "[REDACTED]";
    if (sanitized.token)
        sanitized.token = "[REDACTED]";
    return sanitized;
}
