import { Request, Response, NextFunction } from "express";
import {
  getCacheValue,
  setCacheValue,
  invalidateCacheByTags,
} from "../services/cache/redisCacheService";

interface CacheOptions {
  ttlSeconds?: number;
  tags?: string[];
}

/**
 * Express Middleware that intercepts GET requests to serve cached responses.
 */
export function expressRedisCache(options: CacheOptions = {}) {
  const ttl = options.ttlSeconds || 300; // Default 5 minutes
  const tags = options.tags || ["global"];

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Only cache GET requests
    if (req.method !== "GET") {
      return next();
    }

    const tenantId = (req.headers["x-tenant-id"] ||
      req.query.tenantId ||
      "11111111-1111-1111-1111-111111111111") as string;
    const cacheKey = `cache:${tenantId}:${req.originalUrl || req.url}`;

    try {
      const cached = await getCacheValue(cacheKey);

      if (cached) {
        const clientIfNoneMatch = req.headers["if-none-match"];

        res.setHeader("X-Cache-Status", "HIT");
        res.setHeader("ETag", cached.eTag);
        res.setHeader("Cache-Control", `public, max-age=${ttl}`);

        // Handle 304 Not Modified if ETag matches
        if (clientIfNoneMatch === cached.eTag) {
          res.status(304).end();
          return;
        }

        res.status(200).json(cached.data);
        return;
      }

      // Intercept res.json to capture response payload for caching
      const originalJson = res.json.bind(res);
      res.setHeader("X-Cache-Status", "MISS");

      res.json = (body: any): Response => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          setCacheValue(cacheKey, body, ttl, tags).catch((err) =>
            console.error("[Redis Cache Error]:", err)
          );
        }
        return originalJson(body);
      };

      next();
    } catch (err) {
      console.error("Cache middleware error:", err);
      next();
    }
  };
}

/**
 * Express Middleware that invalidates cache tags when state-changing mutations occur.
 */
export function expressCacheInvalidator(tagsToPurge: string[]) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    res.on("finish", () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        invalidateCacheByTags(tagsToPurge).catch((err) =>
          console.error("[Cache Invalidation Error]:", err)
        );
      }
    });
    next();
  };
}
