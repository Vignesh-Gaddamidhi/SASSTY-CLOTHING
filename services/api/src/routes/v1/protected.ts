import { Router, Request, Response } from "express";
import { authenticate, authorize, enforceTenantIsolation } from "../../middleware/auth.js";
import { sendSuccess } from "../../utils/response.js";

const router = Router();

/**
 * @openapi
 * /api/v1/protected/customer-profile:
 *   get:
 *     summary: Protected route accessible by any authenticated user
 *     tags:
 *       - Protected Test Routes
 *     security:
 *       - BearerAuth: []
 */
router.get("/customer-profile", authenticate, (req: Request, res: Response) => {
  return sendSuccess(res, { user: req.user }, "Access granted: Customer profile data retrieved.");
});

/**
 * @openapi
 * /api/v1/protected/tenant-dashboard:
 *   get:
 *     summary: Protected route accessible only by TENANT_ADMIN and VENDOR_ADMIN
 *     tags:
 *       - Protected Test Routes
 *     security:
 *       - BearerAuth: []
 */
router.get(
  "/tenant-dashboard",
  authenticate,
  authorize("TENANT_ADMIN", "VENDOR_ADMIN"),
  enforceTenantIsolation,
  (req: Request, res: Response) => {
    return sendSuccess(
      res,
      {
        tenantId: req.tenantId,
        message: "Welcome to your isolated Tenant Management Workspace.",
      },
      "Access granted: Tenant Admin route."
    );
  }
);

/**
 * @openapi
 * /api/v1/protected/super-admin-only:
 *   get:
 *     summary: Protected route accessible strictly by SUPER_ADMIN
 *     tags:
 *       - Protected Test Routes
 *     security:
 *       - BearerAuth: []
 */
router.get(
  "/super-admin-only",
  authenticate,
  authorize("SUPER_ADMIN"),
  (_req: Request, res: Response) => {
    return sendSuccess(
      res,
      { systemHealth: "All tenants online", activeTenantsCount: 12 },
      "Access granted: Super Admin Master Control."
    );
  }
);

export default router;
