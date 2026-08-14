import { loadCustomerProfiles, CustomerProfile } from "./customerCrmService";

export interface DirectoryQueryOptions {
  search?: string;
  minSpend?: number;
  maxSpend?: number;
  minOrders?: number;
  maxOrders?: number;
  accountAgeDays?: number; // Filter by account age
  sortBy?: "totalSpent" | "orderCount" | "walletBalance" | "joinedAt";
  sortOrder?: "asc" | "desc";
}

export function queryCustomerDirectory(options: DirectoryQueryOptions) {
  let profiles = loadCustomerProfiles();
  const now = new Date().getTime();

  const {
    search,
    minSpend,
    maxSpend,
    minOrders,
    maxOrders,
    accountAgeDays,
    sortBy = "totalSpent",
    sortOrder = "desc",
  } = options;

  // 1. Text Search Filter (Name, Email, Phone, City)
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    profiles = profiles.filter(
      (p) =>
        p.fullName.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        (p.savedAddresses?.[0]?.city || "").toLowerCase().includes(q)
    );
  }

  // 2. Spend Threshold Filter (LTV)
  if (typeof minSpend === "number" && !isNaN(minSpend)) {
    profiles = profiles.filter((p) => (p.totalSpent || 0) >= minSpend);
  }
  if (typeof maxSpend === "number" && !isNaN(maxSpend)) {
    profiles = profiles.filter((p) => (p.totalSpent || 0) <= maxSpend);
  }

  // 3. Order Count Filter
  if (typeof minOrders === "number" && !isNaN(minOrders)) {
    profiles = profiles.filter((p) => (p.orderCount || 0) >= minOrders);
  }
  if (typeof maxOrders === "number" && !isNaN(maxOrders)) {
    profiles = profiles.filter((p) => (p.orderCount || 0) <= maxOrders);
  }

  // 4. Account Age Filter (Days since joinedAt)
  if (typeof accountAgeDays === "number" && !isNaN(accountAgeDays)) {
    const maxAgeMs = accountAgeDays * 24 * 60 * 60 * 1000;
    profiles = profiles.filter((p) => {
      const joinedMs = new Date(p.joinedAt || p.lastOrderAt || now).getTime();
      return now - joinedMs <= maxAgeMs;
    });
  }

  // 5. Dynamic Sorting
  profiles.sort((a, b) => {
    let valA: any = a[sortBy] ?? 0;
    let valB: any = b[sortBy] ?? 0;

    if (sortBy === "joinedAt") {
      valA = new Date(valA).getTime();
      valB = new Date(valB).getTime();
    }

    if (sortOrder === "asc") {
      return valA > valB ? 1 : -1;
    }
    return valA < valB ? 1 : -1;
  });

  return {
    totalCount: profiles.length,
    profiles,
  };
}
