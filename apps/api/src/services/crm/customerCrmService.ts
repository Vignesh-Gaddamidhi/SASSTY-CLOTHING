import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CUSTOMERS_FILE = path.join(DATA_DIR, "customers.json");

export type CustomerTier = "SILVER" | "GOLD" | "PLATINUM" | "VIP_BLACK";
export type SegmentType = "HIGH_LTV_VIP" | "REPEAT_BUYERS" | "NEW_ACQUISITIONS" | "AT_RISK_DORMANT";

export interface SavedAddress {
  id: string;
  isDefault: boolean;
  label: string; // e.g. Home, Office, Studio
  fullName: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface WalletLedgerEntry {
  id: string;
  type: "CREDIT" | "DEBIT";
  amount: number;
  reason: string; // e.g. "RMA Refund Credit", "Appease Promo", "Order Payment"
  timestamp: string;
}

export interface RewardPointsEntry {
  id: string;
  points: number;
  action: "EARNED" | "REDEEMED" | "EXPIRED";
  description: string;
  timestamp: string;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  tier: CustomerTier;
  segment: SegmentType;
  totalSpent: number;
  orderCount: number;
  averageOrderValue: number;
  walletBalance: number;
  walletLedger: WalletLedgerEntry[];
  rewardPoints: number;
  pointsLedger: RewardPointsEntry[];
  savedAddresses: SavedAddress[];
  lastOrderAt: string;
  joinedAt: string;
}

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CUSTOMERS_FILE)) {
    const defaultProfiles: CustomerProfile[] = [
      {
        id: "cust-101",
        fullName: "Vignesh Gaddamidhi",
        email: "vignesh@example.com",
        phone: "+91 96189 55691",
        tier: "VIP_BLACK",
        segment: "HIGH_LTV_VIP",
        totalSpent: 78450,
        orderCount: 14,
        averageOrderValue: 5603,
        walletBalance: 2500,
        walletLedger: [
          {
            id: "wlt-1",
            type: "CREDIT",
            amount: 2500,
            reason: "RMA #8001 Refund Credit",
            timestamp: "2026-08-14T10:00:00.000Z",
          },
        ],
        rewardPoints: 1250,
        pointsLedger: [
          {
            id: "pts-1",
            points: 250,
            action: "EARNED",
            description: "Purchase Order #SST-ORD-100201",
            timestamp: "2026-08-14T10:05:00.000Z",
          },
        ],
        savedAddresses: [
          {
            id: "addr-1",
            isDefault: true,
            label: "Primary Residence",
            fullName: "Vignesh Gaddamidhi",
            phone: "+91 96189 55691",
            addressLine: "Flat 402, Jubilee Hills, Road No. 36",
            city: "Hyderabad",
            state: "Telangana",
            postalCode: "500033",
          },
        ],
        lastOrderAt: "2026-08-14T10:00:00.000Z",
        joinedAt: "2025-11-01T12:00:00.000Z",
      },
      {
        id: "cust-102",
        fullName: "Ananya Sharma",
        email: "ananya.s@example.com",
        phone: "+91 98765 43210",
        tier: "GOLD",
        segment: "REPEAT_BUYERS",
        totalSpent: 24990,
        orderCount: 5,
        averageOrderValue: 4998,
        walletBalance: 500,
        walletLedger: [
          {
            id: "wlt-2",
            type: "CREDIT",
            amount: 500,
            reason: "VIP Welcome Gift Credit",
            timestamp: "2026-07-20T14:00:00.000Z",
          },
        ],
        rewardPoints: 450,
        pointsLedger: [
          {
            id: "pts-2",
            points: 100,
            action: "EARNED",
            description: "Order #SST-ORD-009231",
            timestamp: "2026-07-20T14:10:00.000Z",
          },
        ],
        savedAddresses: [
          {
            id: "addr-2",
            isDefault: true,
            label: "Penthouse Suite",
            fullName: "Ananya Sharma",
            phone: "+91 98765 43210",
            addressLine: "Plot 88, Indiranagar, 100 Feet Road",
            city: "Bengaluru",
            state: "Karnataka",
            postalCode: "560038",
          },
        ],
        lastOrderAt: "2026-07-20T14:00:00.000Z",
        joinedAt: "2026-02-15T09:30:00.000Z",
      },
    ];
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(defaultProfiles, null, 2), "utf-8");
  }
}

export function loadCustomerProfiles(): CustomerProfile[] {
  ensureFile();
  try {
    const raw = fs.readFileSync(CUSTOMERS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCustomerProfiles(profiles: CustomerProfile[]) {
  ensureFile();
  fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(profiles, null, 2), "utf-8");
}

// Compute RFM Segment & Tier Based on Spend Metrics
export function calculateTierAndSegment(
  totalSpent: number,
  orderCount: number
): { tier: CustomerTier; segment: SegmentType } {
  let tier: CustomerTier = "SILVER";
  if (totalSpent >= 50000) tier = "VIP_BLACK";
  else if (totalSpent >= 25000) tier = "PLATINUM";
  else if (totalSpent >= 10000) tier = "GOLD";

  let segment: SegmentType = "NEW_ACQUISITIONS";
  if (totalSpent >= 50000) segment = "HIGH_LTV_VIP";
  else if (orderCount >= 3) segment = "REPEAT_BUYERS";
  else if (orderCount === 0) segment = "AT_RISK_DORMANT";

  return { tier, segment };
}

export function createOrUpdateCustomerProfile(data: Partial<CustomerProfile>): CustomerProfile {
  const profiles = loadCustomerProfiles();
  const email = (data.email || "").toLowerCase().trim();

  let existing = profiles.find((p) => p.email.toLowerCase() === email || p.id === data.id);

  if (existing) {
    existing.fullName = data.fullName || existing.fullName;
    existing.phone = data.phone || existing.phone;
    existing.totalSpent = (existing.totalSpent || 0) + (data.totalSpent || 0);
    existing.orderCount = (existing.orderCount || 0) + (data.orderCount || 0);
    existing.averageOrderValue =
      existing.orderCount > 0
        ? Math.round(existing.totalSpent / existing.orderCount)
        : existing.totalSpent;

    const { tier, segment } = calculateTierAndSegment(existing.totalSpent, existing.orderCount);
    existing.tier = tier;
    existing.segment = segment;
    existing.lastOrderAt = data.lastOrderAt || existing.lastOrderAt || new Date().toISOString();

    saveCustomerProfiles(profiles);
    return existing;
  }

  const { tier, segment } = calculateTierAndSegment(data.totalSpent || 0, data.orderCount || 1);
  const newProfile: CustomerProfile = {
    id: data.id || `cust-${Date.now()}`,
    fullName: data.fullName || "New SASSTY Client",
    email,
    phone: data.phone || "+91 99999 99999",
    tier,
    segment,
    totalSpent: data.totalSpent || 0,
    orderCount: data.orderCount || 1,
    averageOrderValue: data.totalSpent || 0,
    walletBalance: data.walletBalance || 0,
    walletLedger: [],
    rewardPoints: data.rewardPoints || 100,
    pointsLedger: [],
    savedAddresses: data.savedAddresses || [],
    lastOrderAt: new Date().toISOString(),
    joinedAt: new Date().toISOString(),
  };

  profiles.unshift(newProfile);
  saveCustomerProfiles(profiles);
  return newProfile;
}
