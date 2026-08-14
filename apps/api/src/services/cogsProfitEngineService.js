"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCogsProfitAnalytics = getCogsProfitAnalytics;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function getCogsProfitAnalytics(tenantId) {
    // 1. Fetch Orders with Items and Shipping Details
    const orders = await prisma.order.findMany({
        where: { tenantId, paymentStatus: "PAID" },
        include: {
            items: {
                include: {
                    variant: {
                        include: {
                            product: {
                                include: { category: true },
                            },
                        },
                    },
                },
            },
        },
    });
    // 2. Fetch Supplier PO Items for unit cost matching
    const poItems = await prisma.purchaseOrderItem.findMany({
        select: { variantSku: true, unitCost: true },
    });
    const poCostMap = new Map();
    for (const po of poItems) {
        poCostMap.set(po.variantSku, Number(po.unitCost));
    }
    let grossRevenue = 0;
    let totalCogs = 0;
    let totalShippingExpense = 0;
    let totalPromotionalDiscounts = 0;
    const categoryMap = {};
    for (const o of orders) {
        const orderRev = Number(o.grandTotal);
        const orderShip = Number(o.shippingFee);
        const orderDisc = Number(o.discountTotal);
        grossRevenue += orderRev;
        totalShippingExpense += orderShip > 0 ? orderShip : 45.0; // Default est courier cost per order
        totalPromotionalDiscounts += orderDisc;
        for (const item of o.items) {
            const qty = item.quantity;
            const lineRev = Number(item.lineTotal);
            // Look up Supplier PO Unit Cost, fallback to 38% of unit price if PO missing
            const poUnitCost = poCostMap.get(item.sku) || Number(item.unitPrice) * 0.38;
            const itemCogs = poUnitCost * qty;
            totalCogs += itemCogs;
            const catName = item.variant?.product?.category?.name || "Apparel & Accessories";
            if (!categoryMap[catName]) {
                categoryMap[catName] = { rev: 0, cogs: 0 };
            }
            categoryMap[catName].rev += lineRev;
            categoryMap[catName].cogs += itemCogs;
        }
    }
    // Gateway fees (~2% + GST standard Razorpay/Stripe rate)
    const totalGatewayFees = Number((grossRevenue * 0.0236).toFixed(2));
    const grossMarginAmount = grossRevenue - totalCogs;
    const grossMarginPercentage = grossRevenue > 0 ? Number(((grossMarginAmount / grossRevenue) * 100).toFixed(1)) : 0;
    const netOperatingProfit = grossMarginAmount - (totalShippingExpense + totalGatewayFees + totalPromotionalDiscounts);
    const netOperatingMarginPercentage = grossRevenue > 0 ? Number(((netOperatingProfit / grossRevenue) * 100).toFixed(1)) : 0;
    const categoryProfitability = Object.entries(categoryMap)
        .map(([categoryName, stats]) => {
        const margin = stats.rev - stats.cogs;
        const pct = stats.rev > 0 ? Number(((margin / stats.rev) * 100).toFixed(1)) : 0;
        return {
            categoryName,
            grossRevenue: stats.rev,
            cogsAmount: stats.cogs,
            grossMarginAmount: margin,
            grossMarginPercentage: pct,
        };
    })
        .sort((a, b) => b.grossMarginAmount - a.grossMarginAmount);
    return {
        summary: {
            grossRevenue,
            totalCogs,
            grossMarginAmount,
            grossMarginPercentage,
            totalShippingExpense,
            totalGatewayFees,
            totalPromotionalDiscounts,
            netOperatingProfit,
            netOperatingMarginPercentage,
        },
        categoryProfitability,
    };
}
