import { Router, Request, Response } from "express";
import { getVendorPortalMetrics } from "../services/vendor/vendorMarketplaceService";
import {
  getVendorFulfillmentReport,
  updateVendorFulfillmentStatus,
} from "../services/vendor/vendorFulfillmentService";
import {
  getVendorLedgerReport,
  triggerVendorPayoutSettlement,
} from "../services/vendor/vendorPayoutLedgerService";
import { getVendorPerformanceReport } from "../services/vendor/vendorAnalyticsService";

const router = Router();

// Fetch Vendor Analytics & Performance Metrics
router.get("/analytics", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getVendorPerformanceReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Vendor Payout Ledger Summary
router.get("/payouts", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getVendorLedgerReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Trigger Instant Payout Settlement Batch
router.post("/payouts/settle", async (req: Request, res: Response): Promise<void> => {
  try {
    const { vendorId } = req.body;
    const report = await triggerVendorPayoutSettlement(vendorId || "vendor-8821");
    res.status(200).json({
      success: true,
      message:
        "Pending payouts calculated and settled to registered HDFC bank account via NEFT/RTGS.",
      data: report,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Vendor Order Fulfillment Queue
router.get("/fulfillment", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getVendorFulfillmentReport();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update Vendor Pick/Pack/Ship Status
router.patch("/fulfillment/update", async (req: Request, res: Response): Promise<void> => {
  try {
    const { orderId, status, trackingNumber } = req.body;
    if (!orderId || !status) {
      res
        .status(400)
        .json({ success: false, error: "Missing required 'orderId' or 'status' parameter." });
      return;
    }

    const updated = await updateVendorFulfillmentStatus(orderId, status, trackingNumber);

    res.status(200).json({
      success: true,
      message: `Order '${orderId}' fulfillment status updated to '${status}'.`,
      data: updated,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Vendor Portal Telemetry
router.get("/metrics", async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await getVendorPortalMetrics();
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
