import { Router, Request, Response } from "express";
import { runDatabaseQueryTuningAudit } from "../services/database/queryTuningService";
import { getCdnDistributionMetrics, purgeCdnCache } from "../services/cdn/cdnDeliveryService";
import {
  recordVitalMeasurement,
  getWebVitalsSummary,
} from "../services/performance/webVitalsService";
import { runLighthouseBenchmarkAudit } from "../services/performance/lighthouseAuditService";

const router = Router();

// Run Full Google Lighthouse Audit Pass
router.get("/lighthouse-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await runLighthouseBenchmarkAudit(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Ingest Client RUM Web Vitals Metric
router.post("/vitals", async (req: Request, res: Response): Promise<void> => {
  try {
    const metric = await recordVitalMeasurement(req.body);
    res.status(201).json({ success: true, data: metric });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Core Web Vitals Performance Aggregations
router.get("/vitals/summary", (req: Request, res: Response) => {
  const summary = getWebVitalsSummary();
  res.status(200).json({ success: true, data: summary });
});

// Fetch Edge CDN Metrics and Cache Rules
router.get("/cdn/metrics", (req: Request, res: Response) => {
  const metrics = getCdnDistributionMetrics();
  res.status(200).json({ success: true, data: metrics });
});

// Purge Edge CDN Cache
router.post("/cdn/purge", async (req: Request, res: Response): Promise<void> => {
  try {
    const { tagsOrUrls } = req.body;
    if (!tagsOrUrls || !Array.isArray(tagsOrUrls) || tagsOrUrls.length === 0) {
      res.status(400).json({ success: false, error: "tagsOrUrls array is required." });
      return;
    }

    const result = await purgeCdnCache(tagsOrUrls);
    res.status(200).json({
      success: true,
      message: `Dispatched instant edge purge for ${tagsOrUrls.length} pattern(s).`,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Run Database EXPLAIN ANALYZE Query Tuning Audit
router.get("/database-indexing-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await runDatabaseQueryTuningAudit(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
