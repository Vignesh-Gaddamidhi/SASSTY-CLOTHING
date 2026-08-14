"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPageLayoutBySlug = getPageLayoutBySlug;
exports.savePageLayout = savePageLayout;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Fetches page layout with all ordered section blocks.
 */
async function getPageLayoutBySlug(tenantId, slug) {
    try {
        if (prisma.page) {
            const page = await prisma.page.findUnique({
                where: { tenantId_slug: { tenantId, slug } },
                include: {
                    blocks: { orderBy: { position: "asc" } },
                },
            });
            if (page)
                return page;
        }
    }
    catch (err) {
        console.warn("[CMS Page Builder]: Database query fallback.");
    }
    // Fallback default homepage layout structure
    return {
        id: "default-home-page",
        tenantId,
        title: "Homepage Storefront",
        slug: "home",
        type: database_1.PageType.HOMEPAGE_DYNAMIC,
        seoTitle: "SASSTY CLOTHING | Streetwear & Luxury Apparel",
        seoDescription: "High-fashion multi-tenant luxury apparel curated across global designer houses.",
        isPublished: true,
        blocks: [
            {
                id: "b-1",
                type: database_1.BlockType.HERO_BANNER,
                position: 0,
                headline: "OWN THE STREET",
                subheadline: "SPRING / SUMMER 2026 ATELIER COLLECTION",
                content: {
                    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
                    ctaText: "EXPLORE DROPS",
                    ctaUrl: "/collections/new-arrivals",
                    buttonColor: "#4f46e5",
                },
            },
            {
                id: "b-2",
                type: database_1.BlockType.PRODUCT_CAROUSEL,
                position: 1,
                headline: "FEATURED LUXURY DROPS",
                subheadline: "Handpicked 320 GSM heavyweight drop-shoulder essentials",
                content: {
                    limit: 4,
                    categoryFilter: "Oversized Tees",
                },
            },
            {
                id: "b-3",
                type: database_1.BlockType.PROMO_GRID,
                position: 2,
                headline: "CURATED CAPSULE CATEGORIES",
                subheadline: "Discover seasonal apparel essentials",
                content: {
                    gridColumns: 3,
                },
            },
        ],
    };
}
/**
 * Saves or updates page layout along with reordered section blocks.
 */
async function savePageLayout(input) {
    try {
        if (prisma.page) {
            const page = await prisma.page.upsert({
                where: { tenantId_slug: { tenantId: input.tenantId, slug: input.slug } },
                update: {
                    title: input.title,
                    type: input.type,
                    seoTitle: input.seoTitle,
                    seoDescription: input.seoDescription,
                    isPublished: input.isPublished,
                    publishedAt: input.isPublished ? new Date() : null,
                    updatedAt: new Date(),
                },
                create: {
                    tenantId: input.tenantId,
                    title: input.title,
                    slug: input.slug,
                    type: input.type,
                    seoTitle: input.seoTitle,
                    seoDescription: input.seoDescription,
                    isPublished: input.isPublished,
                    publishedAt: input.isPublished ? new Date() : null,
                },
            });
            // Delete existing blocks and recreate ordered set
            await prisma.sectionBlock.deleteMany({
                where: { pageId: page.id },
            });
            if (input.blocks && input.blocks.length > 0) {
                await prisma.sectionBlock.createMany({
                    data: input.blocks.map((b, index) => ({
                        pageId: page.id,
                        type: b.type,
                        position: index,
                        headline: b.headline || null,
                        subheadline: b.subheadline || null,
                        content: b.content || {},
                    })),
                });
            }
            return await getPageLayoutBySlug(input.tenantId, input.slug);
        }
    }
    catch (err) {
        console.error("[CMS Page Builder Error]:", err);
    }
    return input;
}
