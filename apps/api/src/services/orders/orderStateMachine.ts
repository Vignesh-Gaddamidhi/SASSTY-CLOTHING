import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const CATALOG_FILE = path.join(DATA_DIR, "catalog.json");

export type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

// STRICT STATE TRANSITION MATRIX
const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"], // Cannot cancel once shipped
  DELIVERED: [], // Terminal state
  CANCELLED: [], // Terminal state
};

export function isValidTransition(currentStatus: OrderStatus, targetStatus: OrderStatus): boolean {
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  return allowed.includes(targetStatus);
}

export function transitionOrderStatus(orderId: string, newStatus: OrderStatus, note?: string) {
  if (!fs.existsSync(ORDERS_FILE)) {
    throw new Error("Orders registry file not found.");
  }

  const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
  const orders: any[] = JSON.parse(raw);

  const index = orders.findIndex((o) => o.id === orderId || o.orderId === orderId);
  if (index === -1) {
    throw new Error(`Order #${orderId} not found.`);
  }

  const order = orders[index];
  const currentStatus: OrderStatus = order.status || "PENDING";

  // Check if transition is identical
  if (currentStatus === newStatus) {
    return { order, transitionExecuted: false, message: `Order is already in ${newStatus} state.` };
  }

  // Validate state transition rule
  if (!isValidTransition(currentStatus, newStatus)) {
    throw new Error(
      `Illegal State Transition: Cannot move order #${orderId} from '${currentStatus}' to '${newStatus}'. Allowed next states: [${ALLOWED_TRANSITIONS[currentStatus].join(", ")}]`
    );
  }

  // Handle Restocking Inventory when order is CANCELLED
  if (newStatus === "CANCELLED" && fs.existsSync(CATALOG_FILE)) {
    try {
      const rawCat = fs.readFileSync(CATALOG_FILE, "utf-8");
      const catalog = JSON.parse(rawCat);
      let catalogUpdated = false;

      if (Array.isArray(order.items)) {
        order.items.forEach((item: any) => {
          const match = catalog.find((p: any) => p.id === item.productId || p.sku === item.sku);
          if (match) {
            match.stock = (match.stock || 0) + (Number(item.quantity) || 1);
            catalogUpdated = true;
          }
        });
      }

      if (catalogUpdated) {
        fs.writeFileSync(CATALOG_FILE, JSON.stringify(catalog, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error restocking inventory on order cancellation:", err);
    }
  }

  // Perform State Update & Append Audit Timeline
  order.status = newStatus;
  if (!order.timeline) order.timeline = [];

  order.timeline.push({
    status: newStatus,
    previousStatus: currentStatus,
    note: note || `Order status updated to ${newStatus}`,
    timestamp: new Date().toISOString(),
  });

  if (newStatus === "SHIPPED") order.shippedAt = new Date().toISOString();
  if (newStatus === "DELIVERED") order.deliveredAt = new Date().toISOString();
  if (newStatus === "CANCELLED") order.cancelledAt = new Date().toISOString();

  orders[index] = order;
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");

  return {
    order,
    transitionExecuted: true,
    message: `Order #${orderId} state updated: ${currentStatus} -> ${newStatus}`,
  };
}
