import { Router, Request, Response } from "express";
import {
  getStorefrontLayoutConfigReport,
  updateStorefrontLayoutConfig,
} from "../services/cms/storefrontLayoutService";

const router = Router();

// Fetch Homepage Layout Schema
router.get("/layout-config", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getStorefrontLayoutConfigReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update & Reorder Homepage Layout Blocks
router.post("/layout-config/update", async (req: Request, res: Response): Promise<void> => {
  try {
    const { sections } = req.body;
    if (!sections || !Array.isArray(sections)) {
      res.status(400).json({ success: false, error: "Invalid 'sections' payload array." });
      return;
    }

    const report = await updateStorefrontLayoutConfig(sections);
    res.status(200).json({
      success: true,
      message:
        "Storefront homepage layout successfully published and synchronized with CDN edge cache.",
      data: report,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
