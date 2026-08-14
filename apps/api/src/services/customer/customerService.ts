import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CUSTOMERS_FILE = path.join(DATA_DIR, "customers.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CUSTOMERS_FILE)) {
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export function getCustomers(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(CUSTOMERS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCustomers(customers: any[]) {
  ensureFiles();
  fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(customers, null, 2), "utf-8");
}

export function getOrders(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveOrders(orders: any[]) {
  ensureFiles();
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
}

export function recordOrderAndCustomer(orderData: any) {
  const customers = getCustomers();
  const orders = getOrders();

  const customerEmail = (orderData.customerEmail || orderData.email || "").toLowerCase();
  const customerName = orderData.customerName || orderData.fullName || "Valued Customer";
  const customerPhone = orderData.customerPhone || orderData.phone || "";
  const orderAmount = Number(orderData.totalAmount || orderData.grandTotal) || 0;

  // Determine Payment Type Label & Payment Status
  const rawMethod = (orderData.paymentMethod || "UPI_QR").toUpperCase();
  let paymentType = "INSTANT UPI QR";
  if (rawMethod.includes("SBI") || rawMethod.includes("WIRE")) {
    paymentType = "SBI DIRECT WIRE";
  } else if (rawMethod.includes("COD") || rawMethod.includes("CASH")) {
    paymentType = "CASH ON DELIVERY";
  }

  const paymentStatus = paymentType === "CASH ON DELIVERY" ? "PENDING (COD)" : "COMPLETED";

  // 1. Register or Update Customer Record
  let existingIndex = customers.findIndex(
    (c) =>
      (c.email && c.email.toLowerCase() === customerEmail) || (c.phone && c.phone === customerPhone)
  );

  let updatedCustomer;
  if (existingIndex >= 0) {
    const existing = customers[existingIndex];
    const newTotalSpent = (existing.totalSpent || 0) + orderAmount;
    const newOrderCount = (existing.orderCount || existing.totalOrders || 0) + 1;

    updatedCustomer = {
      ...existing,
      fullName: customerName,
      phone: customerPhone || existing.phone,
      totalSpent: newTotalSpent,
      orderCount: newOrderCount,
      lastPaymentType: paymentType,
      lastPaymentStatus: paymentStatus,
      lastOrderAt: new Date().toISOString().split("T")[0],
      tier:
        newTotalSpent > 100000
          ? "VIP"
          : newTotalSpent > 50000
            ? "PLATINUM"
            : newTotalSpent > 20000
              ? "GOLD"
              : "SILVER",
    };
    customers[existingIndex] = updatedCustomer;
  } else {
    updatedCustomer = {
      id: `cust-${Date.now()}`,
      fullName: customerName,
      email: customerEmail || `customer-${Date.now()}@sassty.com`,
      phone: customerPhone || "+91 98765 43210",
      city: orderData.city || "Hyderabad",
      state: orderData.state || "Telangana",
      tier:
        orderAmount > 100000
          ? "VIP"
          : orderAmount > 50000
            ? "PLATINUM"
            : orderAmount > 20000
              ? "GOLD"
              : "SILVER",
      totalSpent: orderAmount,
      orderCount: 1,
      walletBalance: 0,
      rewardPoints: Math.round(orderAmount / 100),
      lastPaymentType: paymentType,
      lastPaymentStatus: paymentStatus,
      lastOrderAt: new Date().toISOString().split("T")[0],
      joinedAt: new Date().toISOString().split("T")[0],
      tags: ["Online Checkout Customer"],
    };
    customers.unshift(updatedCustomer);
  }

  saveCustomers(customers);

  // 2. Save Order Record
  const newOrder = {
    id: orderData.orderId || `SST-ORD-${Date.now().toString().slice(-6)}`,
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress: orderData.addressLine || orderData.shippingAddress || "",
    totalAmount: orderAmount,
    paymentMethod: paymentType,
    paymentStatus,
    gatewayTxId: orderData.gatewayTxId || `TXN-${Date.now()}`,
    status: "CONFIRMED",
    createdAt: new Date().toISOString(),
    items: orderData.items || [],
  };

  orders.unshift(newOrder);
  saveOrders(orders);

  return { customer: updatedCustomer, order: newOrder };
}
