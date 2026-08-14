import { Router, Request, Response } from "express";
import {
  loadShippingManifests,
  generateAwbManifest,
} from "../services/orders/shippingCarriersService";

const router = Router();

// GET all shipping manifests & AWBs
router.get("/manifests", (req: Request, res: Response) => {
  try {
    const manifests = loadShippingManifests();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: manifests.length, data: manifests });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST generate 3PL AWB & Dispatch Label
router.post("/generate-awb", (req: Request, res: Response) => {
  try {
    const { orderId, carrier } = req.body || {};
    if (!orderId) {
      res.status(400).json({ success: false, error: "orderId is required." });
      return;
    }
    const manifest = generateAwbManifest(req.body);
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({
      success: true,
      message: `AWB ${manifest.awbNumber} generated via ${manifest.courierPartner}`,
      data: manifest,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;
