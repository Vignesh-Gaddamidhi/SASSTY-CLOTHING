import { UserRole } from "@sassty/types";

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
        role: UserRole;
        tenantId?: string | null;
      };
      tenantId?: string | null;
    }
  }
}
