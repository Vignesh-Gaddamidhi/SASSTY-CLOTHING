import { Request, Response, NextFunction } from "express";
import DOMPurify from "isomorphic-dompurify";
import helmet from "helmet";

/**
 * Recursively sanitizes string inputs against XSS and injection vectors.
 */
export function sanitizeXssValue(value: any): any {
  if (typeof value === "string") {
    // 1. DOMPurify pass to strip script tags, onerror/onload, and dangerous HTML
    let cleaned = DOMPurify.sanitize(value, {
      ALLOWED_TAGS: [], // Strip all HTML tags by default for standard fields
      ALLOWED_ATTR: [],
    });

    // 2. Strip SQL / NoSQL Injection Operator Patterns
    cleaned = cleaned
      .replace(/(\$where|\$gt|\$ne|\$regex|\$or|\$and)/gi, "")
      .replace(/(--|;--|\/\*|\*\/)/g, "");

    return cleaned.trim();
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeXssValue(item));
  }

  if (typeof value === "object" && value !== null) {
    const sanitizedObj: Record<string, any> = {};
    for (const key of Object.keys(value)) {
      // Prevent MongoDB $ key injection
      const sanitizedKey = key.replace(/^\$/, "");
      sanitizedObj[sanitizedKey] = sanitizeXssValue(value[key]);
    }
    return sanitizedObj;
  }

  return value;
}

/**
 * Express middleware that automatically sanitizes incoming request payloads.
 */
export function expressXssSanitizer(req: Request, res: Response, next: NextFunction) {
  if (req.body) {
    req.body = sanitizeXssValue(req.body);
  }
  if (req.query) {
    req.query = sanitizeXssValue(req.query);
  }
  if (req.params) {
    req.params = sanitizeXssValue(req.params);
  }
  next();
}

/**
 * Configures HTTP Content Security Policy (CSP) and security headers via Helmet.
 */
export const helmetSecurityHeaders = helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdn.sassty.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://cdn.sassty.com"],
      connectSrc: ["'self'", "http://localhost:4001", "https://api.sassty.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  crossOriginEmbedderPolicy: false,
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
});
