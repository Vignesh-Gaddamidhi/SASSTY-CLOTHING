import { Router, Request, Response } from "express";
import { getI18nEngineStatus } from "../services/localization/i18nService";

const router = Router();

// Fetch Live i18n Localization Engine Status
router.get("/status", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getI18nEngineStatus();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
