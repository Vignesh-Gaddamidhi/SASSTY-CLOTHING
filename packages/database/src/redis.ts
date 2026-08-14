import { Redis } from "ioredis";

const redisUrl = process.env.REDIS_URL || "redis://localhost:6380";

declare global {
  var redisGlobal: Redis | undefined;
}

export const redis =
  globalThis.redisGlobal ??
  new Redis(redisUrl, {
    maxRetriesPerRequest: 3,
    lazyConnect: true,
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.redisGlobal = redis;
}

redis.on("connect", () => {
  console.log("?? Redis client connected successfully.");
});

redis.on("error", (err) => {
  console.error("? Redis client error:", err);
});
