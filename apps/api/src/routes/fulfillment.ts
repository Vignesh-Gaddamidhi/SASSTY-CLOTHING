import { Router, Request, Response } from "express";
import {
  loadFulfillments,
  assignFulfillmentTask,
  updatePickingItemStatus,
} from "../services/orders/fulfillmentService";

const router = Router();

// GET all fulfillment pick-pack tasks
router.get("/", (req: Request, res: Response) => {
  try {
    const tasks = loadFulfillments();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST assign picking task to warehouse staff
router.post("/assign", (req: Request, res: Response) => {
  try {
    const { orderId, assignedEmployee } = req.body || {};
    if (!orderId || !assignedEmployee) {
      res.status(400).json({ success: false, error: "orderId and assignedEmployee are required." });
      return;
    }
    const task = assignFulfillmentTask(req.body);
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({
      success: true,
      message: `Fulfillment task assigned to ${assignedEmployee}`,
      data: task,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// PATCH update picking item status
router.patch("/:id/item-status", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { sku, picked } = req.body || {};
    if (!sku) {
      res.status(400).json({ success: false, error: "item SKU is required." });
      return;
    }
    const updatedTask = updatePickingItemStatus(id, sku, Boolean(picked));
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, message: "Picking status updated", data: updatedTask });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;
