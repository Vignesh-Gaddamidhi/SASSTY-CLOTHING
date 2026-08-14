import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const RETURNS_FILE = path.join(DATA_DIR, "returns.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(RETURNS_FILE)) {
    const initialReturns = [
      {
        id: "rma-8001",
        rmaNumber: "RMA-SST-8001",
        orderId: "SST-ORD-100201",
        customerName: "Vignesh Gaddamidhi",
        customerEmail: "vignesh@example.com",
        requestType: "RETURN_FOR_REFUND",
        reason: "Fit / Size Too Large",
        items: [
          { sku: "SST-TEE-2026-BLK-M", title: "320 GSM French Terry Tee", qty: 1, size: "M" },
        ],
        requestedExchangeSize: null,
        damageProofUrls: [
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80",
        ],
        pickupAddress: "Flat 402, Jubilee Hills, Hyderabad, Telangana - 500033",
        status: "REQUESTED",
        reverseAwb: "SR-REV-440192",
        refundAmount: 2499,
        refundStatus: "PENDING_INSPECTION",
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(RETURNS_FILE, JSON.stringify(initialReturns, null, 2), "utf-8");
  }
}

export function loadReturns(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(RETURNS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveReturns(returnsList: any[]) {
  ensureFiles();
  fs.writeFileSync(RETURNS_FILE, JSON.stringify(returnsList, null, 2), "utf-8");
}

export interface CreateRmaRequest {
  orderId: string;
  customerEmail: string;
  requestType: "RETURN_FOR_REFUND" | "SIZE_EXCHANGE";
  reason: string;
  items: Array<{
    sku: string;
    title: string;
    quantity: number;
    size?: string;
  }>;
  requestedExchangeSize?: string;
  damageProofUrls?: string[];
  pickupAddress: string;
}

export function createRmaRecord(payload: CreateRmaRequest) {
  ensureFiles();
  const returnsList = loadReturns();

  const {
    orderId,
    customerEmail,
    requestType = "RETURN_FOR_REFUND",
    reason,
    items,
    requestedExchangeSize,
    damageProofUrls = [],
    pickupAddress,
  } = payload;

  if (!orderId || !items || items.length === 0 || !reason || !pickupAddress) {
    throw new Error("Missing required fields for RMA request.");
  }

  let orderMatch: any = null;
  if (fs.existsSync(ORDERS_FILE)) {
    try {
      const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, "utf-8"));
      orderMatch = orders.find((o: any) => o.id === orderId || o.orderId === orderId);
    } catch (err) {
      console.error("Error reading orders file for RMA validation:", err);
    }
  }

  const customerName = orderMatch?.customerName || "Valued Customer";
  const calculatedRefund = items.reduce((acc, i) => acc + (i.quantity || 1) * 2499, 0);

  const rmaRef = `RMA-SST-${Date.now().toString().slice(-6)}`;
  const newRma = {
    id: `rma-${Date.now()}`,
    rmaNumber: rmaRef,
    orderId,
    customerName,
    customerEmail: customerEmail || orderMatch?.customerEmail || "vignesh@example.com",
    requestType,
    reason,
    items,
    requestedExchangeSize: requestType === "SIZE_EXCHANGE" ? requestedExchangeSize || "L" : null,
    damageProofUrls,
    pickupAddress,
    status: "REQUESTED",
    reverseAwb: `SR-REV-${Date.now().toString().slice(-6)}`,
    refundAmount: calculatedRefund,
    refundStatus: "PENDING_INSPECTION",
    createdAt: new Date().toISOString(),
  };

  returnsList.unshift(newRma);
  saveReturns(returnsList);

  return newRma;
}

export function updateRmaStatus(rmaId: string, status: string, adminNotes?: string) {
  const returnsList = loadReturns();
  const index = returnsList.findIndex((r) => r.id === rmaId || r.rmaNumber === rmaId);

  if (index === -1) {
    throw new Error(`RMA Record #${rmaId} not found.`);
  }

  const rma = returnsList[index];
  rma.status = status;
  rma.adminNotes = adminNotes || `Status updated to ${status}`;
  rma.updatedAt = new Date().toISOString();

  if (status === "APPROVED") {
    rma.reverseAwb = rma.reverseAwb || `SR-REV-${Date.now().toString().slice(-6)}`;
  }

  returnsList[index] = rma;
  saveReturns(returnsList);

  // Append entry to associated order timeline
  if (fs.existsSync(ORDERS_FILE)) {
    try {
      const rawOrders = fs.readFileSync(ORDERS_FILE, "utf-8");
      const orders = JSON.parse(rawOrders);
      const matchIdx = orders.findIndex(
        (o: any) => o.id === rma.orderId || o.orderId === rma.orderId
      );
      if (matchIdx >= 0) {
        if (!orders[matchIdx].timeline) orders[matchIdx].timeline = [];
        orders[matchIdx].timeline.push({
          status: `RMA_${status}`,
          message: `RMA #${rma.rmaNumber} updated to ${status}. Note: ${rma.adminNotes}`,
          timestamp: new Date().toISOString(),
        });
        fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error syncing RMA status to order timeline:", err);
    }
  }

  return rma;
}
