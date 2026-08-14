"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.optimizeFlashSaleDiscount = optimizeFlashSaleDiscount;
const database_1 = require("@sassty/database");
const aiProviderService_1 = require("./aiProviderService");
const prisma = new database_1.PrismaClient();
/**
 * Calculates the optimal discount percentage for flash sales to maximize Gross Margin Dollars while maintaining conversion velocity.
 */
async function optimizeFlashSaleDiscount(input) {
    const startTime = Date.now();
    let productTitle = "Heavyweight 320 GSM Drop-Shoulder Tee";
    if (input.productId) {
        try {
            const p = await prisma.product.findUnique({
                where: { id: input.productId },
                select: { title: true },
            });
            if (p)
                productTitle = p.title;
        }
        catch (err) {
            // Continue safely
        }
    }
    const basePrice = input.basePrice || 2499;
    const cogsCost = input.cogsCost || 750; // Default 30% COGS ratio
    const elasticity = input.priceElasticity || -1.8;
    // Simulate margin curve across candidate discounts (10% to 50%)
    let bestDiscount = 20;
    let maxMarginDollars = 0;
    let bestVolume = 0;
    let bestSalePrice = basePrice * 0.8;
    const baseVolumePerDay = Math.max(5, Math.round(input.inventoryQty / (input.targetClearanceDays || 14)));
    for (let discount = 10; discount <= 50; discount += 5) {
        const salePrice = basePrice * (1 - discount / 100);
        const priceRatio = salePrice / basePrice;
        // Quantity multiplier based on Price Elasticity: Q / Q0 = (P / P0)^elasticity
        const volumeMultiplier = Math.pow(priceRatio, elasticity);
        const projectedUnits = Math.round(baseVolumePerDay * volumeMultiplier);
        const unitMargin = salePrice - cogsCost;
        const totalMarginDollars = projectedUnits * unitMargin;
        if (totalMarginDollars > maxMarginDollars && unitMargin > 0) {
            maxMarginDollars = totalMarginDollars;
            bestDiscount = discount;
            bestVolume = projectedUnits;
            bestSalePrice = salePrice;
        }
    }
    const projectedMarginPercent = Number((((bestSalePrice - cogsCost) / bestSalePrice) * 100).toFixed(1));
    // Query AI Provider for natural language strategic merchandising commentary
    const aiResult = await (0, aiProviderService_1.executeAIPrompt)({
        tenantId: input.tenantId,
        feature: "DYNAMIC_PRICING_OPTIMIZER",
        systemPrompt: "You are a Chief Merchandising Officer specializing in luxury streetwear flash sale margin optimization.",
        userPrompt: `Product: ${productTitle}. Base Price: ₹${basePrice}, COGS: ₹${cogsCost}. Optimized Discount: ${bestDiscount}% (Price: ₹${bestSalePrice}). Provide strategic advice.`,
    });
    const latencyMs = Date.now() - startTime;
    return {
        productId: input.productId,
        productTitle,
        basePrice,
        cogsCost,
        recommendedDiscountPercent: bestDiscount,
        optimizedSalePrice: Math.round(bestSalePrice),
        projectedVolumeUnits: bestVolume,
        projectedGrossMargin: Math.round(maxMarginDollars),
        projectedMarginPercent,
        elasticityModel: `Price Elasticity = ${elasticity} (High Elasticity / Responsive Demand)`,
        merchandiserAdvice: `Setting discount to ${bestDiscount}% yields ₹${Math.round(bestSalePrice)} per unit with a ${projectedMarginPercent}% gross margin. This maximizes total gross margin dollars at ₹${Math.round(maxMarginDollars).toLocaleString("en-IN")} while clearing ${bestVolume} units/day.`,
        providerUsed: aiResult.providerUsed,
        latencyMs,
    };
}
