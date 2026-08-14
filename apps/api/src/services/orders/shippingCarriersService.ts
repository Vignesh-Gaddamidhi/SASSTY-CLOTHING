import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const MANIFESTS_FILE = path.join(DATA_DIR, "shippingManifests.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(MANIFESTS_FILE)) {
    const defaultManifests = [
      {
        id: "shp-9001",
        orderId: "SST-ORD-100201",
        carrier: "SHIPROCKET",
        awbNumber: "SR-AWB-987654321",
        courierPartner: "Delhivery Air Express",
        pickupPincode: "500033",
        deliveryPincode: "560001",
        deadWeightKg: 0.85,
        volumetricWeightKg: 1.12,
        shippingFeeInr: 120,
        status: "MANIFEST_GENERATED",
        labelPdfUrl: "http://localhost:4001/api/orders/shipping/label/SR-AWB-987654321",
        createdAt: "2026-08-14T11:00:00.000Z",
      },
    ];
    fs.writeFileSync(MANIFESTS_FILE, JSON.stringify(defaultManifests, null, 2), "utf-8");
  }
}

export function loadShippingManifests(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(MANIFESTS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveShippingManifests(manifests: any[]) {
  ensureFiles();
  fs.writeFileSync(MANIFESTS_FILE, JSON.stringify(manifests, null, 2), "utf-8");
}

export type CarrierPartner = "SHIPROCKET" | "DELHIVERY" | "BLUEDART";

export interface GenerateAwbRequest {
  orderId: string;
  carrier: CarrierPartner;
  courierMode?: "AIR" | "SURFACE";
  deadWeightKg?: number; // Actual scale weight
  lengthCm?: number;
  widthCm?: number;
  heightCm?: number;
}

// Scaffolded 3PL AWB Generators
function generateAwbForCarrier(carrier: CarrierPartner): {
  awb: string;
  courierName: string;
  fee: number;
} {
  const randomSuffix = Math.floor(100000000 + Math.random() * 900000000);
  switch (carrier) {
    case "SHIPROCKET":
      return {
        awb: `SR-AWB-${randomSuffix}`,
        courierName: "Shiprocket (Xpressbees Air)",
        fee: 95,
      };
    case "DELHIVERY":
      return {
        awb: `DLH-WAY-${randomSuffix}`,
        courierName: "Delhivery Direct Surface",
        fee: 110,
      };
    case "BLUEDART":
      return {
        awb: `BD-AIR-${randomSuffix}`,
        courierName: "BlueDart Express Priority",
        fee: 160,
      };
  }
}

export function generateAwbManifest(payload: GenerateAwbRequest) {
  ensureFiles();
  const manifests = loadShippingManifests();

  const {
    orderId,
    carrier = "SHIPROCKET",
    deadWeightKg = 0.8,
    lengthCm = 30,
    widthCm = 25,
    heightCm = 10,
  } = payload;

  // Calculate Volumetric Weight: (L * W * H) / 5000 (Industry Standard)
  const volumetricWeightKg = Number(((lengthCm * widthCm * heightCm) / 5000).toFixed(2));
  const billableWeightKg = Math.max(deadWeightKg, volumetricWeightKg);

  const { awb, courierName, fee } = generateAwbForCarrier(carrier);

  const newManifest = {
    id: `shp-${Date.now()}`,
    orderId,
    carrier,
    awbNumber: awb,
    courierPartner: courierName,
    deadWeightKg,
    volumetricWeightKg,
    billableWeightKg,
    dimensions: `${lengthCm}x${widthCm}x${heightCm} cm`,
    shippingFeeInr: fee,
    status: "MANIFEST_GENERATED",
    trackingUrl: `http://localhost:3000/track-order?awb=${awb}`,
    labelPdfUrl: `http://localhost:4001/api/orders/shipping/label/${awb}`,
    createdAt: new Date().toISOString(),
  };

  const updated = [newManifest, ...manifests.filter((m) => m.orderId !== orderId)];
  saveShippingManifests(updated);

  // Update order status in orders.json to SHIPPED
  if (fs.existsSync(ORDERS_FILE)) {
    try {
      const rawOrders = fs.readFileSync(ORDERS_FILE, "utf-8");
      const orders = JSON.parse(rawOrders);
      const matchIdx = orders.findIndex((o: any) => o.id === orderId || o.orderId === orderId);
      if (matchIdx >= 0) {
        orders[matchIdx].status = "SHIPPED";
        orders[matchIdx].fulfillmentStatus = "SHIPPED";
        orders[matchIdx].awbNumber = awb;
        orders[matchIdx].carrier = courierName;
        orders[matchIdx].shippedAt = new Date().toISOString();

        if (!orders[matchIdx].timeline) orders[matchIdx].timeline = [];
        orders[matchIdx].timeline.push({
          status: "SHIPPED",
          message: `AWB ${awb} generated via ${courierName}. Parcel handed to carrier.`,
          timestamp: new Date().toISOString(),
        });

        fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
      }
    } catch (err) {
      console.error("Error updating order status for 3PL dispatch:", err);
    }
  }

  return newManifest;
}
