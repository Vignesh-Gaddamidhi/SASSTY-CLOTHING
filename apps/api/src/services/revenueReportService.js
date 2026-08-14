"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRevenueAndTaxReport = generateRevenueAndTaxReport;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function generateRevenueAndTaxReport(tenantId, period) {
    const transactions = await prisma.transaction.findMany({
        where: { tenantId, status: database_1.TransactionStatus.SUCCESS },
        include: { order: true },
    });
    let grossRevenue = 0;
    let totalDiscounts = 0;
    let totalTaxes = 0;
    for (const tx of transactions) {
        grossRevenue += Number(tx.amount);
        if (tx.order) {
            const ord = tx.order;
            totalDiscounts += Number(ord.discountTotal || 0);
            totalTaxes += Number(ord.taxAmount || 0);
        }
    }
    const netRevenue = grossRevenue - totalDiscounts;
    return {
        period,
        grossRevenue,
        totalDiscounts,
        netRevenue,
        totalTaxes,
        transactionCount: transactions.length,
    };
}
