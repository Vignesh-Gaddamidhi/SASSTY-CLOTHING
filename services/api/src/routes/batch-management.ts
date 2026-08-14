import { Router, Request, Response } from "express";

export const batchManagementRouter = Router();

// GET /api/batch-management - List active batches with expiry tracking
batchManagementRouter.get("/", async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: [
        {
          id: "bat-01",
          batchNumber: "BAT-2026-08A",
          variantSku: "SST-DBCO-M-OBS",
          productTitle: "Double-Breasted Cashmere Overcoat",
          warehouseName: "Hyderabad Central Atelier Hub",
          quantityRemaining: 98,
          manufacturedDate: "2026-07-01",
          expiryDate: "2029-07-01",
          qualityGrade: "GRADE_A_LUXURY",
        },
        {
          id: "bat-02",
          batchNumber: "BAT-2026-08B",
          variantSku: "SST-TEE-L-OFF",
          productTitle: "Heavyweight 320 GSM Tee",
          warehouseName: "Gandhinagar Logistics Node",
          quantityRemaining: 150,
          manufacturedDate: "2026-06-15",
          expiryDate: "2028-06-15",
          qualityGrade: "GRADE_A_LUXURY",
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch batch inventory" });
  }
});

// POST /api/batch-management/write-off - Execute damaged goods write-off
batchManagementRouter.post("/write-off", async (req: Request, res: Response) => {
  try {
    const { batchNumber, variantSku, warehouseId, writeOffQty, reason, notes } = req.body;

    if (!batchNumber || !variantSku || !writeOffQty || !reason) {
      return res.status(400).json({ success: false, error: "Missing required write-off details" });
    }

    const logId = `WO-${Date.now()}`;

    res.json({
      success: true,
      message: `Write-off log ${logId} committed. Deducted ${writeOffQty} units from batch ${batchNumber}. Reason: ${reason}`,
      data: {
        logId,
        batchNumber,
        variantSku,
        warehouseId,
        deductedQuantity: parseInt(writeOffQty, 10),
        reason,
        notes,
        loggedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || "Failed to process write-off" });
  }
});
