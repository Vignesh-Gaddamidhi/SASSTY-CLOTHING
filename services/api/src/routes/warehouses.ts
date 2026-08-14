import { Router, Request, Response } from "express";

export const warehouseRouter = Router();

// GET /api/warehouses - Fetch all tenant warehouses
warehouseRouter.get("/", async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: [
        {
          id: "wh-hyd",
          name: "Hyderabad Central Atelier Hub",
          code: "HYD-01",
          city: "Hyderabad",
          country: "India",
          isPrimary: true,
          binCapacity: "15,000 Units",
          totalVariants: 420,
        },
        {
          id: "wh-gdn",
          name: "Gandhinagar Logistics Node",
          code: "GDN-01",
          city: "Gandhinagar",
          country: "India",
          isPrimary: false,
          binCapacity: "8,000 Units",
          totalVariants: 185,
        },
        {
          id: "wh-blr",
          name: "Bengaluru Flagship Store Vault",
          code: "BLR-01",
          city: "Bengaluru",
          country: "India",
          isPrimary: false,
          binCapacity: "5,000 Units",
          totalVariants: 95,
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch warehouse hubs" });
  }
});

// POST /api/warehouses - Create a new physical store location or warehouse
warehouseRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { name, code, city, isPrimary, binCapacity } = req.body;
    res.json({
      success: true,
      message: "New warehouse hub created successfully.",
      data: {
        id: `wh-${code.toLowerCase()}`,
        name,
        code,
        city,
        country: "India",
        isPrimary: Boolean(isPrimary),
        binCapacity: binCapacity || "10,000 Units",
        totalVariants: 0,
      },
    });
  } catch (error: any) {
    res
      .status(400)
      .json({ success: false, error: error.message || "Failed to create warehouse hub" });
  }
});
