import { Router, Request, Response } from "express";
import { runFullOrderLifecycleAudit } from "../services/testing/orderAuditService";

const router = Router();

// POST run comprehensive integration test audit
router.post("/audit-pipeline", async (req: Request, res: Response) => {
  try {
    const outcome = await runFullOrderLifecycleAudit();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({
      success: true,
      message: outcome.allPassed
        ? "Phase 6 Order & Fulfillment Pipeline Audit PASSED completely!"
        : "Order Pipeline Audit encountered step failures.",
      data: outcome,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
