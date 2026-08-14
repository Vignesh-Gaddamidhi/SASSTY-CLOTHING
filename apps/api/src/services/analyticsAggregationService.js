"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeDailyAnalyticsAggregate = computeDailyAnalyticsAggregate;
exports.getDailyAnalyticsHistory = getDailyAnalyticsHistory;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Computes & materializes daily aggregate metrics for a given tenant and date.
 */
async function computeDailyAnalyticsAggregate(input) {
    const tenantId = input.tenantId;
    const targetDate = input.targetDate ? new Date(input.targetDate) : new Date();
    // Set boundary start and end of day
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);
    // 1. Fetch Day Orders
    const orders = await prisma.order.findMany({
        where: {
            tenantId,
            createdAt: { gte: startOfDay, lte: endOfDay },
        },
    });
    const totalOrders = orders.length;
    let grossRevenue = 0;
    let totalDiscounts = 0;
    let totalTax = 0;
    let completedOrders = 0;
    let returnedOrders = 0;
    for (const o of orders) {
        grossRevenue += Number(o.grandTotal);
        totalDiscounts += Number(o.discountTotal);
        totalTax += Number(o.taxAmount);
        if (o.status === "DELIVERED" || o.paymentStatus === "PAID") {
            completedOrders += 1;
        }
        if (o.status === "RETURNED") {
            returnedOrders += 1;
        }
    }
    const netRevenue = grossRevenue - totalDiscounts;
    const averageOrderValue = totalOrders > 0 ? Number((grossRevenue / totalOrders).toFixed(2)) : 0;
    // 2. Fetch New Customer Count
    const newCustomers = await prisma.customerProfile.count({
        where: {
            tenantId,
            createdAt: { gte: startOfDay, lte: endOfDay },
        },
    });
    // 3. Upsert Materialized Aggregate Record
    const aggregated = await prisma.analyticsDailyAggregate.upsert({
        where: {
            tenantId_date: {
                tenantId,
                date: startOfDay,
            },
        },
        update: {
            grossRevenue,
            netRevenue,
            totalDiscounts,
            totalTax,
            totalOrders,
            completedOrders,
            returnedOrders,
            newCustomers,
            averageOrderValue,
        },
        create: {
            tenantId,
            date: startOfDay,
            grossRevenue,
            netRevenue,
            totalDiscounts,
            totalTax,
            totalOrders,
            completedOrders,
            returnedOrders,
            newCustomers,
            averageOrderValue,
        },
    });
    return aggregated;
}
/**
 * Retrieves daily aggregate history for time-series charts.
 */
async function getDailyAnalyticsHistory(tenantId, days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    return await prisma.analyticsDailyAggregate.findMany({
        where: {
            tenantId,
            date: { gte: startDate },
        },
        orderBy: { date: "asc" },
    });
}
