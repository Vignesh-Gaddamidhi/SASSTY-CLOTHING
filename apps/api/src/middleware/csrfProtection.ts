import { Request, Response, NextFunction } from "express";
import crypto from "crypto";

const CSRF_SECRET = process.env.CSRF_SECRET || "sassty_csrf_secret_key_256_bit_secure";
const CSRF_COOKIE_NAME = "sassty_csrf_token";
const CSRF_HEADER_NAME = "x-csrf-token";

/**
 * Generates a signed Double-Submit CSRF Token pair.
 */
export function generateCsrfToken(): { token: string; cookieValue: string } {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hmac = crypto.createHmac("sha256", CSRF_SECRET).update(rawToken).digest("hex");
  const signedCookieValue = `${rawToken}.${hmac}`;

  return {
    token: rawToken,
    cookieValue: signedCookieValue,
  };
}

/**
 * Verifies a signed CSRF token against its cookie signature.
 */
export function verifyCsrfToken(rawToken: string, cookieValue: string): boolean {
  if (!rawToken || !cookieValue) return false;

  const [cookieRawToken, cookieHmac] = cookieValue.split(".");
  if (!cookieRawToken || !cookieHmac) return false;

  if (rawToken !== cookieRawToken) return false;

  const expectedHmac = crypto.createHmac("sha256", CSRF_SECRET).update(rawToken).digest("hex");

  try {
    return crypto.timingSafeEqual(Buffer.from(cookieHmac), Buffer.from(expectedHmac));
  } catch (err) {
    return false;
  }
}

/**
 * Express Middleware that enforces CSRF token validation on state-mutating requests.
 */
export function expressCsrfProtection(req: Request, res: Response, next: NextFunction): void {
  const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);

  // Bypass public test & webhook endpoints if needed
  if (!isMutation || req.path.includes("/xss-sanitize") || req.path.includes("/encrypt-field")) {
    return next();
  }

  const csrfHeader = (req.headers[CSRF_HEADER_NAME] || req.headers["x-csrf-token"]) as string;
  const csrfCookie =
    req.cookies?.[CSRF_COOKIE_NAME] ||
    req.headers["cookie"]?.split(`${CSRF_COOKIE_NAME}=`)[1]?.split(";")[0];

  // If header or cookie is missing or verification fails
  if (!csrfHeader || !csrfCookie || !verifyCsrfToken(csrfHeader, csrfCookie)) {
    res.status(403).json({
      success: false,
      error: "CSRF token validation failed. Missing or invalid X-CSRF-Token header.",
      code: "CSRF_ERROR",
    });
    return;
  }

  next();
}
