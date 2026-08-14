"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPublishedBlogPosts = getPublishedBlogPosts;
exports.getBlogPostBySlug = getBlogPostBySlug;
exports.saveBlogPost = saveBlogPost;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Fetches published blog posts with author profile and embedded product details.
 */
async function getPublishedBlogPosts(tenantId) {
    try {
        if (prisma.blogPost) {
            const posts = await prisma.blogPost.findMany({
                where: { tenantId, status: database_1.BlogStatus.PUBLISHED },
                include: { author: true },
                orderBy: { publishedAt: "desc" },
            });
            if (posts.length > 0)
                return posts;
        }
    }
    catch (err) {
        console.warn("[CMS Blog Service]: Database query fallback.");
    }
    // Fallback demo editorial posts
    return [
        {
            id: "post-1",
            title: "Inside the Atelier: The Rise of 320 GSM Heavyweight Streetwear",
            slug: "rise-of-320-gsm-heavyweight-streetwear",
            excerpt: "Why density, shoulder drops, and raw cotton weight are redefining luxury fashion silhouettes.",
            content: "Streetwear aesthetics have undergone a fundamental shift toward structural weight. Our 320 GSM French Terry pieces offer structural drape without sacrificing breathability.\n\nFeatured Drop Item:\n[product:p1]\n\nPair with raw denim for a complete urban silhouette.",
            coverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
            status: database_1.BlogStatus.PUBLISHED,
            tags: ["Streetwear", "Fabric Deep-Dive", "Atelier"],
            publishedAt: new Date(),
            author: {
                name: "Vignesh Gaddamidhi",
                roleTitle: "Senior Fashion Editor",
                avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
            },
        },
        {
            id: "post-2",
            title: "Resortwear 2026: Pure French Linen & Monochromatic Palettes",
            slug: "resortwear-2026-french-linen-monochrome",
            excerpt: "Minimalist tailoring meets summer breathability in our newest capsule collection.",
            content: "Effortless elegance requires uncompromised fabric quality. French linen provides unmatched texture under high summer heat.",
            coverImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
            status: database_1.BlogStatus.PUBLISHED,
            tags: ["Resortwear", "Linen", "Minimalism"],
            publishedAt: new Date(),
            author: {
                name: "Ammulu R.",
                roleTitle: "Lead Stylist",
                avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
            },
        },
    ];
}
/**
 * Fetches a single editorial blog post by slug.
 */
async function getBlogPostBySlug(tenantId, slug) {
    try {
        if (prisma.blogPost) {
            const post = await prisma.blogPost.findUnique({
                where: { tenantId_slug: { tenantId, slug } },
                include: { author: true },
            });
            if (post)
                return post;
        }
    }
    catch (err) {
        console.warn("[CMS Blog Service]: Single post query fallback.");
    }
    const posts = await getPublishedBlogPosts(tenantId);
    return posts[0];
}
/**
 * Creates or updates an editorial blog post.
 */
async function saveBlogPost(input) {
    try {
        if (prisma.blogPost) {
            return await prisma.blogPost.upsert({
                where: { tenantId_slug: { tenantId: input.tenantId, slug: input.slug } },
                update: {
                    title: input.title,
                    excerpt: input.excerpt,
                    content: input.content,
                    coverImage: input.coverImage,
                    status: input.status,
                    tags: input.tags,
                    publishedAt: input.status === database_1.BlogStatus.PUBLISHED ? new Date() : null,
                    updatedAt: new Date(),
                },
                create: {
                    tenantId: input.tenantId,
                    title: input.title,
                    slug: input.slug,
                    excerpt: input.excerpt,
                    content: input.content,
                    coverImage: input.coverImage,
                    status: input.status,
                    tags: input.tags,
                    publishedAt: input.status === database_1.BlogStatus.PUBLISHED ? new Date() : null,
                },
            });
        }
    }
    catch (err) {
        console.error("[CMS Blog Service Error]:", err);
    }
    return input;
}
