import { Router, Request, Response } from "express";
import { getPublicOrderTracking } from "../services/orders/publicTrackingService";

const router = Router();

// GET public order tracking by Order ID, AWB, or Phone
router.get("/public/:query", (req: Request, res: Response) => {
  try {
    const { query } = req.params;
    const trackingData = getPublicOrderTracking(query);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, data: trackingData });
  } catch (err: any) {
    res.status(404).json({ success: false, error: err.message || "Tracking record not found." });
  }
});

export default router;
