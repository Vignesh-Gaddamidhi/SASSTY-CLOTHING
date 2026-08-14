import { PrismaClient, CustomerTier } from "@sassty/database";

const prisma = new PrismaClient();

export interface CohortMonthData {
  cohortMonth: string;
  customerCount: number;
  retentionByMonth: number[]; // e.g. [100%, 42%, 28%, 18%]
  ltvProgression: number[]; // Cumulative AOV/LTV e.g. [₹1200, ₹1850, ₹2400]
}

export interface TierLtvBreakdown {
  tier: CustomerTier;
  customerCount: number;
  averageLtv: number;
  averageOrderFrequency: number;
  churnRatePercentage: number;
}

export interface CohortLtvReport {
  summary: {
    overallAverageLtv: number;
    repeatPurchaseRate: number;
    overallChurnRate: number;
    topSegmentLtv: number;
  };
  cohortRetentionMatrix: CohortMonthData[];
  tierBreakdowns: TierLtvBreakdown[];
}

export async function getCohortLtvAnalytics(tenantId: string): Promise<CohortLtvReport> {
  // 1. Fetch Customer Profiles with Order History
  const profiles = await prisma.customerProfile.findMany({
    where: { tenantId },
    include: {
      user: {
        select: {
          createdAt: true,
          orders: {
            where: { paymentStatus: "PAID" },
            select: { grandTotal: true, createdAt: true },
          },
        },
      },
    },
  });

  const totalCustomers = profiles.length;
  let totalLtvSpent = 0;
  let repeatCustomersCount = 0;

  // Tier Metrics Aggregation Map
  const tierMap: Record<
    string,
    { count: number; totalSpent: number; totalOrders: number; churnedCount: number }
  > = {
    BRONZE: { count: 0, totalSpent: 0, totalOrders: 0, churnedCount: 0 },
    SILVER: { count: 0, totalSpent: 0, totalOrders: 0, churnedCount: 0 },
    GOLD: { count: 0, totalSpent: 0, totalOrders: 0, churnedCount: 0 },
    PLATINUM: { count: 0, totalSpent: 0, totalOrders: 0, churnedCount: 0 },
    VIP: { count: 0, totalSpent: 0, totalOrders: 0, churnedCount: 0 },
  };

  // Cohort Grouping Map (YYYY-MM)
  const cohortMap: Record<string, { count: number; orderMonths: Record<number, number[]> }> = {};

  const NinetyDaysAgo = new Date();
  NinetyDaysAgo.setDate(NinetyDaysAgo.getDate() - 90);

  for (const p of profiles) {
    const spent = Number(p.totalSpent);
    const orderCount = p.orderCount;
    totalLtvSpent += spent;

    if (orderCount > 1) repeatCustomersCount++;

    // Tier stats
    const t = p.tier;
    if (tierMap[t]) {
      tierMap[t].count += 1;
      tierMap[t].totalSpent += spent;
      tierMap[t].totalOrders += orderCount;

      // Churn criteria: no orders in past 90 days or totalSpent = 0
      if (!p.lastOrderAt || new Date(p.lastOrderAt) < NinetyDaysAgo) {
        tierMap[t].churnedCount += 1;
      }
    }

    // Cohort grouping by User Creation Month
    const userCreated = p.user?.createdAt || p.createdAt;
    const cohortKey = `${userCreated.getFullYear()}-${String(userCreated.getMonth() + 1).padStart(2, "0")}`;

    if (!cohortMap[cohortKey]) {
      cohortMap[cohortKey] = { count: 0, orderMonths: {} };
    }
    cohortMap[cohortKey].count += 1;

    // Track order months relative to cohort join month
    if (p.user?.orders) {
      for (const order of p.user.orders) {
        const orderDate = new Date(order.createdAt);
        const monthDiff =
          (orderDate.getFullYear() - userCreated.getFullYear()) * 12 +
          (orderDate.getMonth() - userCreated.getMonth());

        if (monthDiff >= 0 && monthDiff < 6) {
          if (!cohortMap[cohortKey].orderMonths[monthDiff]) {
            cohortMap[cohortKey].orderMonths[monthDiff] = [];
          }
          cohortMap[cohortKey].orderMonths[monthDiff].push(Number(order.grandTotal));
        }
      }
    }
  }

  // Build Cohort Retention Matrix
  const cohortRetentionMatrix: CohortMonthData[] = Object.entries(cohortMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([cohortMonth, data]) => {
      const customerCount = Math.max(data.count, 1);
      const retentionByMonth: number[] = [100];
      const ltvProgression: number[] = [];

      let cumulativeRevenue = 0;

      for (let m = 0; m < 4; m++) {
        const orderValues = data.orderMonths[m] || [];
        const activeUsersInMonth = orderValues.length;
        const monthRevenue = orderValues.reduce((sum, val) => sum + val, 0);

        cumulativeRevenue += monthRevenue;

        if (m > 0) {
          const retPercentage = Number(((activeUsersInMonth / customerCount) * 100).toFixed(1));
          retentionByMonth.push(Math.min(retPercentage, 100));
        }

        ltvProgression.push(Number((cumulativeRevenue / customerCount).toFixed(0)));
      }

      return {
        cohortMonth,
        customerCount,
        retentionByMonth,
        ltvProgression,
      };
    });

  // Build Tier Breakdown
  const tierBreakdowns: TierLtvBreakdown[] = Object.entries(tierMap).map(([tierKey, stats]) => {
    const count = Math.max(stats.count, 1);
    const avgLtv = Number((stats.totalSpent / count).toFixed(0));
    const avgFreq = Number((stats.totalOrders / count).toFixed(1));
    const churnRate = Number(((stats.churnedCount / count) * 100).toFixed(1));

    return {
      tier: tierKey as CustomerTier,
      customerCount: stats.count,
      averageLtv: avgLtv,
      averageOrderFrequency: avgFreq,
      churnRatePercentage: churnRate,
    };
  });

  const overallAverageLtv =
    totalCustomers > 0 ? Number((totalLtvSpent / totalCustomers).toFixed(0)) : 0;
  const repeatPurchaseRate =
    totalCustomers > 0 ? Number(((repeatCustomersCount / totalCustomers) * 100).toFixed(1)) : 0;
  const totalChurned = Object.values(tierMap).reduce((acc, t) => acc + t.churnedCount, 0);
  const overallChurnRate =
    totalCustomers > 0 ? Number(((totalChurned / totalCustomers) * 100).toFixed(1)) : 0;
  const topSegmentLtv = Math.max(...tierBreakdowns.map((t) => t.averageLtv), 0);

  return {
    summary: {
      overallAverageLtv,
      repeatPurchaseRate,
      overallChurnRate,
      topSegmentLtv,
    },
    cohortRetentionMatrix,
    tierBreakdowns,
  };
}
