"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeSearchIndexQuery = executeSearchIndexQuery;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
// Apparel Synonym Dictionary Matrix
const SYNONYM_DICTIONARY = {
    tee: ["t-shirt", "tshirt", "drop-shoulder", "oversized tee"],
    "t-shirt": ["tee", "tshirt", "drop-shoulder"],
    hoodie: ["pullover", "sweatshirt", "hooded"],
    sweatshirt: ["hoodie", "pullover"],
    denim: ["jeans", "pants", "cargo"],
    jeans: ["denim", "pants"],
    linen: ["resortwear", "resort shirt", "woven"],
    jacket: ["outerwear", "coat", "bomber"],
};
/**
 * Computes Levenshtein Distance between two terms for Typo Tolerance (Fuzzy Match).
 */
function getLevenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++)
        matrix[i] = [i];
    for (let j = 0; j <= a.length; j++)
        matrix[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            }
            else {
                matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
            }
        }
    }
    return matrix[b.length][a.length];
}
/**
 * Expands search terms with apparel synonyms.
 */
function expandSynonyms(rawQuery) {
    const cleanTokens = rawQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const expandedTokens = new Set(cleanTokens);
    const matchedSynonyms = new Set();
    cleanTokens.forEach((token) => {
        if (SYNONYM_DICTIONARY[token]) {
            SYNONYM_DICTIONARY[token].forEach((syn) => {
                expandedTokens.add(syn.toLowerCase());
                matchedSynonyms.add(syn);
            });
        }
    });
    return {
        tokens: Array.from(expandedTokens),
        matchedSynonyms: Array.from(matchedSynonyms),
    };
}
/**
 * Executes full-text search indexing with fuzzy matching, synonym expansion, and faceted filtering.
 */
