import { Router, Request, Response } from "express";
import { processPosOrder } from "../services/orders/posService";

const router = Router();

// POST process physical POS or Phone order
router.post("/checkout", (req: Request, res: Response) => {
  try {
    const newOrder = processPosOrder(req.body);
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({
      success: true,
      message: "POS Transaction recorded successfully",
      data: newOrder,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || "POS checkout failed." });
  }
});

export default router;
