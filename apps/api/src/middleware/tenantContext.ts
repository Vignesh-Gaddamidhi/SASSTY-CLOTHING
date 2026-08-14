import { Request, Response, NextFunction } from "express";

export interface TenantRequest extends Request {
  tenantId?: string;
}

/**
 * Middleware that extracts and resolves the active tenant ID from headers, JWT claims, or query params.
 */
export function expressTenantContextResolver(
  req: TenantRequest,
  res: Response,
  next: NextFunction
) {
  const headerTenantId = req.headers["x-tenant-id"] as string;
  const bodyTenantId = req.body?.tenantId;
  const queryTenantId = req.query?.tenantId as string;

  // Fallback to primary enterprise tenant ID
  const resolvedTenantId =
    headerTenantId || bodyTenantId || queryTenantId || "11111111-1111-1111-1111-111111111111";

  req.tenantId = resolvedTenantId;

  // Set outgoing header for verification
  res.setHeader("X-Tenant-Resolved-Id", resolvedTenantId);

  next();
}
