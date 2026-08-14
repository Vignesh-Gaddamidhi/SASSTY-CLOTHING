"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RATE_LIMIT_TIERS = void 0;
exports.createRateLimiter = createRateLimiter;
exports.getRateLimitMetrics = getRateLimitMetrics;
exports.RATE_LIMIT_TIERS = {
    AUTH: { windowMs: 15 * 60 * 1000, maxRequests: 5, tierName: "AUTHENTICATION" },
    CHECKOUT: { windowMs: 60 * 1000, maxRequests: 10, tierName: "CHECKOUT_CAPTURE" },
    SEARCH: { windowMs: 60 * 1000, maxRequests: 30, tierName: "CATALOG_SEARCH" },
    GLOBAL: { windowMs: 60 * 1000, maxRequests: 100, tierName: "GLOBAL_API" },
};
// Memory Sliding Window Bucket Store
const rateLimitStore = new Map();
/**
 * Express Middleware Factory for Sliding Window Rate Limiting.
 */
function createRateLimiter(config) {
    return (req, res, next) => {
        const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] ||
            req.socket.remoteAddress ||
            "127.0.0.1";
        const key = `${config.tierName}:${clientIp}`;
        const now = Date.now();
        let entry = rateLimitStore.get(key);
        if (!entry || now > entry.resetTime) {
            entry = {
                count: 1,
                resetTime: now + config.windowMs,
            };
            rateLimitStore.set(key, entry);
        }
        else {
            entry.count += 1;
        }
        const remaining = Math.max(0, config.maxRequests - entry.count);
        const retryAfterSec = Math.ceil((entry.resetTime - now) / 1000);
        // Standard Rate Limit Headers
        res.setHeader("X-RateLimit-Limit", config.maxRequests);
        res.setHeader("X-RateLimit-Remaining", remaining);
        res.setHeader("X-RateLimit-Reset", Math.ceil(entry.resetTime / 1000));
        if (entry.count > config.maxRequests) {
            res.setHeader("Retry-After", retryAfterSec);
            res.status(429).json({
                success: false,
                error: `Too many requests on ${config.tierName}. Rate limit exceeded.`,
                tier: config.tierName,
                limit: config.maxRequests,
                retryAfterSeconds: retryAfterSec,
            });
            return;
        }
        next();
    };
}
/**
 * Retrieves real-time rate limit bucket stats for security auditing.
 */
function getRateLimitMetrics() {
    const activeEntries = [];
    const now = Date.now();
    rateLimitStore.forEach((value, key) => {
        if (now <= value.resetTime) {
            const [tier, ip] = key.split(":");
            activeEntries.push({
                tier,
                ipAddress: ip,
                requestsCount: value.count,
                resetInSeconds: Math.ceil((value.resetTime - now) / 1000),
            });
        }
    });
    return {
        totalMonitoredBuckets: rateLimitStore.size,
        activeBucketsCount: activeEntries.length,
        activeEntries,
    };
}
