import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { logger } from "../config/logger.js";

export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";
  const errors = err instanceof AppError ? err.errors : undefined;

  // Log error details
  if (statusCode >= 500) {
    logger.error(
      { err, req: { method: req.method, url: req.url } },
      `[Unhandled System Error]: ${message}`
    );
  } else {
    logger.warn(
      { req: { method: req.method, url: req.url }, statusCode },
      `[Operational Error]: ${message}`
    );
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode,
      errors,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    },
    timestamp: new Date().toISOString(),
  });
}
