import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "orders.json");

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2), "utf-8");
  }
}

export function loadOrders(): any[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading orders file:", err);
    return [];
  }
}

export function saveOrders(orders: any[]) {
  ensureDataFile();
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(orders, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing orders file:", err);
  }
}

export function createNewOrder(orderData: any) {
  const currentOrders = loadOrders();
  const newOrder = {
    id: orderData.orderId || `SST-ORD-${Date.now().toString().slice(-6)}`,
    customerName: orderData.customerName || "Vignesh Gaddamidhi",
    customerEmail: orderData.customerEmail || "vignesh@example.com",
    customerPhone: orderData.customerPhone || "9618955691",
    shippingAddress: orderData.shippingAddress || "Flat 402, Jubilee Hills, Hyderabad",
    amount: Number(orderData.amount) || 0,
    paymentMethod: orderData.paymentMethod || "SBI Direct Bank Wire",
    paymentStatus: "PAID",
    orderStatus: "PROCESSING",
    items: orderData.items || [],
    createdAt: new Date().toISOString(),
  };

  currentOrders.unshift(newOrder); // Add new order to the top of the list
  saveOrders(currentOrders);
  return newOrder;
}
