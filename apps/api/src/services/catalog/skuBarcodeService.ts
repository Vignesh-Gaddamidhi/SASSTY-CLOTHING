import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const SKUS_FILE = path.join(DATA_DIR, "skus.json");

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(SKUS_FILE)) {
    const initialSkus = [
      {
        id: "sku-001",
        masterSku: "SST-TEE-2026",
        variantSku: "SST-TEE-2026-BLK-M",
        title: "320 GSM French Terry Tee (Obsidian Black / M)",
        brandCode: "SST",
        categoryCode: "TEE",
        seasonCode: "SS26",
        barcodeType: "EAN-13",
        barcodeNumber: "8901234567891",
        stockOnHand: 45,
        reorderPoint: 10,
        unitCostInr: 850,
        retailPriceInr: 2499,
        createdAt: "2026-08-10T10:00:00.000Z",
      },
      {
        id: "sku-002",
        masterSku: "ATL-JCK-2026",
        variantSku: "ATL-JCK-2026-SLT-L",
        title: "Atelier Tailored Trench Coat (Charcoal Slate / L)",
        brandCode: "ATL",
        categoryCode: "JCK",
        seasonCode: "FW26",
        barcodeType: "EAN-13",
        barcodeNumber: "8909876543214",
        stockOnHand: 18,
        reorderPoint: 5,
        unitCostInr: 2400,
        retailPriceInr: 6999,
        createdAt: "2026-08-12T14:20:00.000Z",
      },
    ];
    fs.writeFileSync(SKUS_FILE, JSON.stringify(initialSkus, null, 2), "utf-8");
  }
}

export function loadSkus(): any[] {
  ensureFile();
  try {
    const raw = fs.readFileSync(SKUS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveSkus(skus: any[]) {
  ensureFile();
  fs.writeFileSync(SKUS_FILE, JSON.stringify(skus, null, 2), "utf-8");
}

// Calculate standard EAN-13 Modulo-10 Check Digit
export function calculateEan13CheckDigit(first12Digits: string): number {
  if (!/^\d{12}$/.test(first12Digits)) {
    throw new Error("First 12 digits required to calculate EAN-13 check digit.");
  }
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = parseInt(first12Digits[i], 10);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  const remainder = sum % 10;
  return remainder === 0 ? 0 : 10 - remainder;
}

// Generate valid EAN-13 Barcode number (Country Prefix 890 for India GS1)
export function generateEan13Barcode(prefix: string = "890"): string {
  const randomBody = Math.floor(100000001 + Math.random() * 899999999).toString();
  const first12 = `${prefix}${randomBody}`;
  const checkDigit = calculateEan13CheckDigit(first12);
  return `${first12}${checkDigit}`;
}

// Validate existing EAN-13
export function validateEan13Barcode(barcode: string): boolean {
  if (!/^\d{13}$/.test(barcode)) return false;
  const first12 = barcode.slice(0, 12);
  const actualCheck = parseInt(barcode[12], 10);
  const expectedCheck = calculateEan13CheckDigit(first12);
  return actualCheck === expectedCheck;
}

export interface SkuGenerationRequest {
  brandCode: string; // e.g. SST, ATL, USP
  categoryCode: string; // e.g. TEE, SHRT, CRG, JCK
  seasonCode?: string; // e.g. SS26, FW26
  colorCode: string; // e.g. BLK, WHT, TAN
  sizeCode: string; // e.g. S, M, L, XL
  title: string;
  unitCostInr?: number;
  retailPriceInr?: number;
  stockOnHand?: number;
}

export function generateStructuredSku(payload: SkuGenerationRequest) {
  const {
    brandCode,
    categoryCode,
    seasonCode = "SS26",
    colorCode,
    sizeCode,
    title,
    unitCostInr = 800,
    retailPriceInr = 2499,
    stockOnHand = 50,
  } = payload;

  const current = loadSkus();

  const formattedBrand = brandCode.trim().toUpperCase();
  const formattedCategory = categoryCode.trim().toUpperCase();
  const formattedSeason = seasonCode.trim().toUpperCase();
  const formattedColor = colorCode.trim().toUpperCase();
  const formattedSize = sizeCode.trim().toUpperCase();

  const masterSku = `${formattedBrand}-${formattedCategory}-${formattedSeason}`;
  const variantSku = `${masterSku}-${formattedColor}-${formattedSize}`;

  const barcodeNumber = generateEan13Barcode("890");

  const newSkuRecord = {
    id: `sku-${Date.now()}`,
    masterSku,
    variantSku,
    title: `${title} (${formattedColor} / ${formattedSize})`,
    brandCode: formattedBrand,
    categoryCode: formattedCategory,
    seasonCode: formattedSeason,
    barcodeType: "EAN-13",
    barcodeNumber,
    stockOnHand: Number(stockOnHand) || 50,
    reorderPoint: 10,
    unitCostInr: Number(unitCostInr) || 800,
    retailPriceInr: Number(retailPriceInr) || 2499,
    createdAt: new Date().toISOString(),
  };

  const updated = [newSkuRecord, ...current.filter((s) => s.variantSku !== variantSku)];
  saveSkus(updated);

  return newSkuRecord;
}
