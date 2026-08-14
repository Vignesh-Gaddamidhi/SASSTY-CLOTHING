export interface RecommendedItem {
  id: string;
  sku: string;
  title: string;
  category: "DUPATTA" | "JEWELRY" | "FOOTWEAR" | "CLUTCH" | "ACCESSORY";
  priceInr: number;
  imageUrl: string;
  matchScorePercent: number; // AI affinity match score (e.g., 98%)
  reason: string;
}

export interface CompleteTheLookBundle {
  baseProductId: string;
  baseProductTitle: string;
  baseProductPriceInr: number;
  matchingItems: RecommendedItem[];
  bundleTotalInr: number;
  bundleDiscountPercent: number; // e.g. 10% off when bought together
  discountedBundleTotalInr: number;
  auditedAt: string;
}

/**
 * Returns AI-curated matching garments and accessories for a given Product Detail Page (PDP).
 */
export async function getCompleteTheLookBundle(
  baseProductId: string = "prod-kanjeevaram-gold"
): Promise<CompleteTheLookBundle> {
  const matchingItems: RecommendedItem[] = [
    {
      id: "rec-101",
      sku: "RSH-BANARASI-DUPATTA",
      title: "Handwoven Red Banarasi Zari Dupatta",
      category: "DUPATTA",
      priceInr: 8499,
      imageUrl:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      matchScorePercent: 98,
      reason: "Complements gold zari woven border",
    },
    {
      id: "rec-102",
      sku: "RSH-TEMPLE-JEWELRY",
      title: "Antique Temple Gold Kundan Necklace Set",
      category: "JEWELRY",
      priceInr: 12999,
      imageUrl:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
      matchScorePercent: 95,
      reason: "Traditional South Indian heritage pairing",
    },
    {
      id: "rec-103",
      sku: "RSH-[#D4AF37]-CLUTCH",
      title: "Embroidered Raw Silk Potli Bag",
      category: "CLUTCH",
      priceInr: 3499,
      imageUrl:
        "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80",
      matchScorePercent: 92,
      reason: "Matching metallic thread accents",
    },
  ];

  const basePrice = 24999; // Kanjeevaram Saree Base
  const matchingTotal = matchingItems.reduce((acc, item) => acc + item.priceInr, 0);
  const rawTotal = basePrice + matchingTotal;
  const bundleDiscount = 10; // 10% bundle discount
  const discountedTotal = Math.round(rawTotal * (1 - bundleDiscount / 100));

  return {
    baseProductId,
    baseProductTitle: "Kanjeevaram Gold Zari Silk Saree",
    baseProductPriceInr: basePrice,
    matchingItems,
    bundleTotalInr: rawTotal,
    bundleDiscountPercent: bundleDiscount,
    discountedBundleTotalInr: discountedTotal,
    auditedAt: new Date().toISOString(),
  };
}
