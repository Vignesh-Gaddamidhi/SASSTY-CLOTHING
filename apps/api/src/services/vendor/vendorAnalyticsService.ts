export interface ProductSalesVelocity {
  sku: string;
  title: string;
  unitsSold30d: number;
  revenueInr30d: number;
  dailyVelocityUnits: number;
  stockRunoutDays: number;
}

export interface VendorPerformanceReport {
  vendorId: string;
  vendorName: string;
  grossRevenue30dInr: number;
  revenueGrowthPercent: number;
  fulfillmentSlaCompliancePercent: number; // e.g. 98.5% shipped within 24h
  avgFulfillmentTimeHours: number;
  returnRatePercent: number; // e.g. 1.2% return rate
  customerRating: number; // e.g. 4.9 / 5.0
  topVelocityProducts: ProductSalesVelocity[];
  auditedAt: string;
}

/**
 * Returns isolated performance cards and sales velocity analytics for the requesting vendor.
 */
export async function getVendorPerformanceReport(
  vendorId: string = "vendor-8821"
): Promise<VendorPerformanceReport> {
  const topVelocityProducts: ProductSalesVelocity[] = [
    {
      sku: "RSH-SILK-SAREE-GOLD",
      title: "Kanjeevaram Gold Zari Silk Saree",
      unitsSold30d: 84,
      revenueInr30d: 2099916,
      dailyVelocityUnits: 2.8,
      stockRunoutDays: 6,
    },
    {
      sku: "RSH-DUPATTA-ROYAL",
      title: "Handwoven Banarasi Dupatta",
      unitsSold30d: 142,
      revenueInr30d: 1206858,
      dailyVelocityUnits: 4.7,
      stockRunoutDays: 7,
    },
  ];

  return {
    vendorId,
    vendorName: "Royal Silk House",
    grossRevenue30dInr: 3306774,
    revenueGrowthPercent: 18.4,
    fulfillmentSlaCompliancePercent: 98.5,
    avgFulfillmentTimeHours: 14.2,
    returnRatePercent: 1.2,
    customerRating: 4.9,
    topVelocityProducts,
    auditedAt: new Date().toISOString(),
  };
}
