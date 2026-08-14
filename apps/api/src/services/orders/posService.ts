import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const CUSTOMERS_FILE = path.join(DATA_DIR, "customers.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
  if (!fs.existsSync(CUSTOMERS_FILE)) {
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export interface PosOrderPayload {
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  items: Array<{
    productId: string;
    title: string;
    price: number;
    quantity: number;
    size?: string;
  }>;
  customDiscountType: "FLAT" | "PERCENTAGE";
  customDiscountValue: number;
  paymentMethod: "CASH" | "CARD_POS" | "MANUAL_UPI";
  cashReceived?: number;
  terminalNotes?: string;
}

export function processPosOrder(payload: PosOrderPayload) {
  ensureFiles();

  const {
    customerName = "Walk-in Customer",
    customerEmail = "walkin@sassty.com",
    customerPhone = "+91 99999 99999",
    items,
    customDiscountType,
    customDiscountValue,
    paymentMethod,
    cashReceived,
    terminalNotes,
  } = payload;

  if (!items || items.length === 0) {
    throw new Error("Cannot process POS order: Cart is empty.");
  }

  // Calculate Subtotal
  let rawSubtotal = 0;
  const processedItems = items.map((i) => {
    const qty = Math.max(1, Number(i.quantity) || 1);
    const price = Number(i.price) || 0;
    const lineTotal = price * qty;
    rawSubtotal += lineTotal;

    return {
      productId: i.productId,
      title: i.title,
      price,
      quantity: qty,
      size: i.size || "L",
      lineTotal,
    };
  });

  // Calculate Custom Discount
  let discountAmount = 0;
  if (customDiscountType === "PERCENTAGE") {
    discountAmount = Math.round((rawSubtotal * (Number(customDiscountValue) || 0)) / 100);
  } else {
    discountAmount = Number(customDiscountValue) || 0;
  }
  discountAmount = Math.min(rawSubtotal, discountAmount);

  const taxableAmount = rawSubtotal - discountAmount;
  const gstTax = Math.round(taxableAmount * 0.18); // 18% GST
  const grandTotal = taxableAmount + gstTax;

  const changeDue =
    paymentMethod === "CASH" && cashReceived ? Math.max(0, Number(cashReceived) - grandTotal) : 0;

  const orderRef = `SST-POS-${Date.now().toString().slice(-6)}`;

  // Save Order Record
  const rawOrders = fs.readFileSync(ORDERS_FILE, "utf-8");
  const orders = JSON.parse(rawOrders);

  const newPosOrder = {
    id: orderRef,
    orderId: orderRef,
    channel: "PHYSICAL_POS_TERMINAL",
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress: "Instore Counter Pickup / Direct Checkout",
    items: processedItems,
    subtotal: rawSubtotal,
    discountType: customDiscountType,
    discountValue: customDiscountValue,
    discountAmount,
    gstTaxAmount: gstTax,
    totalAmount: grandTotal,
    paymentMethod,
    paymentStatus: "CAPTURED",
    cashReceived: paymentMethod === "CASH" ? Number(cashReceived) || grandTotal : null,
    changeDue,
    gatewayTxId: `POS-${paymentMethod}-${Date.now().toString().slice(-4)}`,
    status: "CONFIRMED",
    fulfillmentStatus: "FULFILLED",
    terminalNotes: terminalNotes || "Counter Checkout",
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newPosOrder);
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");

  // Update Customer CRM
  try {
    const rawCust = fs.readFileSync(CUSTOMERS_FILE, "utf-8");
    const customers = JSON.parse(rawCust);
    const cleanEmail = customerEmail.toLowerCase().trim();

    let existingIndex = customers.findIndex(
      (c: any) => (c.email || "").toLowerCase() === cleanEmail
    );
    if (existingIndex >= 0) {
      customers[existingIndex].totalSpent = (customers[existingIndex].totalSpent || 0) + grandTotal;
      customers[existingIndex].orderCount = (customers[existingIndex].orderCount || 0) + 1;
      customers[existingIndex].lastOrderAt = new Date().toISOString();
    } else {
      customers.unshift({
        id: `cust-${Date.now()}`,
        fullName: customerName,
        email: cleanEmail,
        phone: customerPhone,
        city: "Hyderabad",
        state: "Telangana",
        tier: "SILVER",
        totalSpent: grandTotal,
        orderCount: 1,
        walletBalance: 0,
        rewardPoints: Math.round(grandTotal / 100),
        joinedAt: new Date().toISOString(),
      });
    }
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(customers, null, 2), "utf-8");
  } catch (err) {
    console.error("POS Customer sync warning:", err);
  }

  return newPosOrder;
}
