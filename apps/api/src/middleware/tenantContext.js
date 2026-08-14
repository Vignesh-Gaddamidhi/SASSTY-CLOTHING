"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.expressTenantContextResolver = expressTenantContextResolver;
/**
 * Middleware that extracts and resolves the active tenant ID from headers, JWT claims, or query params.
 */
function expressTenantContextResolver(req, res, next) {
    const headerTenantId = req.headers["x-tenant-id"];
    const bodyTenantId = req.body?.tenantId;
    const queryTenantId = req.query?.tenantId;
    // Fallback to primary enterprise tenant ID
    const resolvedTenantId = headerTenantId || bodyTenantId || queryTenantId || "11111111-1111-1111-1111-111111111111";
    req.tenantId = resolvedTenantId;
    // Set outgoing header for verification
    res.setHeader("X-Tenant-Resolved-Id", resolvedTenantId);
    next();
}
