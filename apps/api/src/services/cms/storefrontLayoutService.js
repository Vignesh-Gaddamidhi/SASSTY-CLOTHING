"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateStorefrontLayoutConfig = updateStorefrontLayoutConfig;
exports.getStorefrontLayoutConfigReport = getStorefrontLayoutConfigReport;
let activeLayoutBlocks = [
    {
        id: "sec-101",
        type: "HERO_BANNER",
        title: "Festive Silk & Zari Collection 2026",
        subtitle: "Handcrafted Luxury Sarees & Couture Evening Wear",
        sortOrder: 1,
        isEnabled: true,
        config: {
            backgroundColor: "#0F172A",
            ctaLabel: "Explore Couture Collection",
            ctaLink: "/collections/festive-silk",
        },
    },
    {
        id: "sec-102",
        type: "THREE_D_SHOWCASE",
        title: "Interactive 3D Garment Experience",
        subtitle: "Inspect 360° Fabric Weaves & Zari Metallics in Real-Time",
        sortOrder: 2,
        isEnabled: true,
        config: {
            itemsCount: 4,
            ctaLabel: "Launch 3D Studio",
            ctaLink: "/3d-viewer",
        },
    },
    {
        id: "sec-103",
        type: "AI_RECOMMENDED_FEED",
        title: "Curated For You by Smart AI",
        subtitle: "Hyper-Personalized Styling Feed Driven by Vector Search",
        sortOrder: 3,
        isEnabled: true,
        config: {
            itemsCount: 8,
        },
    },
    {
        id: "sec-104",
        type: "CATEGORY_GRID",
        title: "Explore Couture Categories",
        subtitle: "Kanjeevaram, Banarasi, Chanderi & Designer Dupattas",
        sortOrder: 4,
        isEnabled: true,
        config: {
            itemsCount: 6,
        },
    },
    {
        id: "sec-105",
        type: "PROMO_ANNOUNCEMENT",
        title: "Complimentary Global Express Delivery",
        subtitle: "On all orders above ₹15,000 / $200 USD",
        sortOrder: 5,
        isEnabled: false,
        config: {
            backgroundColor: "#D4AF37",
            ctaLabel: "View Delivery Policies",
            ctaLink: "/policies/shipping",
        },
    },
];
/**
 * Reorders and updates storefront layout blocks.
 */
async function updateStorefrontLayoutConfig(sections) {
    activeLayoutBlocks = sections.map((sec, index) => ({
        ...sec,
        sortOrder: index + 1,
    }));
    return getStorefrontLayoutConfigReport();
}
/**
 * Retrieves current homepage storefront layout schema.
 */
async function getStorefrontLayoutConfigReport() {
    const sorted = [...activeLayoutBlocks].sort((a, b) => a.sortOrder - b.sortOrder);
    return {
        pageKey: "homepage_main",
        totalSections: sorted.length,
        activeSectionsCount: sorted.filter((s) => s.isEnabled).length,
        sections: sorted,
        updatedAt: new Date().toISOString(),
    };
}
