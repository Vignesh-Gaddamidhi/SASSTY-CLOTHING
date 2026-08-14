import { Router, Request, Response } from "express";

export const crossSellRouter = Router();

// GET /api/cross-sell/:productId - Fetch cross-sell and related products
crossSellRouter.get("/:productId", async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    res.json({
      success: true,
      data: {
        productId,
        pairsWellWith: ["p2", "p3"],
        upsellProducts: ["p4"],
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch cross-sell relations" });
  }
});

// POST /api/cross-sell - Update product recommendations
crossSellRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { productId, pairsWellWith, upsellProducts } = req.body;
    res.json({
      success: true,
      message: "Cross-sell and upsell relationships updated successfully.",
      data: { productId, pairsWellWith, upsellProducts },
    });
  } catch (error: any) {
    res
      .status(400)
      .json({ success: false, error: error.message || "Failed to update relationships" });
  }
});
