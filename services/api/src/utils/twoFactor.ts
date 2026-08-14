import crypto from "crypto";

/**
 * Generate a random Base32 TOTP Secret Key
 */
export function generate2FASecret(): { secret: string; otpauthUrl: string; userEmail: string } {
  const secret = crypto.randomBytes(20).toString("hex").toUpperCase();
  const issuer = "SASSTY CLOTHING";

  return {
    secret,
    otpauthUrl: `otpauth://totp/${encodeURIComponent(issuer)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}`,
    userEmail: "",
  };
}

/**
 * Simple TOTP numeric verification logic mock (for database schema verification)
 */
export function verify2FAToken(secret: string, token: string): boolean {
  // Simple validation for 6-digit numeric input
  return Boolean(secret && token && token.length === 6 && /^\d+$/.test(token));
}
