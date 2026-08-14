import { Router, Request, Response } from "express";
import { benchmarkImageOptimization } from "../services/media/cdnImageOptimizer";

const router = Router();

// Benchmark CDN Image Optimization Pass
router.get("/optimize-benchmark", async (req: Request, res: Response): Promise<void> => {
  try {
    const src =
      (req.query.src as string) || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518";
    const result = await benchmarkImageOptimization(src);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
