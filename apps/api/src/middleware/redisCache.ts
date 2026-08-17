import { Request, Response, NextFunction } from "express";
import { getCache, setCache } from "@sassty/database";

export function expressRedisCache(ttlSeconds = 300) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET") {
      return next();
    }

    const cacheKey = `api:cache:${req.tenantId || "default"}:${req.originalUrl}`;

    try {
      const cachedResponse = await getCache<any>(cacheKey);
      if (cachedResponse) {
        res.setHeader("Content-Type", "application/json");
        res.setHeader("X-Cache", "HIT");
        return res.status(200).json(cachedResponse);
      }

      // Intercept json() response to populate cache on MISS
      const originalJson = res.json.bind(res);
      res.json = (body: any) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          setCache(cacheKey, body, ttlSeconds).catch(() => {});
        }
        res.setHeader("X-Cache", "MISS");
        return originalJson(body);
      };

      next();
    } catch (err) {
      next();
    }
  };
}