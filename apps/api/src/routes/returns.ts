import { Router, Request, Response } from "express";
import { loadReturns, createRmaRecord, updateRmaStatus } from "../services/orders/returnsService";
import { processRestockAndRefund, loadRefunds } from "../services/orders/refundRestockService";

const router = Router();

// GET all RMA returns
router.get("/all", (req: Request, res: Response) => {
  try {
    const returnsList = loadReturns();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: returnsList.length, data: returnsList });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET all queued financial refunds
router.get("/refunds", (req: Request, res: Response) => {
  try {
    const refunds = loadRefunds();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: refunds.length, data: refunds });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST submit new RMA request
router.post("/request", (req: Request, res: Response) => {
  try {
    const newRma = createRmaRecord(req.body);
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({
      success: true,
      message: `RMA Return Request ${newRma.rmaNumber} submitted successfully.`,
      data: newRma,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || "Failed to submit RMA request." });
  }
});

// PATCH update RMA status
router.patch("/:id/status", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body || {};
    if (!status) {
      res.status(400).json({ success: false, error: "status is required." });
      return;
    }
    const updated = updateRmaStatus(id, status, adminNotes);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({
      success: true,
      message: `RMA #${updated.rmaNumber} updated to ${status}`,
      data: updated,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || "Failed to update RMA status." });
  }
});

// POST process restocking & queue financial refund
router.post("/:id/process-restock-refund", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = processRestockAndRefund({ ...req.body, rmaId: id });
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (err: any) {
    res
      .status(400)
      .json({ success: false, error: err.message || "Restock & refund processing failed." });
  }
});

export default router;
