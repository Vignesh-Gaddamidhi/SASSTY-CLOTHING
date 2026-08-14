import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const RETURNS_FILE = path.join(DATA_DIR, "returns.json");
const CATALOG_FILE = path.join(DATA_DIR, "catalog.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const CUSTOMERS_FILE = path.join(DATA_DIR, "customers.json");
const REFUNDS_FILE = path.join(DATA_DIR, "refunds.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(REFUNDS_FILE)) {
    fs.writeFileSync(REFUNDS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export function loadRefunds(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(REFUNDS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveRefunds(refunds: any[]) {
  ensureFiles();
  fs.writeFileSync(REFUNDS_FILE, JSON.stringify(refunds, null, 2), "utf-8");
}

export interface ProcessRestockRefundRequest {
  rmaId: string;
  itemCondition: "SELLABLE" | "DAMAGED_SCRAP";
  refundDestination: "STORE_WALLET" | "ORIGINAL_PAYMENT_GATEWAY" | "BANK_TRANSFER_COD";
  inspectorNotes?: string;
}

export function processRestockAndRefund(payload: ProcessRestockRefundRequest) {
  ensureFiles();
  const { rmaId, itemCondition, refundDestination, inspectorNotes } = payload;

  if (!rmaId) {
    throw new Error("rmaId is required to process restocking and refund.");
  }

  // 1. Fetch RMA Record
  if (!fs.existsSync(RETURNS_FILE)) throw new Error("Returns data file not found.");
  const rawReturns = fs.readFileSync(RETURNS_FILE, "utf-8");
  const returnsList = JSON.parse(rawReturns);
  const rmaIndex = returnsList.findIndex((r: any) => r.id === rmaId || r.rmaNumber === rmaId);

  if (rmaIndex === -1) {
    throw new Error(`RMA #${rmaId} not found.`);
  }

  const rma = returnsList[rmaIndex];

  if (rma.refundStatus === "REFUNDED" || rma.refundStatus === "QUEUED") {
    throw new Error(`RMA #${rma.rmaNumber} financial refund has already been queued or completed.`);
  }

  let restockedCount = 0;

  // 2. Restock Sellable Items in Catalog
  if (itemCondition === "SELLABLE" && Array.isArray(rma.items) && fs.existsSync(CATALOG_FILE)) {
    try {
      const rawCatalog = fs.readFileSync(CATALOG_FILE, "utf-8");
      const catalog = JSON.parse(rawCatalog);
      let catalogUpdated = false;

      rma.items.forEach((item: any) => {
        const match = catalog.find((p: any) => p.id === item.productId || p.sku === item.sku);
        if (match) {
          match.stock = (match.stock || 0) + (Number(item.quantity) || 1);
          catalogUpdated = true;
          restockedCount += Number(item.quantity) || 1;
        }
      });

      if (catalogUpdated) {
        fs.writeFileSync(CATALOG_FILE, JSON.stringify(catalog, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error updating catalog inventory during RMA restock:", err);
    }
  }

  // 3. Issue Instant Store Wallet Credit or Queue Refund
  const refundAmount = Number(rma.refundAmount) || 2499;

  if (refundDestination === "STORE_WALLET" && fs.existsSync(CUSTOMERS_FILE)) {
    try {
      const rawCustomers = fs.readFileSync(CUSTOMERS_FILE, "utf-8");
      const customers = JSON.parse(rawCustomers);
      const cleanEmail = (rma.customerEmail || "").toLowerCase().trim();

      const custIndex = customers.findIndex(
        (c: any) => (c.email || "").toLowerCase() === cleanEmail
      );
      if (custIndex >= 0) {
        customers[custIndex].walletBalance =
          (customers[custIndex].walletBalance || 0) + refundAmount;
        fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(customers, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error updating customer store wallet:", err);
    }
  }

  // 4. Create Financial Refund Audit Record
  const refunds = loadRefunds();
  const refundRef = `RFD-${Date.now().toString().slice(-6)}`;
  const newRefundRecord = {
    id: refundRef,
    refundNumber: refundRef,
    rmaNumber: rma.rmaNumber,
    orderId: rma.orderId,
    customerEmail: rma.customerEmail,
    amount: refundAmount,
    refundDestination,
    itemCondition,
    itemsRestocked: itemCondition === "SELLABLE",
    restockedUnits: restockedCount,
    status: refundDestination === "STORE_WALLET" ? "COMPLETED" : "QUEUED_PAYOUT",
    gatewayTxId: `RFD-GATEWAY-${Date.now().toString().slice(-4)}`,
    notes: inspectorNotes || `Processed RMA inspection. Condition: ${itemCondition}`,
    createdAt: new Date().toISOString(),
  };

  refunds.unshift(newRefundRecord);
  saveRefunds(refunds);

  // 5. Update RMA Status
  rma.status = "RECEIVED";
  rma.refundStatus = refundDestination === "STORE_WALLET" ? "REFUNDED" : "QUEUED";
  rma.itemCondition = itemCondition;
  rma.refundDestination = refundDestination;
  rma.refundRecordId = refundRef;
  returnsList[rmaIndex] = rma;
  fs.writeFileSync(RETURNS_FILE, JSON.stringify(returnsList, null, 2), "utf-8");

  // 6. Append Entry to Order Timeline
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
          status: "RMA_REFUND_PROCESSED",
          message: `RMA #${rma.rmaNumber} inspected. Condition: ${itemCondition}. Refund of ₹${refundAmount} issued via ${refundDestination}.`,
          timestamp: new Date().toISOString(),
        });
        fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error updating order timeline for refund:", err);
    }
  }

  return {
    rma,
    refundRecord: newRefundRecord,
    restockedUnits: restockedCount,
    message: `Restocking and refund of ₹${refundAmount} successfully processed.`,
  };
}