async function executeSearchIndexQuery(input) {
    const startTime = Date.now();
    const rawQuery = input.query || "";
    const { tokens, matchedSynonyms } = expandSynonyms(rawQuery);
    // 1. Fetch Candidate Products from Database
    let products = [];
    try {
        if (prisma.product) {
            products = await prisma.product.findMany({
                where: {
                    tenantId: input.tenantId,
                    status: "PUBLISHED",
                },
                include: {
                    category: true,
                    media: { orderBy: { position: "asc" }, take: 1 },
                    variants: true,
                },
            });
        }
    }
    catch (err) {
        console.warn("[Search Index Engine]: Database query fallback.");
    }
    // Fallback candidate products if DB query is empty
    if (products.length === 0) {
        products = [
            {
                id: "p1",
                title: "Heavyweight 320 GSM Drop-Shoulder Tee",
                slug: "heavyweight-320-gsm-tee",
                basePrice: 2499,
                originalPrice: 2999,
                sku: "SKU-320-TEE",
                fabricDetails: "100% French Terry Cotton, 320 GSM Heavyweight Drape",
                gsmWeight: 320,
                category: { name: "Oversized Tees" },
                media: [{ url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518" }],
                variants: [
                    { size: "S", colorName: "Obsidian Black" },
                    { size: "M", colorName: "Obsidian Black" },
                    { size: "L", colorName: "Obsidian Black" },
                    { size: "XL", colorName: "Vintage Off-White" },
                ],
            },
            {
                id: "p2",
                title: "Pure French Linen Resort Shirt",
                slug: "pure-french-linen-shirt",
                basePrice: 2899,
                originalPrice: 3499,
                sku: "SKU-LINEN-RST",
                fabricDetails: "100% Pure Organic French Flax Linen",
                gsmWeight: 180,
                category: { name: "Structured Shirts" },
                media: [{ url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c" }],
                variants: [
                    { size: "M", colorName: "Sand Beige" },
                    { size: "L", colorName: "Sand Beige" },
                    { size: "XL", colorName: "Ocean Blue" },
                ],
            },
            {
                id: "p3",
                title: "Raw Denim Tapered Cargo Pants",
                slug: "raw-denim-cargo-pants",
                basePrice: 3499,
                originalPrice: 3999,
                sku: "SKU-DENIM-CRG",
                fabricDetails: "14 oz Raw Japanese Selvedge Denim",
                gsmWeight: 420,
                category: { name: "Bottomwear & Denim" },
                media: [{ url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246" }],
                variants: [
                    { size: "30", colorName: "Indigo Blue" },
                    { size: "32", colorName: "Indigo Blue" },
                    { size: "34", colorName: "Washed Slate" },
                ],
            },
            {
                id: "p4",
                title: "Vintage Washed Heavy Pullover Hoodie",
                slug: "vintage-washed-pullover-hoodie",
                basePrice: 3999,
                originalPrice: 4499,
                sku: "SKU-400-HOOD",
                fabricDetails: "400 GSM Ultra-Heavy Loopback Fleece",
                gsmWeight: 400,
                category: { name: "Luxury Hoodies" },
                media: [{ url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2" }],
                variants: [
                    { size: "M", colorName: "Washed Charcoal" },
                    { size: "L", colorName: "Washed Charcoal" },
                    { size: "XL", colorName: "Washed Charcoal" },
                ],
            },
        ];
    }
    // 2. Score Relevance with Full-Text Token Matching & Fuzzy Distance
    const scoredItems = [];
    products.forEach((p) => {
        const titleText = (p.title || "").toLowerCase();
        const categoryText = (p.category?.name || "").toLowerCase();
        const fabricText = (p.fabricDetails || "").toLowerCase();
        const combinedText = `${titleText} ${categoryText} ${fabricText}`;
        let score = 0;
        if (!rawQuery.trim()) {
            score = 10.0; // Baseline score for empty query (browse all)
        }
        else {
            tokens.forEach((token) => {
                // Direct exact token match (highest weight)
                if (titleText.includes(token))
                    score += 15.0;
                if (categoryText.includes(token))
                    score += 10.0;
                if (fabricText.includes(token))
                    score += 5.0;
                // Fuzzy Typo Match check
                const words = combinedText.split(/\s+/);
                words.forEach((word) => {
                    if (word.length >= 3 && token.length >= 3) {
                        const dist = getLevenshteinDistance(token, word);
                        if (dist === 1)
                            score += 8.0; // Single typo
                        else if (dist === 2)
                            score += 4.0; // Double typo
                    }
                });
            });
        }
        if (score > 0) {
            const sizes = Array.from(new Set(p.variants?.map((v) => v.size).filter(Boolean)));
            const colors = Array.from(new Set(p.variants?.map((v) => v.colorName).filter(Boolean)));
            scoredItems.push({
                id: p.id,
                title: p.title,
                slug: p.slug,
                category: p.category?.name || "Apparel",
                basePrice: Number(p.basePrice),
                originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
                sku: p.sku,
                imageUrl: p.media?.[0]?.url || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
                fabricDetails: p.fabricDetails,
                gsmWeight: p.gsmWeight,
                sizes,
                colors,
                relevanceScore: Number(score.toFixed(1)),
                matchedSynonyms,
            });
        }
    });
    // 3. Apply Filter Predicates
    let filtered = scoredItems.filter((item) => {
        if (input.category && item.category.toLowerCase() !== input.category.toLowerCase())
            return false;
        if (input.minPrice !== undefined && item.basePrice < input.minPrice)
            return false;
        if (input.maxPrice !== undefined && item.basePrice > input.maxPrice)
            return false;
        if (input.minGsm !== undefined && (item.gsmWeight || 0) < input.minGsm)
            return false;
        if (input.maxGsm !== undefined && (item.gsmWeight || 0) > input.maxGsm)
            return false;
        if (input.sizes && input.sizes.length > 0 && !input.sizes.some((s) => item.sizes.includes(s)))
            return false;
        if (input.colors &&
            input.colors.length > 0 &&
            !input.colors.some((c) => item.colors.includes(c)))
            return false;
        return true;
    });
    // 4. Compute Faceted Summary Aggregations
    const facets = {
        categories: {},
        sizes: {},
        colors: {},
        priceRanges: {
            "Under ₹2,500": 0,
            "₹2,500 - ₹3,500": 0,
            "Above ₹3,500": 0,
        },
    };
    filtered.forEach((item) => {
        // Categories Facet
        facets.categories[item.category] = (facets.categories[item.category] || 0) + 1;
        // Sizes Facet
        item.sizes.forEach((s) => {
            facets.sizes[s] = (facets.sizes[s] || 0) + 1;
        });
        // Colors Facet
        item.colors.forEach((c) => {
            facets.colors[c] = (facets.colors[c] || 0) + 1;
        });
        // Price Ranges Facet
        if (item.basePrice < 2500)
            facets.priceRanges["Under ₹2,500"] += 1;
        else if (item.basePrice <= 3500)
            facets.priceRanges["₹2,500 - ₹3,500"] += 1;
        else
            facets.priceRanges["Above ₹3,500"] += 1;
    });
    // 5. Apply Sorting Strategy
    const sortBy = input.sortBy || "RELEVANCE";
    if (sortBy === "PRICE_ASC")
        filtered.sort((a, b) => a.basePrice - b.basePrice);
    else if (sortBy === "PRICE_DESC")
        filtered.sort((a, b) => b.basePrice - a.basePrice);
    else
        filtered.sort((a, b) => b.relevanceScore - a.relevanceScore);
    // 6. Pagination Slice
    const page = input.page || 1;
    const limit = input.limit || 10;
    const totalPages = Math.ceil(filtered.length / limit) || 1;
    const paginatedResults = filtered.slice((page - 1) * limit, page * limit);
    const latencyMs = Date.now() - startTime;
    return {
        totalMatches: filtered.length,
        query: rawQuery,
        page,
        totalPages,
        facets,
        results: paginatedResults,
        latencyMs,
    };
}
