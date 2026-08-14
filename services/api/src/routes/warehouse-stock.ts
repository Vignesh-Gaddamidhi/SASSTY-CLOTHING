import { Router, Request, Response } from "express";

export const warehouseStockRouter = Router();

interface WarehouseStockRecord {
  id: string;
  warehouseId: string;
  warehouseName: string;
  variantSku: string;
  quantityOnHand: string | number;
  reservedQuantity: number;
  lowStockThreshold: number;
}

// GET /api/warehouse-stock/:variantSku - Fetch stock levels across warehouses
warehouseStockRouter.get("/:variantSku", async (req: Request, res: Response) => {
  try {
    const { variantSku } = req.params;
    res.json({
      success: true,
      data: [
        {
          id: "ws-1",
          warehouseId: "wh-hyd",
          warehouseName: "Hyderabad Central Atelier Hub",
          variantSku,
          quantityOnHand: 45,
          reservedQuantity: 3,
          lowStockThreshold: 10,
        },
        {
          id: "ws-2",
          warehouseId: "wh-gdn",
          warehouseName: "Gandhinagar Logistics Node",
          variantSku,
          quantityOnHand: 18,
          reservedQuantity: 1,
          lowStockThreshold: 5,
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch warehouse stock levels" });
  }
});

// POST /api/warehouse-stock - Update stock quantity for a variant at a warehouse
warehouseStockRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { variantSku, warehouseId, quantityOnHand, lowStockThreshold } = req.body;
    res.json({
      success: true,
      message: "Warehouse stock linkage updated successfully.",
      data: { variantSku, warehouseId, quantityOnHand, lowStockThreshold },
    });
  } catch (error: any) {
    res
      .status(400)
      .json({ success: false, error: error.message || "Failed to update stock linkage" });
  }
});
