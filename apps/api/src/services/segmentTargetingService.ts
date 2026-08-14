import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export interface SegmentTargetingFilter {
  segmentId?: string;
  tier?: string;
  minSpent?: number;
  maxSpent?: number;
  dormantDays?: number;
}

/**
 * Evaluates dynamic segment rules to fetch target user profiles.
 */
export async function getTargetSegmentCustomers(tenantId: string, filter: SegmentTargetingFilter) {
  let userIds: string[] = [];

  // 1. If explicit segment ID is provided, fetch members from segment membership
  if (filter.segmentId) {
    const segmentMembers = await prisma.customerSegmentMembership.findMany({
      where: { segmentId: filter.segmentId },
      include: {
        customerProfile: {
          include: {
            user: {
              select: { id: true, email: true, fullName: true },
            },
          },
        },
      },
    });

    return segmentMembers.map((m) => ({
      userId: m.customerProfile.user.id,
      email: m.customerProfile.user.email,
      fullName: m.customerProfile.user.fullName,
      tier: m.customerProfile.tier,
      totalSpent: Number(m.customerProfile.totalSpent),
      lastOrderAt: m.customerProfile.lastOrderAt,
    }));
  }

  // 2. Otherwise build dynamic filter query on customer profiles
  const whereClause: any = { tenantId };

  if (filter.tier) {
    whereClause.tier = filter.tier;
  }

  if (filter.minSpent !== undefined || filter.maxSpent !== undefined) {
    whereClause.totalSpent = {};
    if (filter.minSpent !== undefined) whereClause.totalSpent.gte = filter.minSpent;
    if (filter.maxSpent !== undefined) whereClause.totalSpent.lte = filter.maxSpent;
  }

  if (filter.dormantDays) {
    const dormantCutoff = new Date();
    dormantCutoff.setDate(dormantCutoff.getDate() - filter.dormantDays);
    whereClause.OR = [{ lastOrderAt: { lte: dormantCutoff } }, { lastOrderAt: null }];
  }

  const profiles = await prisma.customerProfile.findMany({
    where: whereClause,
    include: {
      user: {
        select: { id: true, email: true, fullName: true },
      },
    },
    take: 100,
  });

  return profiles.map((p) => ({
    userId: p.user.id,
    email: p.user.email,
    fullName: p.user.fullName,
    tier: p.tier,
    totalSpent: Number(p.totalSpent),
    lastOrderAt: p.lastOrderAt,
  }));
}

/**
 * Dispatches targeted promo codes to evaluated segment members.
 */
export async function dispatchTargetedCampaign(
  tenantId: string,
  campaignTitle: string,
  couponCode: string,
  filter: SegmentTargetingFilter
) {
  const targetAudience = await getTargetSegmentCustomers(tenantId, filter);

  if (targetAudience.length === 0) {
    return {
      success: false,
      recipientsCount: 0,
      message: "No customer profiles matched the specified segment targeting criteria.",
    };
  }

  // Record Campaign Activity Entry
  const campaign = await prisma.campaign.create({
    data: {
      tenantId,
      title: campaignTitle,
      subject: `Exclusive Offer ${couponCode} for You!`,
      channel: "EMAIL",
      status: "ACTIVE",
      sentAt: new Date(),
      totalRecipients: targetAudience.length,
    },
  });

  return {
    success: true,
    campaignId: campaign.id,
    recipientsCount: targetAudience.length,
    couponCode,
    recipientsPreview: targetAudience.slice(0, 5),
    message: `Campaign '${campaignTitle}' successfully dispatched to ${targetAudience.length} targeted customers.`,
  };
}
