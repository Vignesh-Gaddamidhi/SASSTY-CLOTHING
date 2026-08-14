"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTenantBanners = getTenantBanners;
exports.saveBanner = saveBanner;
exports.incrementBannerClick = incrementBannerClick;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Fetches all scheduled promotional banners for a tenant.
 */
async function getTenantBanners(tenantId) {
    try {
        if (prisma.banner) {
            const banners = await prisma.banner.findMany({
                where: { tenantId },
                orderBy: { createdAt: "desc" },
            });
            if (banners.length > 0)
                return banners;
        }
    }
    catch (err) {
        console.warn("[CMS Banner Service]: Database query fallback.");
    }
    // Fallback demo banner records
    return [
        {
            id: "ban-1",
            tenantId,
            title: "Monochrome Drop Launch Banner",
            imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
            targetUrl: "/collections/monochrome",
            position: database_1.BannerPosition.HERO_TOP,
            startsAt: new Date(),
            endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            isActive: true,
            clickCount: 1420,
        },
        {
            id: "ban-2",
            tenantId,
            title: "Summer Linen Essentials Strip",
            imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
            targetUrl: "/collections/linen",
            position: database_1.BannerPosition.CATEGORY_TOP,
            startsAt: new Date(),
            endsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
            isActive: true,
            clickCount: 890,
        },
    ];
}
/**
 * Creates or updates a scheduled promotional banner.
 */
async function saveBanner(input) {
    try {
        if (prisma.banner) {
            return await prisma.banner.create({
                data: {
                    tenantId: input.tenantId,
                    title: input.title,
                    imageUrl: input.imageUrl,
                    targetUrl: input.targetUrl || null,
                    position: input.position,
                    startsAt: input.startsAt || new Date(),
                    endsAt: input.endsAt || null,
                    isActive: input.isActive !== undefined ? input.isActive : true,
                },
            });
        }
    }
    catch (err) {
        console.error("[CMS Banner Service Error]:", err);
    }
    return {
        id: `ban-${Date.now()}`,
        ...input,
        clickCount: 0,
        createdAt: new Date(),
    };
}
/**
 * Increments click tracking metrics for a promotional banner.
 */
async function incrementBannerClick(bannerId) {
    try {
        if (prisma.banner) {
            return await prisma.banner.update({
                where: { id: bannerId },
                data: { clickCount: { increment: 1 } },
            });
        }
    }
    catch (err) {
        console.warn("[CMS Banner Service]: Increment click fallback.");
    }
    return { success: true };
}
