import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

/**
 * Pino High-Performance JSON Structured Remote Logger
 */
export const logger = pino({
  level: process.env.LOG_LEVEL || (isProduction ? "info" : "debug"),
  redact: {
    paths: [
      "password",
      "creditCard",
      "cardNumber",
      "cvv",
      "authorization",
      "headers.authorization",
      "req.headers.cookie",
    ],
    censor: "[REDACTED_PII]",
  },
  base: {
    env: process.env.NODE_ENV || "development",
    service: "@sassty/api",
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});

/**
 * Express Middleware for Request Correlation & Structured Logging
 */
export function requestLoggerMiddleware(req: any, res: any, next: any) {
  const startTime = Date.now();
  const requestId =
    req.headers["x-request-id"] || `req-${Math.random().toString(36).substring(2, 9)}`;

  req.id = requestId;
  res.setHeader("X-Request-ID", requestId);

  res.on("finish", () => {
    const durationMs = Date.now() - startTime;
    logger.info(
      {
        requestId,
        method: req.method,
        url: req.originalUrl || req.url,
        statusCode: res.statusCode,
        durationMs,
        ip: req.ip || req.socket?.remoteAddress,
        userAgent: req.headers["user-agent"],
      },
      `${req.method} ${req.originalUrl || req.url} ${res.statusCode} - ${durationMs}ms`
    );
  });

  next();
}
