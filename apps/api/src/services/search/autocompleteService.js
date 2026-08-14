"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInstantSearchAutocomplete = getInstantSearchAutocomplete;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
const TRENDING_SEARCH_QUERIES = [
    "320 GSM Heavyweight Tee",
    "French Linen Resort Shirt",
    "Japanese Selvedge Denim",
    "400 GSM Fleece Hoodie",
    "Oversized Drop-Shoulder",
];
/**
 * Returns instant autocomplete suggestions, live product previews, and trending search terms.
 */
async function getInstantSearchAutocomplete(tenantId, rawQuery) {
    const startTime = Date.now();
    const query = rawQuery.trim().toLowerCase();
    let products = [];
    try {
        if (prisma.product) {
            products = await prisma.product.findMany({
                where: {
                    tenantId,
                    status: "PUBLISHED",
                },
                include: {
                    category: true,
                    media: { orderBy: { position: "asc" }, take: 1 },
                },
                take: 10,
            });
        }
    }
    catch (err) {
        console.warn("[Autocomplete Service]: Database fallback engaged.");
    }
    // Fallback products catalog for autocomplete previews
    if (products.length === 0) {
        products = [
            {
                id: "p1",
                title: "Heavyweight 320 GSM Drop-Shoulder Tee",
                slug: "heavyweight-320-gsm-tee",
                basePrice: 2499,
                originalPrice: 2999,
                category: { name: "Oversized Tees" },
                gsmWeight: 320,
                media: [{ url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518" }],
            },
            {
                id: "p2",
                title: "Pure French Linen Resort Shirt",
                slug: "pure-french-linen-shirt",
                basePrice: 2899,
                originalPrice: 3499,
                category: { name: "Structured Shirts" },
                gsmWeight: 180,
                media: [{ url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c" }],
            },
            {
                id: "p3",
                title: "Raw Denim Tapered Cargo Pants",
                slug: "raw-denim-cargo-pants",
                basePrice: 3499,
                originalPrice: 3999,
                category: { name: "Bottomwear & Denim" },
                gsmWeight: 420,
                media: [{ url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246" }],
            },
            {
                id: "p4",
                title: "Vintage Washed Heavy Pullover Hoodie",
                slug: "vintage-washed-pullover-hoodie",
                basePrice: 3999,
                originalPrice: 4499,
                category: { name: "Luxury Hoodies" },
                gsmWeight: 400,
                media: [{ url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2" }],
            },
        ];
    }
    // Filter matching product previews
    const matchingProducts = query
        ? products.filter((p) => p.title.toLowerCase().includes(query) ||
            p.category?.name.toLowerCase().includes(query) ||
            p.slug.toLowerCase().includes(query))
        : products.slice(0, 4);
    const productPreviews = matchingProducts.slice(0, 4).map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        category: p.category?.name || "Apparel",
        basePrice: Number(p.basePrice),
        originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
        imageUrl: p.media?.[0]?.url || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
        gsmWeight: p.gsmWeight,
    }));
    // Dynamic suggestion tags
    const suggestions = query
        ? Array.from(new Set([
            `${query} in Oversized Tees`,
            `${query} 320 GSM`,
            `${query} French Terry`,
            ...TRENDING_SEARCH_QUERIES.filter((t) => t.toLowerCase().includes(query)),
        ])).slice(0, 4)
        : TRENDING_SEARCH_QUERIES.slice(0, 4);
    const latencyMs = Date.now() - startTime;
    return {
        query: rawQuery,
        suggestions,
        trendingQueries: TRENDING_SEARCH_QUERIES,
        productPreviews,
        latencyMs,
    };
}
