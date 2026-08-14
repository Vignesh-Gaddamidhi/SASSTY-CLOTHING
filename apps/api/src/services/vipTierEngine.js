"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TIER_BENEFITS_MAP = void 0;
exports.evaluateEligibleTier = evaluateEligibleTier;
exports.evaluateAndUpgradeCustomerTier = evaluateAndUpgradeCustomerTier;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
exports.TIER_BENEFITS_MAP = {
    BRONZE: {
        tier: database_1.CustomerTier.BRONZE,
        annualSpendThreshold: 0,
        checkoutDiscountPercent: 0,
        freeExpressShipping: false,
        earlyAccessHours: 0,
        perksDescription: "Standard store access, 1x loyalty earn rate.",
    },
    SILVER: {
        tier: database_1.CustomerTier.SILVER,
        annualSpendThreshold: 15000,
        checkoutDiscountPercent: 5.0,
        freeExpressShipping: false,
        earlyAccessHours: 12,
        perksDescription: "5% checkout discount, 1.25x loyalty earn rate, 12h early collection access.",
    },
    GOLD: {
        tier: database_1.CustomerTier.GOLD,
        annualSpendThreshold: 35000,
        checkoutDiscountPercent: 8.0,
        freeExpressShipping: true,
        earlyAccessHours: 24,
        perksDescription: "8% checkout discount, Free Express Shipping, 1.5x loyalty earn, 24h early access.",
    },
    PLATINUM: {
        tier: database_1.CustomerTier.PLATINUM,
        annualSpendThreshold: 75000,
        checkoutDiscountPercent: 12.0,
        freeExpressShipping: true,
        earlyAccessHours: 48,
        perksDescription: "12% checkout discount, Free Express Shipping, 1.75x loyalty earn, 48h early access.",
    },
    VIP: {
        tier: database_1.CustomerTier.VIP,
        annualSpendThreshold: 150000,
        checkoutDiscountPercent: 15.0,
        freeExpressShipping: true,
        earlyAccessHours: 72,
        perksDescription: "15% checkout discount, Personal Stylist Concierge, 2x loyalty earn, 72h early access.",
    },
};
function evaluateEligibleTier(totalSpent) {
    if (totalSpent >= exports.TIER_BENEFITS_MAP.VIP.annualSpendThreshold)
        return database_1.CustomerTier.VIP;
    if (totalSpent >= exports.TIER_BENEFITS_MAP.PLATINUM.annualSpendThreshold)
        return database_1.CustomerTier.PLATINUM;
    if (totalSpent >= exports.TIER_BENEFITS_MAP.GOLD.annualSpendThreshold)
        return database_1.CustomerTier.GOLD;
    if (totalSpent >= exports.TIER_BENEFITS_MAP.SILVER.annualSpendThreshold)
        return database_1.CustomerTier.SILVER;
    return database_1.CustomerTier.BRONZE;
}
async function evaluateAndUpgradeCustomerTier(customerProfileId) {
    return await prisma.$transaction(async (tx) => {
        const profile = await tx.customerProfile.findUnique({
            where: { id: customerProfileId },
        });
        if (!profile) {
            throw new Error(`Customer profile '${customerProfileId}' not found.`);
        }
        const currentSpent = Number(profile.totalSpent);
        const newTier = evaluateEligibleTier(currentSpent);
        const oldTier = profile.tier;
        const isUpgraded = newTier !== oldTier;
        if (isUpgraded) {
            await tx.customerProfile.update({
                where: { id: profile.id },
                data: { tier: newTier },
            });
        }
        const tierConfig = exports.TIER_BENEFITS_MAP[newTier];
        return {
            customerProfileId: profile.id,
            previousTier: oldTier,
            currentTier: newTier,
            isUpgraded,
            benefits: tierConfig,
            totalSpent: currentSpent,
            nextTierThreshold: getNextTierThreshold(newTier),
        };
    });
}
function getNextTierThreshold(currentTier) {
    switch (currentTier) {
        case database_1.CustomerTier.BRONZE:
            return { nextTier: database_1.CustomerTier.SILVER, remainingSpend: 15000 };
        case database_1.CustomerTier.SILVER:
            return { nextTier: database_1.CustomerTier.GOLD, remainingSpend: 20000 };
        case database_1.CustomerTier.GOLD:
            return { nextTier: database_1.CustomerTier.PLATINUM, remainingSpend: 40000 };
        case database_1.CustomerTier.PLATINUM:
            return { nextTier: database_1.CustomerTier.VIP, remainingSpend: 75000 };
        case database_1.CustomerTier.VIP:
        default:
            return { nextTier: null, remainingSpend: 0 };
    }
}
