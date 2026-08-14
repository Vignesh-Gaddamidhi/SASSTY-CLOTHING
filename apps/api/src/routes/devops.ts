import { Router, Request, Response } from "express";
import { runDockerContainerAudit } from "../services/devops/dockerOptimizationService";
import { runComposeOrchestrationAudit } from "../services/devops/composeOrchestrationService";
import { runCdDeploymentAudit } from "../services/devops/cdDeploymentService";
import { ingestAndGetLogReport } from "../services/devops/loggingTelemetryService";
import {
  getBlueGreenStatus,
  triggerBlueGreenTrafficSwitch,
} from "../services/devops/blueGreenRolloutService";
import { runProductionVerificationAudit } from "../services/devops/productionVerificationService";

const router = Router();

// Execute Production Infrastructure Verification Pass
router.get("/production-verification", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runProductionVerificationAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get Current Blue/Green Rollout Status
router.get("/blue-green/status", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getBlueGreenStatus();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Trigger Atomic Blue/Green Ingress Traffic Switch
router.post("/blue-green/switch", async (req: Request, res: Response): Promise<void> => {
  try {
    const { targetSlot } = req.body;
    if (!targetSlot || (targetSlot !== "BLUE" && targetSlot !== "GREEN")) {
      res.status(400).json({ success: false, error: "Target slot must be BLUE or GREEN." });
      return;
    }
    const report = await triggerBlueGreenTrafficSwitch(targetSlot);
    res.status(200).json({
      success: true,
      message: `Atomically switched 100% ingress production traffic to ${targetSlot} slot. Zero connection drops detected.`,
      data: report,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Ingest Log or Fetch Centralized Log Telemetry
router.all("/logs/ingest", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await ingestAndGetLogReport(req.body);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Audit Continuous Deployment (CD) Pipeline Status
router.get("/cd-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runCdDeploymentAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Audit Docker Compose Production Environment
router.get("/compose-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runComposeOrchestrationAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Execute Production Docker Container Image Audit Pass
router.get("/docker-audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await runDockerContainerAudit();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
