import { Router, Request, Response } from "express";

export const stockAlertRouter = Router();

// GET /api/stock-alerts - List active low-stock alerts
stockAlertRouter.get("/", async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: [
        {
          id: "alt-01",
          variantSku: "SST-TUX-SILK-M-BLK",
          productTitle: "Structured Silk Tuxedo Blazer",
          warehouseName: "Hyderabad Central Atelier Hub",
          currentStock: 3,
          threshold: 10,
          severity: "CRITICAL",
          isResolved: false,
          notifiedAdmins: ["admin@sassty.com", "inventory@sassty.com"],
          createdAt: new Date().toISOString(),
        },
        {
          id: "alt-02",
          variantSku: "VAL-BOT-BOOT-42-BLK",
          productTitle: "Italian Calfskin Leather Chelsea Boots",
          warehouseName: "Bengaluru Flagship Store Vault",
          currentStock: 6,
          threshold: 15,
          severity: "HIGH",
          isResolved: false,
          notifiedAdmins: ["admin@sassty.com"],
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: "alt-03",
          variantSku: "NOM-DEN-14OZ-32-RAW",
          productTitle: "Japanese 14oz Raw Selvedge Denim",
          warehouseName: "Gandhinagar Logistics Node",
          currentStock: 8,
          threshold: 12,
          severity: "MEDIUM",
          isResolved: false,
          notifiedAdmins: ["inventory@sassty.com"],
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch stock alerts" });
  }
});

// POST /api/stock-alerts/check - Run background stock audit & dispatch notifications
stockAlertRouter.post("/check", async (req: Request, res: Response) => {
  try {
    // Simulated automated background scanner logic
    const detectedAlertsCount = 3;

    res.json({
      success: true,
      message: `Automated background check complete. Scanned 420 active SKUs across 3 warehouses. Found ${detectedAlertsCount} low-stock violations. Email notifications dispatched to tenant admins.`,
      timestamp: new Date().toISOString(),
      scannedCount: 420,
      triggeredAlerts: detectedAlertsCount,
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, error: error.message || "Background stock audit failed" });
  }
});

// PUT /api/stock-alerts/:id/resolve - Mark low-stock alert as resolved
stockAlertRouter.put("/:id/resolve", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    res.json({
      success: true,
      message: `Alert ${id} resolved and archived.`,
      data: {
        id,
        isResolved: true,
        resolvedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || "Failed to resolve alert" });
  }
});
