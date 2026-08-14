import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const CATALOG_FILE = path.join(DATA_DIR, "catalog.json");
const CUSTOMERS_FILE = path.join(DATA_DIR, "customers.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ORDERS_FILE)) {
    const seedOrders = [
      {
        id: "SST-ORD-100201",
        orderId: "SST-ORD-100201",
        channel: "ONLINE_STOREFRONT",
        customerName: "Vignesh Gaddamidhi",
        customerEmail: "vignesh@example.com",
        customerPhone: "+91 96189 55691",
        shippingAddress: "Flat 402, Jubilee Hills, Hyderabad, Telangana - 500033",
        items: [
          {
            productId: "cat-1",
            sku: "SST-TEE-2026-BLK-M",
            title: "320 GSM French Terry Drop Shoulder Tee",
            price: 2499,
            quantity: 1,
            size: "M",
            color: "Obsidian Black",
          },
        ],
        subtotal: 2118,
        gstTaxAmount: 381,
        discountAmount: 0,
        totalAmount: 2499,
        paymentMethod: "UPI_QR",
        paymentStatus: "CAPTURED",
        gatewayTxId: "TXN-UPI-987654321",
        status: "PROCESSING",
        inventoryLocked: true,
        fulfillmentStatus: "UNFULFILLED",
        timeline: [
          {
            status: "PENDING",
            message: "Order placed via online storefront.",
            timestamp: "2026-08-14T09:00:00.000Z",
          },
          {
            status: "PROCESSING",
            message: "Payment captured via UPI QR.",
            timestamp: "2026-08-14T09:05:00.000Z",
          },
        ],
        createdAt: "2026-08-14T09:00:00.000Z",
      },
    ];
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(seedOrders, null, 2), "utf-8");
  }
  if (!fs.existsSync(CATALOG_FILE)) {
    fs.writeFileSync(CATALOG_FILE, JSON.stringify([], null, 2), "utf-8");
  }
  if (!fs.existsSync(CUSTOMERS_FILE)) {
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export function loadOrders(): any[] {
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

export interface CheckoutPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
  };
  items: Array<{
    productId: string;
    sku?: string;
    title: string;
    price: number;
    quantity: number;
    size?: string;
    color?: string;
  }>;
  paymentMethod: "UPI_QR" | "SBI_WIRE" | "COD" | "CARD";
  gatewayTxId?: string;
  discountCode?: string;
  discountAmount?: number;
}

export function captureOnlineOrder(payload: CheckoutPayload) {
  ensureFiles();
  const orders = loadOrders();

  const {
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    items,
    paymentMethod,
    gatewayTxId,
    discountCode,
    discountAmount = 0,
  } = payload;

  if (!customerName || !customerEmail || !items || items.length === 0) {
    throw new Error("Invalid checkout payload: Missing customer info or items.");
  }

  let calculatedSubtotal = 0;
  const verifiedItems = items.map((item) => {
    const qty = Math.max(1, Number(item.quantity) || 1);
    const price = Number(item.price) || 1999;
    const itemTotal = price * qty;
    calculatedSubtotal += itemTotal;

    return {
      productId: item.productId || `prod-${Date.now()}`,
      sku: item.sku || `SKU-${Date.now()}`,
      title: item.title || "SASSTY Garment",
      price,
      quantity: qty,
      size: item.size || "L",
      color: item.color || "Standard",
      itemTotal,
    };
  });

  const taxAmount = Math.round(calculatedSubtotal * 0.18);
  const finalDiscount = Number(discountAmount) || 0;
  const grandTotal = Math.max(0, calculatedSubtotal + taxAmount - finalDiscount);

  const orderRef = `SST-ORD-${Date.now().toString().slice(-6)}`;
  const newOrder = {
    id: orderRef,
    orderId: orderRef,
    channel: "ONLINE_STOREFRONT",
    customerName,
    customerEmail: customerEmail.toLowerCase().trim(),
    customerPhone,
    shippingAddress: `${shippingAddress.addressLine}, ${shippingAddress.city}, ${shippingAddress.state} - ${shippingAddress.postalCode}`,
    items: verifiedItems,
    subtotal: calculatedSubtotal,
    gstTaxAmount: taxAmount,
    discountCode: discountCode || null,
    discountAmount: finalDiscount,
    totalAmount: grandTotal,
    paymentMethod,
    paymentStatus: paymentMethod === "COD" ? "UNPAID" : "CAPTURED",
    gatewayTxId: gatewayTxId || `TXN-${Date.now()}`,
    status: "PENDING",
    inventoryLocked: true,
    fulfillmentStatus: "UNFULFILLED",
    timeline: [
      {
        status: "PENDING",
        message: "Order payload captured via online checkout pipeline.",
        timestamp: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newOrder);
  saveOrders(orders);

  return newOrder;
}
