import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "popups.json");

const DEFAULT_POPUPS = [
  {
    id: "pop-001",
    title: "FIRST ORDER VIP PRIVILEGE",
    headline: "GET 15% OFF YOUR FIRST DROP",
    type: "EXIT_INTENT",
    couponCode: "WELCOME15",
    discountPercent: 15,
    triggerDelay: 3,
    status: "ACTIVE",
    impressions: 1240,
    conversions: 182,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&q=80",
  },
  {
    id: "pop-002",
    title: "AUTUMN DROP ANNOUNCEMENT",
    headline: "320 GSM HEAVYWEIGHT TEES NOW LIVE",
    type: "TIMED_BANNER",
    couponCode: "AUTUMN2026",
    discountPercent: 10,
    triggerDelay: 5,
    status: "ACTIVE",
    impressions: 3420,
    conversions: 412,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",
  },
];

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(DEFAULT_POPUPS, null, 2), "utf-8");
  }
}

export function loadPopups(): any[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading popups file:", err);
    return DEFAULT_POPUPS;
  }
}

export function savePopups(popups: any[]) {
  ensureDataFile();
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(popups, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing popups file:", err);
  }
}

export function createPopup(data: any) {
  const current = loadPopups();
  const newPopup = {
    id: `pop-${Date.now()}`,
    title: data.title || "NEW PROMOTIONAL POPUP",
    headline: data.headline || "EXCLUSIVE MENSWEAR OFFER",
    type: data.type || "EXIT_INTENT",
    couponCode: data.couponCode || "SASSTY10",
    discountPercent: Number(data.discountPercent) || 10,
    triggerDelay: Number(data.triggerDelay) || 3,
    status: data.status || "ACTIVE",
    impressions: 0,
    conversions: 0,
    image: data.image || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&q=80",
  };
  const updated = [newPopup, ...current];
  savePopups(updated);
  return newPopup;
}

export function togglePopupStatus(id: string) {
  const current = loadPopups();
  const updated = current.map((p) =>
    p.id === id ? { ...p, status: p.status === "ACTIVE" ? "PAUSED" : "ACTIVE" } : p
  );
  savePopups(updated);
  return updated;
}
