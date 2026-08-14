import { Request, Response, NextFunction } from "express";
import { UserRole } from "@sassty/types";
import { verifyToken } from "../utils/jwt.js";
import { AppError } from "../utils/AppError.js";

/**
 * Middleware: Verify Bearer JWT Token in Authorization Header
 */
export function authenticate(req: Request, _res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Authentication required. Please provide a valid Bearer token.", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);

    // Attach decoded token details to Request object
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
      tenantId: decoded.tenantId,
    };

    req.tenantId = decoded.tenantId;

    next();
  } catch (error: any) {
    if (error instanceof AppError) return next(error);
    next(new AppError("Invalid or expired access token.", 401));
  }
}

/**
 * Middleware: Enforce Role-Based Access Control (RBAC)
 * @param allowedRoles Array of UserRoles permitted to access the route
 */
export function authorize(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Unauthenticated request.", 401));
    }

    // SUPER_ADMIN has global permission override
    if (req.user.role === "SUPER_ADMIN") {
      return next();
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. Role '${req.user.role}' is not authorized to access this resource. Required roles: [${allowedRoles.join(", ")}]`,
          403
        )
      );
    }

    next();
  };
}

/**
 * Middleware: Enforce Multi-Tenant Data Isolation
 * Guarantees Tenant Admins can only query their own tenant's data
 */
export function enforceTenantIsolation(req: Request, _res: Response, next: NextFunction) {
  if (!req.user) {
    return next(new AppError("Unauthenticated request.", 401));
  }

  // Super Admin bypasses single-tenant lock
  if (req.user.role === "SUPER_ADMIN") {
    return next();
  }

  if (!req.user.tenantId) {
    return next(new AppError("Tenant context missing for this administrative user.", 403));
  }

  next();
}
