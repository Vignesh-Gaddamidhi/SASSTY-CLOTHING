"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPolicyBySlug = getPolicyBySlug;
exports.savePolicyDocument = savePolicyDocument;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Fetches static policy document by slug or returns fallback legal templates.
 */
async function getPolicyBySlug(tenantId, slug) {
    try {
        if (prisma.page) {
            const page = await prisma.page.findUnique({
                where: { tenantId_slug: { tenantId, slug } },
                include: { blocks: { orderBy: { position: "asc" } } },
            });
            if (page)
                return page;
        }
    }
    catch (err) {
        console.warn("[CMS Policy Service]: Database fallback engaged.");
    }
    // Fallback Legal Templates
    const templates = {
        "terms-of-service": {
            title: "Terms of Service",
            slug: "terms-of-service",
            type: database_1.PageType.POLICY,
            seoTitle: "Terms of Service & Conditions of Sale | SASSTY CLOTHING",
            seoDescription: "Standard terms and conditions for orders, payments, GST, and customer service.",
            effectiveDate: "August 1, 2026",
            jurisdiction: "Republic of India (Telangana Jurisdiction)",
            sections: [
                {
                    heading: "1. Acceptance of Terms",
                    body: "By accessing or placing an order through SASSTY CLOTHING, you agree to be bound by these Terms of Service. All orders are subject to acceptance and availability.",
                },
                {
                    heading: "2. Pricing, Taxes & Payment Methods",
                    body: "All prices are listed in Indian Rupees (INR) inclusive of applicable CGST, SGST, and IGST rates. Payments are processed securely via Razorpay, UPI, and major credit cards.",
                },
                {
                    heading: "3. Intellectual Property Rights",
                    body: "All trademarks, drop silhouettes, graphics, logos, and atelier branding remain the exclusive property of SASSTY Enterprise Apparel.",
                },
            ],
        },
        "privacy-policy": {
            title: "Privacy Policy & Data Protection",
            slug: "privacy-policy",
            type: database_1.PageType.POLICY,
            seoTitle: "Privacy Policy | SASSTY CLOTHING",
            seoDescription: "How SASSTY collects, protects, and handles customer personal data and order metrics.",
            effectiveDate: "August 1, 2026",
            jurisdiction: "Digital Personal Data Protection (DPDP) Act Compliance",
            sections: [
                {
                    heading: "1. Information We Collect",
                    body: "We collect customer details necessary for order fulfillment, including full name, shipping address, contact phone, and payment transaction references.",
                },
                {
                    heading: "2. Use of AI & Analytics",
                    body: "Order history and sizing metrics are processed in aggregate to deliver personalized styling recommendations and smart sizing predictions.",
                },
                {
                    heading: "3. Data Security & Storage",
                    body: "Customer data is encrypted in transit and at rest using SSL/TLS protocols and Neon PostgreSQL encrypted database clusters.",
                },
            ],
        },
        "shipping-policy": {
            title: "Shipping & Delivery Policy",
            slug: "shipping-policy",
            type: database_1.PageType.POLICY,
            seoTitle: "Shipping & Express Delivery Terms | SASSTY CLOTHING",
            seoDescription: "Express delivery timelines, complimentary shipping thresholds, and tracking details.",
            effectiveDate: "August 1, 2026",
            jurisdiction: "Pan-India Air & Surface Express Logistics",
            sections: [
                {
                    heading: "1. Dispatch & Delivery Timelines",
                    body: "Standard express delivery takes 2 to 4 business days across metro cities in India. Remote locations may require 5-7 business days.",
                },
                {
                    heading: "2. Complimentary Shipping Threshold",
                    body: "All orders over ₹5,000 qualify for complimentary express worldwide shipping automatically at checkout.",
                },
            ],
        },
        "about-us": {
            title: "About Us & Brand Story",
            slug: "about-us",
            type: database_1.PageType.LANDING,
            seoTitle: "About Us | The SASSTY Atelier & Heritage",
            seoDescription: "The story behind our 320 GSM heavyweight drop-shoulder aesthetics and streetwear craftsmanship.",
            effectiveDate: "Established 2024",
            jurisdiction: "Atelier Headquarters, India",
            sections: [
                {
                    heading: "Our Philosophy",
                    body: "SASSTY was founded on a simple principle: uncompromised fabric density paired with architectural drop silhouettes. Every piece in our atelier is crafted with precision GSM terry and custom garment washes.",
                },
            ],
        },
    };
    return templates[slug] || templates["terms-of-service"];
}
/**
 * Saves or updates a static policy or legal document.
 */
async function savePolicyDocument(input) {
    try {
        if (prisma.page) {
            const page = await prisma.page.upsert({
                where: { tenantId_slug: { tenantId: input.tenantId, slug: input.slug } },
                update: {
                    title: input.title,
                    type: database_1.PageType.POLICY,
                    isPublished: input.isPublished,
                    publishedAt: input.isPublished ? new Date() : null,
                    updatedAt: new Date(),
                },
                create: {
                    tenantId: input.tenantId,
                    title: input.title,
                    slug: input.slug,
                    type: database_1.PageType.POLICY,
                    isPublished: input.isPublished,
                    publishedAt: input.isPublished ? new Date() : null,
                },
            });
            // Save policy content in section block
            await prisma.sectionBlock.deleteMany({ where: { pageId: page.id } });
            await prisma.sectionBlock.create({
                data: {
                    pageId: page.id,
                    type: "RICH_TEXT_MARKDOWN",
                    position: 0,
                    headline: input.title,
                    subheadline: `Effective Date: ${input.effectiveDate} | Jurisdiction: ${input.jurisdiction}`,
                    content: { sections: input.sections },
                },
            });
            return await getPolicyBySlug(input.tenantId, input.slug);
        }
    }
    catch (err) {
        console.error("[CMS Policy Service Error]:", err);
    }
    return input;
}
