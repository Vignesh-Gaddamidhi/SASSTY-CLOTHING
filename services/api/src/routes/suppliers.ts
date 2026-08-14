import { Router, Request, Response } from "express";

export const supplierRouter = Router();

// GET /api/suppliers - Fetch directory of garment suppliers
supplierRouter.get("/", async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: [
        {
          id: "sup-01",
          name: "Vardhman Textiles Ltd",
          contactName: "Rajesh Sharma",
          email: "rsharma@vardhman.com",
          phone: "+91 98765 43210",
          city: "Ludhiana",
          gstin: "03AABCV1234A1Z5",
          totalOrders: 14,
        },
        {
          id: "sup-02",
          name: "Arvind Mills Luxury Weaves",
          contactName: "Ananya Patel",
          email: "apatel@arvind.com",
          phone: "+91 98123 45678",
          city: "Ahmedabad",
          gstin: "24AAACA1234B1Z2",
          totalOrders: 22,
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch supplier directory" });
  }
});

// POST /api/suppliers - Register new manufacturing supplier
supplierRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { name, contactName, email, phone, city, gstin } = req.body;
    res.json({
      success: true,
      message: "Supplier record created successfully.",
      data: {
        id: `sup-${Date.now()}`,
        name,
        contactName,
        email,
        phone,
        city,
        gstin,
        totalOrders: 0,
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || "Failed to create supplier" });
  }
});

// POST /api/suppliers/po - Draft a new Purchase Order
supplierRouter.post("/po", async (req: Request, res: Response) => {
  try {
    const { supplierId, destinationWhId, items, expectedDelivery } = req.body;
    res.json({
      success: true,
      message: "Purchase Order drafted successfully.",
      data: {
        poNumber: `PO-${Date.now().toString().slice(-6)}`,
        supplierId,
        destinationWhId,
        status: "DRAFT",
        items,
        expectedDelivery,
      },
    });
  } catch (error: any) {
    res
      .status(400)
      .json({ success: false, error: error.message || "Failed to draft purchase order" });
  }
});
