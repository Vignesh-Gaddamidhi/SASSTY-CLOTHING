import { Router, Request, Response } from "express";
import { runPwaMobileAudit } from "../services/pwa/pwaAuditService";

const router = Router();

// Full PWA & Mobile Audit Endpoint
router.get("/audit", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const report = await runPwaMobileAudit(tenantId);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
