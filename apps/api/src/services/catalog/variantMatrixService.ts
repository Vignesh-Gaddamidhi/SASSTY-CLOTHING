import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const VARIANTS_FILE = path.join(DATA_DIR, "variants.json");

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(VARIANTS_FILE)) {
    fs.writeFileSync(VARIANTS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export function loadVariants(): any[] {
  ensureFile();
  try {
    const raw = fs.readFileSync(VARIANTS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveVariants(variants: any[]) {
  ensureFile();
  fs.writeFileSync(VARIANTS_FILE, JSON.stringify(variants, null, 2), "utf-8");
}

export interface MatrixBuildRequest {
  masterSku: string;
  baseTitle: string;
  basePrice: number;
  baseStock: number;
  sizes: string[];
  colors: Array<{ name: string; hex: string; code: string }>;
}

export function generateVariantMatrix(payload: MatrixBuildRequest) {
  const { masterSku, baseTitle, basePrice, baseStock, sizes, colors } = payload;
  const current = loadVariants();

  const generatedVariants: any[] = [];

  sizes.forEach((size) => {
    colors.forEach((color) => {
      const variantSku = `${masterSku}-${color.code.toUpperCase()}-${size.toUpperCase()}`;

      const newVariant = {
        id: `var-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        masterSku,
        variantSku,
        title: `${baseTitle} (${color.name} / ${size})`,
        size,
        colorName: color.name,
        colorHex: color.hex,
        price: Number(basePrice) || 1999,
        stock: Number(baseStock) || 25,
        barcode: `890${Math.floor(1000000000 + Math.random() * 9000000000)}`,
        status: "ACTIVE",
      };

      generatedVariants.push(newVariant);
    });
  });

  // Deduplicate against existing variant SKUs
  const existingSkus = new Set(current.map((v) => v.variantSku));
  const filteredNew = generatedVariants.filter((v) => !existingSkus.has(v.variantSku));
  const merged = [...filteredNew, ...current];

  saveVariants(merged);
  return {
    count: generatedVariants.length,
    variants: generatedVariants,
    masterSku,
  };
}

export function bulkUpdateVariants(updatedList: any[]) {
  const current = loadVariants();
  const updateMap = new Map(updatedList.map((v) => [v.variantSku || v.id, v]));

  const merged = current.map((item) => {
    const match = updateMap.get(item.variantSku) || updateMap.get(item.id);
    return match ? { ...item, ...match } : item;
  });

  saveVariants(merged);
  return merged;
}
