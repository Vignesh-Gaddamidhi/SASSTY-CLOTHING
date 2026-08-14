import { PrismaClient, CustomerTier } from "@sassty/database";

const prisma = new PrismaClient() as any;

export interface TierBenefitConfig {
  tier: CustomerTier;
  annualSpendThreshold: number;
  checkoutDiscountPercent: number;
  freeExpressShipping: boolean;
  earlyAccessHours: number;
  perksDescription: string;
}

export const TIER_BENEFITS_MAP: Record<CustomerTier, TierBenefitConfig> = {
  BRONZE: {
    tier: CustomerTier.BRONZE,
    annualSpendThreshold: 0,
    checkoutDiscountPercent: 0,
    freeExpressShipping: false,
    earlyAccessHours: 0,
    perksDescription: "Standard store access, 1x loyalty earn rate.",
  },
  SILVER: {
    tier: CustomerTier.SILVER,
    annualSpendThreshold: 15000,
    checkoutDiscountPercent: 5.0,
    freeExpressShipping: false,
    earlyAccessHours: 12,
    perksDescription: "5% checkout discount, 1.25x loyalty earn rate, 12h early collection access.",
  },
  GOLD: {
    tier: CustomerTier.GOLD,
    annualSpendThreshold: 35000,
    checkoutDiscountPercent: 8.0,
    freeExpressShipping: true,
    earlyAccessHours: 24,
    perksDescription:
      "8% checkout discount, Free Express Shipping, 1.5x loyalty earn, 24h early access.",
  },
  PLATINUM: {
    tier: CustomerTier.PLATINUM,
    annualSpendThreshold: 75000,
    checkoutDiscountPercent: 12.0,
    freeExpressShipping: true,
    earlyAccessHours: 48,
    perksDescription:
      "12% checkout discount, Free Express Shipping, 1.75x loyalty earn, 48h early access.",
  },
  VIP: {
    tier: CustomerTier.VIP,
    annualSpendThreshold: 150000,
    checkoutDiscountPercent: 15.0,
    freeExpressShipping: true,
    earlyAccessHours: 72,
    perksDescription:
      "15% checkout discount, Personal Stylist Concierge, 2x loyalty earn, 72h early access.",
  },
};

export function evaluateEligibleTier(totalSpent: number): CustomerTier {
  if (totalSpent >= TIER_BENEFITS_MAP.VIP.annualSpendThreshold) return CustomerTier.VIP;
  if (totalSpent >= TIER_BENEFITS_MAP.PLATINUM.annualSpendThreshold) return CustomerTier.PLATINUM;
  if (totalSpent >= TIER_BENEFITS_MAP.GOLD.annualSpendThreshold) return CustomerTier.GOLD;
  if (totalSpent >= TIER_BENEFITS_MAP.SILVER.annualSpendThreshold) return CustomerTier.SILVER;
  return CustomerTier.BRONZE;
}

export async function evaluateAndUpgradeCustomerTier(customerProfileId: string) {
  return await prisma.$transaction(async (tx: any) => {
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

    const tierConfig = TIER_BENEFITS_MAP[newTier];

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

function getNextTierThreshold(currentTier: CustomerTier): {
  nextTier: CustomerTier | null;
  remainingSpend: number;
} {
  switch (currentTier) {
    case CustomerTier.BRONZE:
      return { nextTier: CustomerTier.SILVER, remainingSpend: 15000 };
    case CustomerTier.SILVER:
      return { nextTier: CustomerTier.GOLD, remainingSpend: 20000 };
    case CustomerTier.GOLD:
      return { nextTier: CustomerTier.PLATINUM, remainingSpend: 40000 };
    case CustomerTier.PLATINUM:
      return { nextTier: CustomerTier.VIP, remainingSpend: 75000 };
    case CustomerTier.VIP:
    default:
      return { nextTier: null, remainingSpend: 0 };
  }
}
