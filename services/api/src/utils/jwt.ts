import jwt from "jsonwebtoken";
import { redis } from "@sassty/database";
import { UserRole } from "@sassty/types";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_sassty_jwt_key_2026";
const ACCESS_TOKEN_EXPIRY = "15m"; // 15 Minutes
const REFRESH_TOKEN_EXPIRY_SECONDS = 7 * 24 * 60 * 60; // 7 Days in seconds

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  tenantId?: string | null;
}

/**
 * Generate short-lived Access Token (15 min)
 */
export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRY });
}

/**
 * Generate long-lived Refresh Token (7 days) and store in Redis
 */
export async function generateRefreshToken(payload: TokenPayload): Promise<string> {
  const refreshToken = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });

  // Cache in Redis: key = "refresh_token:<userId>:<token>"
  const redisKey = `refresh_token:${payload.userId}:${refreshToken}`;
  await redis.set(redisKey, "valid", "EX", REFRESH_TOKEN_EXPIRY_SECONDS);

  return refreshToken;
}

/**
 * Verify JWT Token validity
 */
export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

/**
 * Verify if Refresh Token exists and is active in Redis
 */
export async function validateRefreshTokenInRedis(userId: string, token: string): Promise<boolean> {
  const redisKey = `refresh_token:${userId}:${token}`;
  const exists = await redis.get(redisKey);
  return exists === "valid";
}

/**
 * Revoke/Invalidate Refresh Token in Redis (Logout)
 */
export async function revokeRefreshToken(userId: string, token: string): Promise<void> {
  const redisKey = `refresh_token:${userId}:${token}`;
  await redis.del(redisKey);
}
