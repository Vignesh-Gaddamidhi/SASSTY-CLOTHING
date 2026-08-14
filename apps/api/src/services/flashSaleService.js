"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFlashSale = createFlashSale;
exports.getActiveFlashSales = getActiveFlashSales;
exports.claimFlashSaleItem = claimFlashSaleItem;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Creates a new flash sale with product allocations.
 */
async function createFlashSale(input) {
    const { tenantId, title, bannerUrl, startsAt, endsAt, items } = input;
    return await prisma.$transaction(async (tx) => {
        const flashSale = await tx.flashSale.create({
            data: {
                tenantId,
                title,
                bannerUrl,
                startsAt,
                endsAt,
                isActive: true,
            },
        });
        const flashSaleItems = await Promise.all(items.map((item) => tx.flashSaleItem.create({
            data: {
                flashSaleId: flashSale.id,
                productId: item.productId,
                salePrice: item.salePrice,
                stockLimit: item.stockLimit,
                claimedCount: 0,
            },
        })));
        return {
            flashSale,
            items: flashSaleItems,
        };
    });
}
/**
 * Returns currently active or upcoming flash sales for the storefront/admin.
 */
async function getActiveFlashSales(tenantId) {
    const now = new Date();
    return await prisma.flashSale.findMany({
        where: {
            tenantId,
            isActive: true,
            endsAt: { gte: now },
        },
        include: {
            items: {
                include: {
                    product: {
                        select: {
                            id: true,
                            title: true,
                            slug: true,
                            basePrice: true,
                            media: {
                                take: 1,
                                select: { url: true, altText: true },
                            },
                        },
                    },
                },
            },
        },
        orderBy: { startsAt: "asc" },
    });
}
/**
 * Claims stock for a flash sale item upon checkout initiation.
 */
async function claimFlashSaleItem(flashSaleItemId, quantity = 1) {
    return await prisma.$transaction(async (tx) => {
        const item = await tx.flashSaleItem.findUnique({
            where: { id: flashSaleItemId },
            include: { flashSale: true },
        });
        if (!item) {
            throw new Error("Flash sale item not found.");
        }
        const now = new Date();
        if (now < item.flashSale.startsAt || now > item.flashSale.endsAt || !item.flashSale.isActive) {
            throw new Error("This flash sale is not currently active.");
        }
        if (item.claimedCount + quantity > item.stockLimit) {
            throw new Error("Flash sale stock limit reached for this item.");
        }
        const updated = await tx.flashSaleItem.update({
            where: { id: flashSaleItemId },
            data: {
                claimedCount: { increment: quantity },
            },
        });
        return updated;
    });
}
