export interface VendorProduct {
  id: string;
  sku: string;
  title: string;
  priceInr: number;
  stockQty: number;
  status: "APPROVED" | "PENDING_REVIEW";
}

export interface VendorFulfillmentOrder {
  orderId: string;
  customerName: string;
  itemsCount: number;
  totalVendorPayoutInr: number;
  fulfillmentStatus: "READY_TO_SHIP" | "DISPATCHED" | "DELIVERED";
  orderedAt: string;
}

export interface VendorPortalSummaryReport {
  vendorId: string;
  vendorName: string;
  totalProductsCount: number;
  totalActiveOrdersCount: number;
  pendingPayoutInr: number;
  commissionRatePercent: number;
  products: VendorProduct[];
  fulfillmentQueue: VendorFulfillmentOrder[];
  auditedAt: string;
}

/**
 * Returns marketplace catalog, fulfillment orders, and payout metrics for assigned vendor accounts.
 */
export async function getVendorPortalMetrics(): Promise<VendorPortalSummaryReport> {
  const products: VendorProduct[] = [
    {
      id: "prod-v101",
      sku: "RSH-SILK-SAREE-GOLD",
      title: "Kanjeevaram Gold Zari Silk Saree",
      priceInr: 24999,
      stockQty: 18,
      status: "APPROVED",
    },
    {
      id: "prod-v102",
      sku: "RSH-DUPATTA-ROYAL",
      title: "Handwoven Banarasi Dupatta",
      priceInr: 8499,
      stockQty: 35,
      status: "APPROVED",
    },
  ];

  const fulfillmentQueue: VendorFulfillmentOrder[] = [
    {
      orderId: "ORD-V8821",
      customerName: "Priya Sharma",
      itemsCount: 1,
      totalVendorPayoutInr: 22499,
      fulfillmentStatus: "READY_TO_SHIP",
      orderedAt: "2026-08-09T14:30:00.000Z",
    },
    {
      orderId: "ORD-V8822",
      customerName: "Ananya Patel",
      itemsCount: 2,
      totalVendorPayoutInr: 30998,
      fulfillmentStatus: "DISPATCHED",
      orderedAt: "2026-08-08T11:15:00.000Z",
    },
  ];

  return {
    vendorId: "vendor-8821",
    vendorName: "Royal Silk House",
    totalProductsCount: products.length,
    totalActiveOrdersCount: fulfillmentQueue.length,
    pendingPayoutInr: 53497,
    commissionRatePercent: 10,
    products,
    fulfillmentQueue,
    auditedAt: new Date().toISOString(),
  };
}
