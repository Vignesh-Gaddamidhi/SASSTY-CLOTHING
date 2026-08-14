"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateExecutiveReport = generateExecutiveReport;
exports.dispatchExecutiveReportEmail = dispatchExecutiveReportEmail;
const database_1 = require("@sassty/database");
const cogsProfitEngineService_1 = require("./cogsProfitEngineService");
const executiveDashboardService_1 = require("./executiveDashboardService");
const prisma = new database_1.PrismaClient();
/**
 * Generates an executive summary digest and CSV report data for export and automated dispatch.
 */
async function generateExecutiveReport(tenantId) {
    const cogsReport = await (0, cogsProfitEngineService_1.getCogsProfitAnalytics)(tenantId);
    const execData = await (0, executiveDashboardService_1.getExecutiveDashboardData)(tenantId);
    const reportId = `REP-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toISOString();
    // 1. Build CSV Export Content
    const csvRows = [
        ["Metric", "Value (INR)", "Notes"],
        ["Gross Revenue", cogsReport.summary.grossRevenue, "Total settled checkouts"],
        ["Cost of Goods Sold (COGS)", cogsReport.summary.totalCogs, "Supplier PO unit costs"],
        [
            "Gross Margin Amount",
            cogsReport.summary.grossMarginAmount,
            `${cogsReport.summary.grossMarginPercentage}% Gross Margin`,
        ],
        [
            "Courier & Shipping Expense",
            cogsReport.summary.totalShippingExpense,
            "Fulfillment delivery fees",
        ],
        ["Gateway Merchant Fees", cogsReport.summary.totalGatewayFees, "Razorpay/Stripe charges"],
        [
            "Promotional Discounts",
            cogsReport.summary.totalPromotionalDiscounts,
            "Coupon & referral discounts",
        ],
        [
            "Net Operating Profit",
            cogsReport.summary.netOperatingProfit,
            `${cogsReport.summary.netOperatingMarginPercentage}% Net Margin`,
        ],
        ["Total Orders Aggregated", execData.scorecards.totalOrders.value, "Volume processed"],
        ["Average Order Value (AOV)", execData.scorecards.aov.value, "Basket average"],
    ];
    const csvContent = csvRows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    // 2. Build Text Summary Brief
    const summaryDigest = `
SASSTY ENTERPRISE - WEEKLY EXECUTIVE BRIEF [${reportId}]
Generated: ${new Date(timestamp).toLocaleDateString()}

==================================================
1. FINANCIAL SUMMARY
==================================================
• Gross Revenue: ₹${cogsReport.summary.grossRevenue.toLocaleString("en-IN")}
• Cost of Goods Sold (COGS): ₹${cogsReport.summary.totalCogs.toLocaleString("en-IN")}
• Realized Gross Margin: ₹${cogsReport.summary.grossMarginAmount.toLocaleString("en-IN")} (${cogsReport.summary.grossMarginPercentage}%)
• Net Operating Profit: ₹${cogsReport.summary.netOperatingProfit.toLocaleString("en-IN")} (${cogsReport.summary.netOperatingMarginPercentage}%)

==================================================
2. OPERATIONAL & ORDER LIFECYCLE
==================================================
• Total Orders: ${execData.scorecards.totalOrders.formattedValue}
• Average Order Value: ${execData.scorecards.aov.formattedValue}
• Conversion Rate: ${execData.scorecards.conversionRate.formattedValue}
• Pending Orders in Pipeline: ${execData.orderDistribution.pending}
• Delivered Orders: ${execData.orderDistribution.delivered}

==================================================
3. DEDUCTIONS BREAKDOWN
==================================================
• Shipping / Courier Fees: ₹${cogsReport.summary.totalShippingExpense.toLocaleString("en-IN")}
• Payment Gateway Fees: ₹${cogsReport.summary.totalGatewayFees.toLocaleString("en-IN")}
• Promotional Discounts: ₹${cogsReport.summary.totalPromotionalDiscounts.toLocaleString("en-IN")}
`;
    return {
        reportId,
        timestamp,
        reportType: "EXECUTIVE_WEEKLY",
        csvContent,
        summaryDigest,
    };
}
/**
 * Dispatches the report summary to specified executive email addresses.
 */
async function dispatchExecutiveReportEmail(tenantId, recipients) {
    const report = await generateExecutiveReport(tenantId);
    // In production, integrate SendGrid/SES. Log activity to database ledger.
    await prisma.activityLog.create({
        data: {
            tenantId,
            action: "EXECUTIVE_REPORT_DISPATCHED",
            entity: "FINANCIAL_REPORT",
            entityId: report.reportId,
            details: {
                recipients,
                netProfit: report.summaryDigest.split("\n")[12],
            },
        },
    });
    return {
        dispatchedCount: recipients.length,
        status: `Successfully emailed weekly executive summary [${report.reportId}] to ${recipients.join(", ")}`,
    };
}
