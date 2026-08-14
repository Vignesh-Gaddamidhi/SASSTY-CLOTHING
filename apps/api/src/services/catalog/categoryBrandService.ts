import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CATEGORIES_FILE = path.join(DATA_DIR, "categories.json");
const BRANDS_FILE = path.join(DATA_DIR, "brands.json");

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CATEGORIES_FILE)) {
    const defaultCats = [
      {
        id: "cat-1",
        name: "Drop Shoulder Tees",
        slug: "drop-shoulder-tees",
        parentId: null,
        description: "Oversized 320 GSM French terry tees.",
      },
      {
        id: "cat-2",
        name: "Shirts",
        slug: "shirts",
        parentId: null,
        description: "Pique polo & oxford button-down shirts.",
      },
      {
        id: "cat-3",
        name: "Cargo & Pants",
        slug: "cargo-pants",
        parentId: null,
        description: "Tactical cargo trousers and relaxed trousers.",
      },
      {
        id: "cat-4",
        name: "Hoodies & Jackets",
        slug: "hoodies-jackets",
        parentId: null,
        description: "Heavyweight 450 GSM winter outerwear.",
      },
    ];
    fs.writeFileSync(CATEGORIES_FILE, JSON.stringify(defaultCats, null, 2), "utf-8");
  }
  if (!fs.existsSync(BRANDS_FILE)) {
    const defaultBrands = [
      {
        id: "brd-1",
        name: "ATELIER SASSTY",
        slug: "atelier-sassty",
        logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=200",
        status: "ACTIVE",
      },
      {
        id: "brd-2",
        name: "SASSTY STREET",
        slug: "sassty-street",
        logo: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=200",
        status: "ACTIVE",
      },
    ];
    fs.writeFileSync(BRANDS_FILE, JSON.stringify(defaultBrands, null, 2), "utf-8");
  }
}

export function getCategories(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(CATEGORIES_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCategories(categories: any[]) {
  ensureFiles();
  fs.writeFileSync(CATEGORIES_FILE, JSON.stringify(categories, null, 2), "utf-8");
}

export function createCategoryRecord(data: any) {
  const current = getCategories();
  const rawName = String(data.name || "New Category").trim();
  const slug =
    data.slug ||
    rawName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const newCat = {
    id: data.id || `cat-${Date.now()}`,
    name: rawName,
    slug: slug || `category-${Date.now()}`,
    parentId: data.parentId || null,
    description: data.description || "Curated SASSTY Menswear category.",
  };

  const updated = [newCat, ...current.filter((c) => c.id !== newCat.id)];
  saveCategories(updated);
  return newCat;
}

export function deleteCategoryRecord(id: string) {
  const current = getCategories();
  const updated = current.filter((c) => c.id !== id && c.parentId !== id);
  saveCategories(updated);
  return updated;
}

export function getBrands(): any[] {
  ensureFiles();
  try {
    const raw = fs.readFileSync(BRANDS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveBrands(brands: any[]) {
  ensureFiles();
  fs.writeFileSync(BRANDS_FILE, JSON.stringify(brands, null, 2), "utf-8");
}

export function createBrandRecord(data: any) {
  const current = getBrands();
  const newBrand = {
    id: data.id || `brd-${Date.now()}`,
    name: data.name,
    slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    logo: data.logo || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=200",
    status: data.status || "ACTIVE",
  };
  const updated = [newBrand, ...current];
  saveBrands(updated);
  return newBrand;
}

export function deleteBrandRecord(id: string) {
  const current = getBrands();
  const updated = current.filter((b) => b.id !== id);
  saveBrands(updated);
  return updated;
}
