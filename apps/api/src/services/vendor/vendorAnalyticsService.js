"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVendorPerformanceReport = getVendorPerformanceReport;
/**
 * Returns isolated performance cards and sales velocity analytics for the requesting vendor.
 */
async function getVendorPerformanceReport(vendorId = "vendor-8821") {
    const topVelocityProducts = [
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
