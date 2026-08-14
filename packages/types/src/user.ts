export type UserRole = "SUPER_ADMIN" | "TENANT_ADMIN" | "VENDOR_ADMIN" | "CUSTOMER";

export interface User {
  id: string;
  tenantId?: string | null;
  email: string;
  fullName: string;
  avatarUrl?: string | null;
  role: UserRole;
  provider: "LOCAL" | "GOOGLE" | "APPLE";
  providerId?: string | null;
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  tenantId?: string | null;
}
