import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const QR_REGISTRY_FILE = path.join(DATA_DIR, "qrTags.json");

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(QR_REGISTRY_FILE)) {
    const initialTags = [
      {
        id: "qr-001",
        sku: "SST-TEE-2026-BLK-M",
        title: "320 GSM French Terry Drop Shoulder Tee",
        scanUrl: "http://localhost:3000/product/SST-TEE-2026-BLK-M",
        qrDataUrl:
          "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=http%3A%2F%2Flocalhost%3A3000%2Fproduct%2FSST-TEE-2026-BLK-M",
        brand: "SASSTY STREET",
        size: "M",
        color: "Obsidian Black",
        retailPrice: 2499,
        createdAt: "2026-08-14T10:00:00.000Z",
      },
      {
        id: "qr-002",
        sku: "ATL-JCK-2026-SLT-L",
        title: "Atelier Tailored Trench Coat",
        scanUrl: "http://localhost:3000/product/ATL-JCK-2026-SLT-L",
        qrDataUrl:
          "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=http%3A%2F%2Flocalhost%3A3000%2Fproduct%2FATL-JCK-2026-SLT-L",
        brand: "ATELIER SASSTY",
        size: "L",
        color: "Charcoal Slate",
        retailPrice: 6999,
        createdAt: "2026-08-14T12:00:00.000Z",
      },
    ];
    fs.writeFileSync(QR_REGISTRY_FILE, JSON.stringify(initialTags, null, 2), "utf-8");
  }
}

export function loadQrTags(): any[] {
  ensureFile();
  try {
    const raw = fs.readFileSync(QR_REGISTRY_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveQrTags(tags: any[]) {
  ensureFile();
  fs.writeFileSync(QR_REGISTRY_FILE, JSON.stringify(tags, null, 2), "utf-8");
}

export interface QrGenerationRequest {
  sku: string;
  title: string;
  brand?: string;
  size?: string;
  color?: string;
  retailPrice?: number;
  baseUrl?: string;
}

export function createQrTagRecord(payload: QrGenerationRequest) {
  const {
    sku,
    title,
    brand = "SASSTY MENSWEAR",
    size = "L",
    color = "Standard",
    retailPrice = 2499,
    baseUrl = "http://localhost:3000",
  } = payload;

  const current = loadQrTags();
  const cleanSku = sku.trim().toUpperCase();
  const scanUrl = `${baseUrl.replace(/\/$/, "")}/product/${cleanSku}`;
  const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(scanUrl)}`;

  const newTag = {
    id: `qr-${Date.now()}`,
    sku: cleanSku,
    title,
    scanUrl,
    qrDataUrl,
    brand,
    size,
    color,
    retailPrice: Number(retailPrice) || 2499,
    createdAt: new Date().toISOString(),
  };

  const updated = [newTag, ...current.filter((t) => t.sku !== cleanSku)];
  saveQrTags(updated);
  return newTag;
}

export function bulkGenerateQrTags(
  items: QrGenerationRequest[],
  baseUrl: string = "http://localhost:3000"
) {
  return items.map((item) => createQrTagRecord({ ...item, baseUrl }));
}
