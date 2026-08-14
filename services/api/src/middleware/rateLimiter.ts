import { Request, Response, NextFunction } from "express";
import { redis } from "@sassty/database";
import { AppError } from "../utils/AppError.js";

interface RateLimitOptions {
  windowSeconds: number; // Time window in seconds
  maxRequests: number; // Max allowed requests in window
  keyPrefix?: string; // Custom key prefix for redis
}

/**
 * Redis Fixed-Window Rate Limiting Middleware
 */
export function rateLimiter(options: RateLimitOptions) {
  const { windowSeconds, maxRequests, keyPrefix = "rl" } = options;

  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const ip = req.ip || req.headers["x-forwarded-for"] || "127.0.0.1";
      const redisKey = `ratelimit:${keyPrefix}:${ip}`;

      // Increment request count in Redis
      const currentRequests = await redis.incr(redisKey);

      // Set key expiration on first request
      if (currentRequests === 1) {
        await redis.expire(redisKey, windowSeconds);
      }

      if (currentRequests > maxRequests) {
        const ttl = await redis.ttl(redisKey);
        return next(
          new AppError(
            `Too many requests. Rate limit exceeded. Please try again in ${ttl > 0 ? ttl : windowSeconds} seconds.`,
            429
          )
        );
      }

      next();
    } catch (error) {
      // Fail-open strategy: allow request if Redis drops, log warning
      next();
    }
  };
}
