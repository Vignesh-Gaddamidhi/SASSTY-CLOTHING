import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const COLLECTIONS_FILE = path.join(DATA_DIR, "collections.json");

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(COLLECTIONS_FILE)) {
    const defaultCollections = [
      {
        id: "col-101",
        title: "Summer Drops '26",
        slug: "summer-drops",
        description:
          "Breathable 320 GSM drop-shoulder tees and linen resort shirts designed for warm-weather street luxury.",
        heroBanner: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80",
        featuredCount: 12,
        isFeatured: true,
        rules: "Category equals 'Drop Shoulder Tees' or 'Shirts'",
        createdAt: "2026-08-01T10:00:00.000Z",
      },
      {
        id: "col-102",
        title: "Streetwear Essentials",
        slug: "streetwear-essentials",
        description:
          "Tactical multi-pocket cargo trousers, 450 GSM fleece hoodies, and raw selvedge denim silhouettes.",
        heroBanner: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80",
        featuredCount: 8,
        isFeatured: true,
        rules: "Tag contains 'Streetwear' or 'Heavyweight'",
        createdAt: "2026-08-05T12:30:00.000Z",
      },
    ];
    fs.writeFileSync(COLLECTIONS_FILE, JSON.stringify(defaultCollections, null, 2), "utf-8");
  }
}

export function getCollections(): any[] {
  ensureFile();
  try {
    const raw = fs.readFileSync(COLLECTIONS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCollections(collections: any[]) {
  ensureFile();
  fs.writeFileSync(COLLECTIONS_FILE, JSON.stringify(collections, null, 2), "utf-8");
}

export function createCollectionRecord(data: any) {
  const current = getCollections();
  const rawTitle = String(data.title || "New Collection").trim();
  const slug =
    data.slug ||
    rawTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const newCollection = {
    id: data.id || `col-${Date.now()}`,
    title: rawTitle,
    slug: slug || `collection-${Date.now()}`,
    description: data.description || "Curated SASSTY Menswear Capsule Collection.",
    heroBanner:
      data.heroBanner || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80",
    featuredCount: Number(data.featuredCount) || 0,
    isFeatured: data.isFeatured !== undefined ? Boolean(data.isFeatured) : true,
    rules: data.rules || "Manual Product Curation",
    createdAt: new Date().toISOString(),
  };

  const updated = [newCollection, ...current.filter((c) => c.id !== newCollection.id)];
  saveCollections(updated);
  return newCollection;
}

export function deleteCollectionRecord(id: string) {
  const current = getCollections();
  const updated = current.filter((c) => c.id !== id && c.slug !== id);
  saveCollections(updated);
  return updated;
}
