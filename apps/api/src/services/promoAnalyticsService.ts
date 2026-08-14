import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export interface PromotionalROIReport {
  overview: {
    totalPromoRevenue: number;
    totalDiscountsIssued: number;
    couponRedemptionCount: number;
    referralConversionsCount: number;
    averageOrderValueWithPromo: number;
  };
  couponPerformance: Array<{
    code: string;
    redemptions: number;
    discountTotal: number;
  }>;
  campaignPerformance: Array<{
    id: string;
    title: string;
    channel: string;
    totalRecipients: number;
    totalOpened: number;
    totalClicked: number;
    ctrPercentage: number;
    sentAt: Date | null;
  }>;
}

export async function getPromotionalAnalytics(tenantId: string): Promise<PromotionalROIReport> {
  // 1. Coupon Redemptions & Total Discount Amount
  const redemptions = await prisma.couponRedemption.findMany({
    where: { coupon: { tenantId } },
    include: {
      order: { select: { grandTotal: true } },
      coupon: { select: { code: true } },
    },
  });

  const couponRedemptionCount = redemptions.length;
  let totalDiscountsIssued = 0;
  let totalPromoRevenue = 0;

  const couponMap: Record<string, { redemptions: number; discountTotal: number }> = {};

  for (const r of redemptions) {
    const disc = Number(r.discountAmount);
    const orderVal = Number(r.order?.grandTotal || 0);

    totalDiscountsIssued += disc;
    totalPromoRevenue += orderVal;

    const code = r.coupon.code;
    if (!couponMap[code]) {
      couponMap[code] = { redemptions: 0, discountTotal: 0 };
    }
    couponMap[code].redemptions += 1;
    couponMap[code].discountTotal += disc;
  }

  const couponPerformance = Object.entries(couponMap).map(([code, stats]) => ({
    code,
    redemptions: stats.redemptions,
    discountTotal: stats.discountTotal,
  }));

  // 2. Referral Redemptions Count
  const referralConversionsCount = await prisma.referralRedemption.count({
    where: { referralProgram: { tenantId } },
  });

  // 3. Campaign Performance & CTR Calculations
  const campaigns = await prisma.campaign.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" },
    take: 15,
  });

  const campaignPerformance = campaigns.map((c) => {
    const recipients = c.totalRecipients || 0;
    const clicked = c.totalClicked || 0;
    const ctrPercentage = recipients > 0 ? Number(((clicked / recipients) * 100).toFixed(2)) : 0;

    return {
      id: c.id,
      title: c.title,
      channel: c.channel,
      totalRecipients: recipients,
      totalOpened: c.totalOpened || 0,
      totalClicked: clicked,
      ctrPercentage,
      sentAt: c.sentAt,
    };
  });

  const averageOrderValueWithPromo =
    couponRedemptionCount > 0 ? Number((totalPromoRevenue / couponRedemptionCount).toFixed(2)) : 0;

  return {
    overview: {
      totalPromoRevenue,
      totalDiscountsIssued,
      couponRedemptionCount,
      referralConversionsCount,
      averageOrderValueWithPromo,
    },
    couponPerformance,
    campaignPerformance,
  };
}
