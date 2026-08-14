import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

export interface TimelineEvent {
  id?: string;
  status: string;
  actor?: string;
  message: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export function getOrderTimeline(orderId: string): TimelineEvent[] {
  if (!fs.existsSync(ORDERS_FILE)) return [];
  try {
    const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
    const orders: any[] = JSON.parse(raw);
    const match = orders.find((o) => o.id === orderId || o.orderId === orderId);
    if (!match) return [];

    const timeline: TimelineEvent[] = match.timeline || [];

    // Fallback default events if order is fresh without explicit timeline array
    if (timeline.length === 0) {
      return [
        {
          id: `evt-1`,
          status: match.status || "PENDING",
          actor: match.customerName || "Customer",
          message: `Order #${orderId} created via ${match.channel || "Online Checkout"}.`,
          timestamp: match.createdAt || new Date().toISOString(),
        },
      ];
    }

    return timeline.sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  } catch (err) {
    console.error("Error reading order timeline:", err);
    return [];
  }
}

export function appendTimelineEvent(orderId: string, event: TimelineEvent) {
  if (!fs.existsSync(ORDERS_FILE)) return null;

  const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
  const orders: any[] = JSON.parse(raw);
  const index = orders.findIndex((o) => o.id === orderId || o.orderId === orderId);

  if (index === -1) {
    throw new Error(`Order #${orderId} not found.`);
  }

  const order = orders[index];
  if (!order.timeline) order.timeline = [];

  const newEvent: TimelineEvent = {
    id: `evt-${Date.now()}`,
    status: event.status || order.status || "PENDING",
    actor: event.actor || "System / Admin",
    message: event.message,
    timestamp: event.timestamp || new Date().toISOString(),
    metadata: event.metadata || {},
  };

  order.timeline.push(newEvent);
  orders[index] = order;

  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
  return newEvent;
}
