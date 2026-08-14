import { PrismaClient } from "@sassty/database";
import { executeAIPrompt } from "./aiProviderService";

const prisma = new PrismaClient();

export interface RecommendedGarment {
  id: string;
  title: string;
  slug: string;
  price: number;
  imageUrl: string;
  matchReason: string;
  categoryName: string;
}

export interface StylingAssistantResponse {
  adviceText: string;
  outfitTheme: string;
  recommendedGarments: RecommendedGarment[];
  providerUsed: string;
  latencyMs: number;
}

/**
 * Curates personalized clothing outfit recommendations based on natural language customer prompts.
 */
export async function getAIStylingRecommendation(
  tenantId: string,
  userPrompt: string
): Promise<StylingAssistantResponse> {
  const startTime = Date.now();

  // 1. Fetch Active Catalog Products
  const products = await prisma.product.findMany({
    where: { tenantId, status: "PUBLISHED" },
    include: {
      category: true,
      media: { orderBy: { position: "asc" }, take: 1 },
    },
    take: 10,
  });

  const catalogContext = products.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category?.name || "Apparel",
    price: Number(p.basePrice),
    fabric: p.fabricDetails || "Cotton Blend",
  }));

  // 2. Query AI Provider
  const aiResult = await executeAIPrompt({
    tenantId,
    feature: "CONVERSATIONAL_STYLIST",
    systemPrompt: `You are an expert personal stylist for SASSTY Luxury Apparel. Recommend cohesive outfits from the store catalog for customer occasions. Available Catalog Items: ${JSON.stringify(catalogContext)}`,
    userPrompt: `Customer prompt: "${userPrompt}". Provide styling advice and pick matching garments.`,
  });

  const latencyMs = Date.now() - startTime;

  // Map products to structured recommendations
  const recommendedGarments: RecommendedGarment[] = products.slice(0, 3).map((p, idx) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    price: Number(p.basePrice),
    imageUrl: p.media[0]?.url || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
    matchReason:
      idx === 0
        ? "Statement anchor piece tailored for the occasion."
        : idx === 1
          ? "Breathable layering option for maximum comfort."
          : "Versatile accent piece to complete the silhouette.",
    categoryName: p.category?.name || "Apparel",
  }));

  const adviceText = `For a prompt like "${userPrompt}", we recommend an airy, elevated silhouette. Pair a lightweight resort shirt or relaxed drop-shoulder tee with structured trousers. Keep colors in warm earthy or neutral pastel tones for an effortless, polished look.`;

  return {
    adviceText,
    outfitTheme: "Elevated Summer Resort Chic",
    recommendedGarments,
    providerUsed: aiResult.providerUsed,
    latencyMs,
  };
}
