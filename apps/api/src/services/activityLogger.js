"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logActivity = logActivity;
exports.activityAuditMiddleware = activityAuditMiddleware;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
const DEFAULT_TENANT_ID = "11111111-1111-1111-1111-111111111111";
/**
 * Persists an immutable security audit log entry to PostgreSQL
 */
async function logActivity(payload) {
    try {
        return await prisma.activityLog.create({
            data: {
                tenantId: payload.tenantId || DEFAULT_TENANT_ID,
                userId: payload.userId || null,
                action: payload.action,
                entity: payload.entity,
                entityId: payload.entityId || null,
                details: payload.details ? JSON.parse(JSON.stringify(payload.details)) : null,
                ipAddress: payload.ipAddress || null,
            },
        });
    }
    catch (error) {
        console.error("[ActivityLogger Error] Failed to write audit log:", error);
    }
}
/**
 * Express Middleware: Automatically logs all mutating API write operations (POST, PUT, PATCH, DELETE)
 */
function activityAuditMiddleware(req, res, next) {
    const method = req.method.toUpperCase();
    // Intercept write methods only
    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
        const originalJson = res.json;
        res.json = function (body) {
            // Capture after successful route execution
            if (res.statusCode >= 200 && res.statusCode < 300) {
                const tenantId = (req.body?.tenantId ||
                    req.headers["x-tenant-id"] ||
                    DEFAULT_TENANT_ID);
                const userId = (req.body?.userId || req.headers["x-user-id"]);
                const ipAddress = req.ip || req.socket.remoteAddress || "127.0.0.1";
                const routePath = req.baseUrl + req.path;
                const entity = routePath.split("/")[2] || "System";
                const action = `${method}_${entity.toUpperCase()}`;
                // Asynchronously log without blocking response stream
                logActivity({
                    tenantId,
                    userId,
                    action,
                    entity,
                    entityId: req.params?.id || body?.id || body?.order?.id || body?.wallet?.walletId,
                    details: {
                        requestPath: req.originalUrl,
                        method,
                        queryParams: req.query,
                        body: sanitizeAuditBody(req.body),
                    },
                    ipAddress,
                });
            }
            return originalJson.call(this, body);
        };
    }
    next();
}
function sanitizeAuditBody(body) {
    if (!body)
        return {};
    const sanitized = { ...body };
    // Redact sensitive secrets from audit trail
    delete sanitized.password;
    delete sanitized.passwordHash;
    delete sanitized.twoFactorSecret;
    return sanitized;
}
