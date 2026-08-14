import { Router, Request, Response } from "express";
import { loadOrders, captureOnlineOrder } from "../services/orders/orderCaptureService";
import { transitionOrderStatus, OrderStatus } from "../services/orders/orderStateMachine";
import { getOrderTimeline, appendTimelineEvent } from "../services/orders/orderTimelineService";
import { generateOrderPdfInvoice } from "../services/orders/pdfInvoiceService";

const router = Router();

// GET all orders
router.get("/", (req: Request, res: Response) => {
  try {
    const orders = loadOrders();
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET Dynamic PDF Invoice Stream
router.get("/invoice/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const pdfBuffer = await generateOrderPdfInvoice(id);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename=Invoice-${id}.pdf`);
    res.status(200).send(pdfBuffer);
  } catch (err: any) {
    res
      .status(404)
      .json({ success: false, error: err.message || "Failed to generate PDF invoice." });
  }
});

// GET order timeline events
router.get("/:id/timeline", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const timeline = getOrderTimeline(id);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, count: timeline.length, data: timeline });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST append log event to order timeline
router.post("/:id/timeline", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { message, status, actor } = req.body || {};
    if (!message) {
      res.status(400).json({ success: false, error: "message is required for timeline entry." });
      return;
    }
    const newEvent = appendTimelineEvent(id, {
      message,
      status,
      actor,
      timestamp: new Date().toISOString(),
    });
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({ success: true, message: "Timeline log appended", data: newEvent });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// GET single order by ID
router.get("/:id", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const orders = loadOrders();
    const match = orders.find((o) => o.id === id || o.orderId === id);
    if (!match) {
      res.status(404).json({ success: false, error: "Order record not found" });
      return;
    }
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, data: match });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST online order capture
router.post("/capture", (req: Request, res: Response) => {
  try {
    const newOrder = captureOnlineOrder(req.body);
    res.setHeader("Content-Type", "application/json");
    res.status(201).json({
      success: true,
      message: "Order successfully captured and inventory locked.",
      data: newOrder,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || "Order capture failed." });
  }
});

// PATCH state transition
router.patch("/:id/status", (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body || {};
    if (!status) {
      res.status(400).json({ success: false, error: "Target 'status' is required." });
      return;
    }
    const result = transitionOrderStatus(id, status as OrderStatus, note);
    res.setHeader("Content-Type", "application/json");
    res.status(200).json({ success: true, message: result.message, data: result.order });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || "State transition failed." });
  }
});

export default router;
