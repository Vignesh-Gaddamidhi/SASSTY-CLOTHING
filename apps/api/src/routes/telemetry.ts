import { Router, Request, Response } from "express";
import { getAnimationTelemetryReport } from "../services/telemetry/animationAuditService";
import { runLighthousePerformanceAudit } from "../services/telemetry/lighthouseAuditService";

const router = Router();

// Fetch Synthetic Lighthouse & Core Web Vitals Audit
router.get("/lighthouse-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runLighthousePerformanceAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Animation Telemetry Status
router.get("/animation-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getAnimationTelemetryReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
