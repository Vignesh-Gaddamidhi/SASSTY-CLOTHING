import { Router, Request, Response } from "express";
import {
  loadQrTags,
  createQrTagRecord,
  bulkGenerateQrTags,
} from "../services/catalog/qrTagService";

const router = Router();

// GET all registered QR scan tags
router.get("/", (req: Request, res: Response) => {
  try {
    const tags = loadQrTags();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: tags.length, data: tags });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST generate individual QR tag
router.post("/generate", (req: Request, res: Response) => {
  try {
    const { sku, title } = req.body || {};
    if (!sku || !title) {
      res.status(400).json({ success: false, error: "sku and title are required fields." });
      return;
    }
    const tag = createQrTagRecord(req.body);
    res.setHeader("Content-Type", "application/json");
    res
      .status(201)
      .json({ success: true, message: "QR Hangtag generated successfully", data: tag });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST batch generate QR tags
router.post("/batch", (req: Request, res: Response) => {
  try {
    const { items, baseUrl } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      res
        .status(400)
        .json({ success: false, error: "items array is required for batch QR generation." });
      return;
    }
    const generated = bulkGenerateQrTags(items, baseUrl);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: generated.length, data: generated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
