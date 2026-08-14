import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FULFILLMENT_FILE = path.join(DATA_DIR, "fulfillments.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FULFILLMENT_FILE)) {
    const initialTasks = [
      {
        id: "ful-101",
        orderId: "SST-ORD-100201",
        assignedEmployee: "Ramesh Kumar (Zone A - Shelf 04)",
        status: "PICKING",
        warehouseCode: "WH-HYD-CENTRAL",
        pickingList: [
          {
            sku: "SST-TEE-2026-BLK-M",
            title: "320 GSM French Terry Tee",
            qty: 2,
            shelfLocation: "A3-04",
            picked: true,
          },
          {
            sku: "SST-CRG-SS26-TAN-L",
            title: "Tactical Cargo Trousers",
            qty: 1,
            shelfLocation: "B1-12",
            picked: false,
          },
        ],
        packingSlipCode: "PS-SST-100201",
        createdAt: "2026-08-14T09:30:00.000Z",
      },
    ];
    fs.writeFileSync(FULFILLMENT_FILE, JSON.stringify(initialTasks, null, 2), "utf-8");
  }
}

export function loadFulfillments(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(FULFILLMENT_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveFulfillments(tasks: any[]) {
  ensureFiles();
  fs.writeFileSync(FULFILLMENT_FILE, JSON.stringify(tasks, null, 2), "utf-8");
}

export interface AssignFulfillmentRequest {
  orderId: string;
  assignedEmployee: string;
  warehouseCode?: string;
  notes?: string;
}

export function assignFulfillmentTask(payload: AssignFulfillmentRequest) {
  ensureFiles();
  const tasks = loadFulfillments();

  // Read associated order details
  let orderDetails: any = null;
  if (fs.existsSync(ORDERS_FILE)) {
    try {
      const rawOrders = fs.readFileSync(ORDERS_FILE, "utf-8");
      const orders = JSON.parse(rawOrders);
      orderDetails = orders.find(
        (o: any) => o.id === payload.orderId || o.orderId === payload.orderId
      );
    } catch (err) {
      console.error("Error reading order for fulfillment assignment:", err);
    }
  }

  const items = orderDetails?.items || [
    { sku: "SST-TEE-2026-BLK-L", title: "320 GSM Heavyweight Drop Shoulder Tee", quantity: 1 },
  ];

  const pickingList = items.map((i: any, idx: number) => ({
    sku: i.sku || i.productId || `SKU-${idx + 1}`,
    title: i.title || "SASSTY Garment",
    qty: i.quantity || 1,
    shelfLocation: `ZONE-${String.fromCharCode(65 + (idx % 3))}-${(idx + 1) * 2}`,
    picked: false,
  }));

  const taskId = `ful-${Date.now()}`;
  const newTask = {
    id: taskId,
    orderId: payload.orderId,
    assignedEmployee: payload.assignedEmployee,
    warehouseCode: payload.warehouseCode || "WH-HYD-CENTRAL",
    status: "PICKING",
    pickingList,
    packingSlipCode: `PS-${payload.orderId}`,
    notes: payload.notes || "Standard Dispatch Priority",
    createdAt: new Date().toISOString(),
  };

  const updated = [newTask, ...tasks.filter((t) => t.orderId !== payload.orderId)];
  saveFulfillments(updated);

  // Update order status in orders.json
  if (fs.existsSync(ORDERS_FILE)) {
    try {
      const rawOrders = fs.readFileSync(ORDERS_FILE, "utf-8");
      const orders = JSON.parse(rawOrders);
      const matchIdx = orders.findIndex(
        (o: any) => o.id === payload.orderId || o.orderId === payload.orderId
      );
      if (matchIdx >= 0) {
        orders[matchIdx].status = "PROCESSING";
        orders[matchIdx].fulfillmentStatus = "PICKING_ASSIGNED";
        orders[matchIdx].assignedEmployee = payload.assignedEmployee;
        fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error updating order fulfillment status:", err);
    }
  }

  return newTask;
}

export function updatePickingItemStatus(taskId: string, sku: string, picked: boolean) {
  const tasks = loadFulfillments();
  const task = tasks.find((t) => t.id === taskId || t.orderId === taskId);

  if (!task) {
    throw new Error(`Fulfillment task #${taskId} not found.`);
  }

  task.pickingList = task.pickingList.map((item: any) =>
    item.sku === sku ? { ...item, picked } : item
  );

  const allPicked = task.pickingList.every((item: any) => item.picked);
  if (allPicked) {
    task.status = "PACKED";
  }

  saveFulfillments(tasks);
  return task;
}
