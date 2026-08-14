import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export type TimeframeGranularity = "daily" | "weekly" | "monthly" | "yearly";

export interface VelocityComparisonPoint {
  label: string;
  currentPeriodRevenue: number;
  priorPeriodRevenue: number;
  currentOrders: number;
  priorOrders: number;
  revenueGrowthPercentage: number;
}

export interface RevenueVelocityReport {
  timeframe: TimeframeGranularity;
  summary: {
    totalCurrentRevenue: number;
    totalPriorRevenue: number;
    overallGrowthPercentage: number;
    trend: "ACCELERATING" | "DECELERATING" | "STABLE";
  };
  timeSeries: VelocityComparisonPoint[];
}

/**
 * Computes revenue velocity and baseline comparisons across timeframes.
 */
export async function getRevenueVelocityAnalytics(
  tenantId: string,
  timeframe: TimeframeGranularity = "monthly"
): Promise<RevenueVelocityReport> {
  // Fetch raw daily aggregates for robust math calculations
  const aggregates = await prisma.analyticsDailyAggregate.findMany({
    where: { tenantId },
    orderBy: { date: "asc" },
  });

  const timeSeries: VelocityComparisonPoint[] = [];
  let totalCurrentRevenue = 0;
  let totalPriorRevenue = 0;

  if (timeframe === "monthly" || timeframe === "yearly") {
    // Group by Month (YYYY-MM)
    const monthlyMap: Record<
      string,
      { currentRev: number; priorRev: number; currentOrd: number; priorOrd: number }
    > = {};

    for (const agg of aggregates) {
      const d = new Date(agg.date);
      const yearMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const priorYearMonth = `${d.getFullYear() - 1}-${String(d.getMonth() + 1).padStart(2, "0")}`;

      const rev = Number(agg.grossRevenue);
      const ord = agg.totalOrders;

      // Group current
      if (!monthlyMap[yearMonth]) {
        monthlyMap[yearMonth] = { currentRev: 0, priorRev: 0, currentOrd: 0, priorOrd: 0 };
      }
      monthlyMap[yearMonth].currentRev += rev;
      monthlyMap[yearMonth].currentOrd += ord;

      // Map to prior period baseline (YoY)
      if (!monthlyMap[priorYearMonth]) {
        monthlyMap[priorYearMonth] = { currentRev: 0, priorRev: 0, currentOrd: 0, priorOrd: 0 };
      }
    }

    // Populate comparison array
    const sortedKeys = Object.keys(monthlyMap).sort();
    for (const key of sortedKeys) {
      const [year, month] = key.split("-");
      const priorKey = `${Number(year) - 1}-${month}`;
      const priorData = monthlyMap[priorKey] ? monthlyMap[priorKey].currentRev : 0;
      const priorOrd = monthlyMap[priorKey] ? monthlyMap[priorKey].currentOrd : 0;

      const currRev = monthlyMap[key].currentRev;
      const currOrd = monthlyMap[key].currentOrd;

      totalCurrentRevenue += currRev;
      totalPriorRevenue += priorData;

      const growth =
        priorData > 0
          ? Number((((currRev - priorData) / priorData) * 100).toFixed(1))
          : currRev > 0
            ? 100
            : 0;

      timeSeries.push({
        label: key,
        currentPeriodRevenue: currRev,
        priorPeriodRevenue: priorData,
        currentOrders: currOrd,
        priorOrders: priorOrd,
        revenueGrowthPercentage: growth,
      });
    }
  } else {
    // Daily / Weekly view (last 30 days vs previous 30 days)
    const recentAggs = aggregates.slice(-30);
    const priorAggs = aggregates.slice(-60, -30);

    for (let i = 0; i < Math.max(recentAggs.length, priorAggs.length); i++) {
      const curr = recentAggs[i];
      const prior = priorAggs[i];

      const currRev = curr ? Number(curr.grossRevenue) : 0;
      const priorRev = prior ? Number(prior.grossRevenue) : 0;
      const currOrd = curr ? curr.totalOrders : 0;
      const priorOrd = prior ? prior.totalOrders : 0;

      totalCurrentRevenue += currRev;
      totalPriorRevenue += priorRev;

      const growth =
        priorRev > 0 ? Number((((currRev - priorRev) / priorRev) * 100).toFixed(1)) : 0;

      timeSeries.push({
        label: curr
          ? new Date(curr.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
          : `Day ${i + 1}`,
        currentPeriodRevenue: currRev,
        priorPeriodRevenue: priorRev,
        currentOrders: currOrd,
        priorOrders: priorOrd,
        revenueGrowthPercentage: growth,
      });
    }
  }

  const overallGrowth =
    totalPriorRevenue > 0
      ? Number((((totalCurrentRevenue - totalPriorRevenue) / totalPriorRevenue) * 100).toFixed(1))
      : 0;

  return {
    timeframe,
    summary: {
      totalCurrentRevenue,
      totalPriorRevenue,
      overallGrowthPercentage: overallGrowth,
      trend: overallGrowth >= 5 ? "ACCELERATING" : overallGrowth <= -5 ? "DECELERATING" : "STABLE",
    },
    timeSeries,
  };
}
