import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const MANIFESTS_FILE = path.join(DATA_DIR, "shippingManifests.json");

export function getPublicOrderTracking(queryParam: string) {
  if (!queryParam || !queryParam.trim()) {
    throw new Error("Order Reference Number, AWB Code, or Phone Number is required.");
  }

  const query = queryParam.trim().toLowerCase();

  let orders: any[] = [];
  let manifests: any[] = [];

  if (fs.existsSync(ORDERS_FILE)) {
    try {
      orders = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf-8"));
    } catch (err) {
      console.error("Error reading orders file:", err);
    }
  }

  if (fs.existsSync(MANIFESTS_FILE)) {
    try {
      manifests = JSON.parse(fs.readFileSync(MANIFESTS_FILE, "utf-8"));
    } catch (err) {
      console.error("Error reading manifests file:", err);
    }
  }

  // 1. Search for matching order
  const match = orders.find(
    (o) =>
      (o.id && o.id.toLowerCase() === query) ||
      (o.orderId && o.orderId.toLowerCase() === query) ||
      (o.awbNumber && o.awbNumber.toLowerCase() === query) ||
      (o.customerPhone && o.customerPhone.includes(query))
  );

  if (!match) {
    throw new Error(
      `No active order found matching '${queryParam}'. Please check your Order ID or AWB number.`
    );
  }

  // 2. Find associated 3PL manifest if available
  const manifest = manifests.find(
    (m) => m.orderId === match.id || m.orderId === match.orderId || m.awbNumber === match.awbNumber
  );

  // 3. Compute Progress Percentage based on Order State Machine
  let progressPercentage = 25;
  let statusStep = 1;

  switch (match.status) {
    case "PENDING":
      progressPercentage = 25;
      statusStep = 1;
      break;
    case "PROCESSING":
      progressPercentage = 50;
      statusStep = 2;
      break;
    case "SHIPPED":
      progressPercentage = 75;
      statusStep = 3;
      break;
    case "DELIVERED":
      progressPercentage = 100;
      statusStep = 4;
      break;
    case "CANCELLED":
      progressPercentage = 0;
      statusStep = 0;
      break;
    default:
      progressPercentage = 25;
  }

  // 4. Sanitize and build public-safe tracking payload
  const publicTimeline =
    Array.isArray(match.timeline) && match.timeline.length > 0
      ? match.timeline.map((t: any) => ({
          status: t.status,
          message: t.message || `Order status updated to ${t.status}`,
          timestamp: t.timestamp || match.createdAt,
        }))
      : [
          {
            status: match.status || "PENDING",
            message: "Order placed and inventory reserved.",
            timestamp: match.createdAt || new Date().toISOString(),
          },
        ];

  // Mask sensitive customer phone & email for public privacy
  const maskedEmail = match.customerEmail
    ? match.customerEmail.replace(
        /(^.{2})(.*)(?=@)/,
        (gp1: string, gp2: string, gp3: string) => gp2 + "*".repeat(gp3.length)
      )
    : "c***@sassty.com";

  return {
    orderId: match.id || match.orderId,
    status: match.status || "PENDING",
    progressPercentage,
    statusStep,
    customerName: match.customerName || "Valued Customer",
    maskedEmail,
    destinationCity: match.shippingAddress?.split(",")?.slice(-2)[0]?.trim() || "India",
    itemsCount: Array.isArray(match.items)
      ? match.items.reduce((acc: number, i: any) => acc + (i.quantity || 1), 0)
      : 1,
    items: Array.isArray(match.items)
      ? match.items.map((i: any) => ({
          title: i.title,
          quantity: i.quantity,
          size: i.size || "L",
        }))
      : [],
    carrier: match.carrier || manifest?.courierPartner || "SASSTY Logistics",
    awbNumber: match.awbNumber || manifest?.awbNumber || "PENDING_DISPATCH",
    estimatedDelivery: match.status === "DELIVERED" ? "Delivered" : "Within 2 - 4 Business Days",
    placedAt: match.createdAt || new Date().toISOString(),
    timeline: publicTimeline,
  };
}
