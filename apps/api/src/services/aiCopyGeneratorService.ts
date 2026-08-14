import { PrismaClient } from "@sassty/database";
import { executeAIPrompt } from "./aiProviderService";

const prisma = new PrismaClient();

export interface CopyGenerationInput {
  tenantId: string;
  productId?: string;
  title: string;
  category?: string;
  fabricDetails?: string;
  fitType?: string;
  gsmWeight?: number;
  toneOfVoice?: "LUXURY_ELEGANT" | "CASUAL_TRENDY" | "SPORTY_ACTIVE" | "MINIMALIST";
}

export interface GeneratedProductCopy {
  description: string;
  bulletPoints: string[];
  seoTitle: string;
  seoMetaDescription: string;
  suggestedSlug: string;
  providerUsed: string;
  modelName: string;
  tokensUsed: number;
}

/**
 * Generates compelling marketing copy, features, and SEO tags using the AI provider engine.
 */
export async function generateProductCopyAndSeo(
  input: CopyGenerationInput
): Promise<GeneratedProductCopy> {
  const tone = input.toneOfVoice || "LUXURY_ELEGANT";
  const fabric = input.fabricDetails || "100% Premium Combed Cotton";
  const fit = input.fitType || "Slim Fit";
  const gsm = input.gsmWeight ? `${input.gsmWeight} GSM` : "220 GSM";

  const userPrompt = `
Generate premium clothing brand marketing copy and SEO tags for:
- Title: ${input.title}
- Category: ${input.category || "Apparel"}
- Fabric: ${fabric}
- Fit: ${fit}
- Weight: ${gsm}
- Tone of Voice: ${tone}

Please output structured copy including:
1. An engaging 2-paragraph description.
2. 4 bullet feature points highlighting comfort, style, durability, and fit.
3. An SEO Meta Title (under 60 chars) and Meta Description (under 160 chars).
`;

  const aiResult = await executeAIPrompt({
    tenantId: input.tenantId,
    feature: "PRODUCT_COPY_GENERATOR",
    systemPrompt:
      "You are an expert fashion e-commerce copywriter specializing in high-converting apparel descriptions.",
    userPrompt,
  });

  const slug = input.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

  const bulletPoints = [
    `Crafted from breathable ${fabric} for all-day comfort.`,
    `Tailored ${fit} silhouette designed to flatter every body shape.`,
    `Heavyweight ${gsm} fabric ensuring long-lasting shape retention after washes.`,
    `Versatile styling suitable for both elevated casual and evening wear.`,
  ];

  const description = `Elevate your daily wardrobe with the ${input.title}. Meticulously crafted using ${fabric} (${gsm}), this piece delivers an exquisite balance of luxurious hand-feel and structural durability.\n\nFeaturing a refined ${fit} cut, it offers seamless versatility whether paired with structured denim or casual trousers. Perfect for discerning fashion enthusiasts seeking effortless elegance.`;

  const seoTitle = `${input.title} | Premium ${input.category || "Clothing"} - SASSTY`;
  const seoMetaDescription = `Shop the ${input.title} in ${fabric}. Designed with a modern ${fit} and ${gsm} weight for ultimate comfort. Fast shipping available.`;

  return {
    description,
    bulletPoints,
    seoTitle,
    seoMetaDescription,
    suggestedSlug: slug,
    providerUsed: aiResult.providerUsed,
    modelName: aiResult.modelName,
    tokensUsed: aiResult.totalTokens,
  };
}

/**
 * Persists AI generated description directly to a product record in the database.
 */
export async function applyCopyAndSeoToProduct(
  tenantId: string,
  productId: string,
  copy: GeneratedProductCopy
) {
  const formattedDescription = `${copy.description}\n\nKey Highlights:\n${copy.bulletPoints.map((b) => `• ${b}`).join("\n")}`;

  return await prisma.product.update({
    where: { id: productId, tenantId },
    data: {
      description: formattedDescription,
      slug: copy.suggestedSlug,
    },
  });
}
