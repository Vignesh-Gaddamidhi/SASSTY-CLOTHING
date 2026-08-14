import { Router, Request, Response } from "express";
import {
  getCacheMetrics,
  invalidateCacheByTags,
  flushAllCache,
} from "../services/cache/redisCacheService";

const router = Router();

// Fetch Cache Performance Metrics & Active Keys
router.get("/metrics", (req: Request, res: Response) => {
  const data = getCacheMetrics();
  res.status(200).json({ success: true, data });
});

// Purge Specific Cache Tags On Demand
router.post("/purge-tags", async (req: Request, res: Response): Promise<void> => {
  try {
    const { tags } = req.body;
    if (!tags || !Array.isArray(tags)) {
      res.status(400).json({ success: false, error: "tags array is required." });
      return;
    }

    const result = await invalidateCacheByTags(tags);
    res.status(200).json({
      success: true,
      message: `Purged ${result.purgedKeysCount} cache key(s) linked to tag(s): ${result.tags.join(", ")}`,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Flush Entire Cache Store
router.post("/flush", async (req: Request, res: Response): Promise<void> => {
  try {
    const flushedCount = await flushAllCache();
    res.status(200).json({
      success: true,
      message: `Flushed all ${flushedCount} keys from cache registry.`,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
