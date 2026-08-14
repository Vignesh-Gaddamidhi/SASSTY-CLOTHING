import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "catalog.json");

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2), "utf-8");
  }
}

export function loadProducts(): any[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading catalog file:", err);
    return [];
  }
}

export function saveProducts(products: any[]) {
  ensureDataFile();
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(products, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing catalog file:", err);
  }
}

export function createSingleProduct(p: any) {
  const current = loadProducts();

  const rawPrice = p.price ?? p.basePrice ?? p.retailPrice ?? 1999;
  const numPrice = typeof rawPrice === "number" ? rawPrice : parseFloat(rawPrice) || 1999;

  const rawCompare = p.comparePrice ?? p.originalPrice;
  const comparePrice = rawCompare ? Number(rawCompare) : Math.round(numPrice * 1.2);

  const mainImg =
    p.image ||
    p.imageUrl ||
    (Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : null) ||
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&q=80";

  const productId = p.id || p.masterSku || p.sku || `mens-prod-${Date.now()}`;

  const newProduct = {
    id: productId,
    title: p.title || p.name || "Men's Master Garment",
    slug: p.slug || (p.title || "garment").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: p.sku || p.masterSku || `SST-MENS-${Date.now().toString().slice(-4)}`,
    brand: p.brand || p.brandId || "ATELIER SASSTY",
    category: p.category || p.categoryId || "Menswear",
    price: numPrice,
    originalPrice: comparePrice,
    taxRate: Number(p.taxRate) || 18,
    costPerItem: Number(p.costPerItem) || Math.round(numPrice * 0.4),
    stock: Number(p.stock) || 50,
    status: p.status || "PUBLISHED",
    image: mainImg,
    images: Array.isArray(p.images) && p.images.length > 0 ? p.images : [mainImg],
    description: p.description || "High-density premium fabric engineered for SASSTY MENSWEAR.",
    fabricComposition: p.fabricComposition || "100% Combed Heavyweight Cotton",
    fitType: p.fitType || "Tailored Oversized Street Fit",
    gsmWeight: p.gsmWeight || "320",
    countryOfOrigin: p.countryOfOrigin || "India",
    details: p.details || [
      p.fabricComposition || "100% Certified High-Density Fabric",
      p.fitType || "Tailored Fit for Men",
      `${p.gsmWeight || 320} GSM Fabric Weight`,
    ],
    sizes: Array.isArray(p.sizes) && p.sizes.length > 0 ? p.sizes : ["S", "M", "L", "XL", "XXL"],
    createdAt: new Date().toISOString(),
  };

  const updated = [newProduct, ...current.filter((item) => item.id !== newProduct.id)];
  saveProducts(updated);
  return newProduct;
}

export function deleteAllProducts() {
  saveProducts([]);
  return [];
}

export function deleteProductsByIds(ids: string[]) {
  const current = loadProducts();
  const updated = current.filter((p) => !ids.includes(p.id));
  saveProducts(updated);
  return updated;
}

export function bulkImportProducts(products: any[]) {
  const current = loadProducts();

  const formattedNew = products.map((p, index) => {
    const rawPrice = p.price ?? p.basePrice ?? p.retailPrice ?? 1999;
    const numPrice = typeof rawPrice === "number" ? rawPrice : parseFloat(rawPrice) || 1999;

    const mainImg =
      p.image ||
      p.imageUrl ||
      (Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : null) ||
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&q=80";

    return {
      id: p.id || p.sku || `mens-prod-${Date.now()}-${index}`,
      title: p.title || p.name || "Men's Apparel",
      sku: p.sku || `SKU-MENS-${index + 1}`,
      brand: p.brand || "SASSTY MENSWEAR",
      category: p.category || "Menswear",
      price: numPrice,
      originalPrice: p.originalPrice ? Number(p.originalPrice) : Math.round(numPrice * 1.2),
      stock: Number(p.stock) || 50,
      status: p.status || "PUBLISHED",
      image: mainImg,
      images: Array.isArray(p.images) && p.images.length > 0 ? p.images : [mainImg],
      description:
        p.description || "Premium 100% combed cotton crafted exclusively for SASSTY MENSWEAR.",
      details: p.details || [
        "100% Certified High-Density Fabric",
        "Tailored Fit for Men",
        "Machine Wash Cold",
      ],
      sizes: Array.isArray(p.sizes) && p.sizes.length > 0 ? p.sizes : ["S", "M", "L", "XL", "XXL"],
    };
  });

  const newKeys = new Set(formattedNew.flatMap((item) => [item.id, item.sku]));
  const filteredCurrent = current.filter((item) => !newKeys.has(item.id) && !newKeys.has(item.sku));
  const mergedCatalog = [...formattedNew, ...filteredCurrent];

  saveProducts(mergedCatalog);
  return mergedCatalog;
}
