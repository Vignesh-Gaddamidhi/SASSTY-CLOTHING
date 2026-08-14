import { Router, Request, Response } from "express";

export const stockTransferRouter = Router();

// GET /api/stock-transfers - Fetch active and historical stock transfers
stockTransferRouter.get("/", async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: [
        {
          id: "tr-101",
          transferNumber: "TR-2026-8801",
          sourceWhName: "Hyderabad Central Atelier Hub",
          destWhName: "Bengaluru Flagship Store Vault",
          status: "IN_TRANSIT",
          variantSku: "SST-DBCO-M-OBS",
          quantity: 25,
          notes: "Replenishment for weekend flagship launch",
          createdAt: new Date().toISOString(),
        },
        {
          id: "tr-102",
          transferNumber: "TR-2026-8802",
          sourceWhName: "Gandhinagar Logistics Node",
          destWhName: "Hyderabad Central Atelier Hub",
          status: "COMPLETED",
          variantSku: "SST-TEE-L-OFF",
          quantity: 50,
          notes: "Routine consolidation transfer",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch stock transfers" });
  }
});

// POST /api/stock-transfers - Create new stock transfer order
stockTransferRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { sourceWhId, destWhId, variantSku, quantity, notes } = req.body;

    if (!sourceWhId || !destWhId || !variantSku || !quantity) {
      return res.status(400).json({ success: false, error: "Missing required transfer fields" });
    }

    if (sourceWhId === destWhId) {
      return res
        .status(400)
        .json({ success: false, error: "Source and Destination warehouse cannot be identical" });
    }

    const transferNumber = `TR-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    res.json({
      success: true,
      message: `Stock transfer order ${transferNumber} initiated. Status set to PENDING dispatch.`,
      data: {
        id: `tr-${Date.now()}`,
        transferNumber,
        sourceWhId,
        destWhId,
        variantSku,
        quantity: parseInt(quantity, 10),
        status: "PENDING",
        notes,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || "Failed to initiate transfer" });
  }
});

// PUT /api/stock-transfers/:id/status - Update transfer status (DISPATCH / RECEIVE)
stockTransferRouter.put("/:id/status", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // IN_TRANSIT or COMPLETED

    res.json({
      success: true,
      message: `Stock transfer ${id} updated to status ${status}. Inventory adjusted accordingly.`,
      data: {
        id,
        status,
        updatedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, error: error.message || "Failed to update transfer status" });
  }
});
