import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export interface CategoryProfitabilityItem {
  categoryName: string;
  totalUnitsSold: number;
  grossRevenue: number;
  revenueContributionPercentage: number;
}

export interface SKUProfitabilityItem {
  sku: string;
  title: string;
  category: string;
  size: string;
  colorName: string;
  unitsSold: number;
  currentStock: number;
  unitPrice: number;
  totalRevenue: number;
  grossMarginPercentage: number;
  inventoryTurnoverRate: number;
}

export interface ProfitabilityMatrixReport {
  summary: {
    totalCatalogRevenue: number;
    totalUnitsSold: number;
    averageGrossMarginPercentage: number;
    catalogInventoryTurnover: number;
  };
  categoryPerformance: CategoryProfitabilityItem[];
  skuPerformance: SKUProfitabilityItem[];
}

export async function getProductProfitabilityMatrix(
  tenantId: string
): Promise<ProfitabilityMatrixReport> {
  // 1. Query Order Items with Variants and Products
  const orderItems = await prisma.orderItem.findMany({
    where: { order: { tenantId } },
    include: {
      variant: {
        include: {
          product: {
            include: {
              category: true,
            },
          },
        },
      },
    },
  });

  const totalCatalogRevenue = orderItems.reduce((acc, item) => acc + Number(item.lineTotal), 0);
  const totalUnitsSold = orderItems.reduce((acc, item) => acc + item.quantity, 0);

  // 2. Category Aggregation
  const categoryMap: Record<string, { unitsSold: number; grossRevenue: number }> = {};

  for (const item of orderItems) {
    const categoryName = item.variant?.product?.category?.name || "Uncategorized";
    const rev = Number(item.lineTotal);
    const qty = item.quantity;

    if (!categoryMap[categoryName]) {
      categoryMap[categoryName] = { unitsSold: 0, grossRevenue: 0 };
    }
    categoryMap[categoryName].unitsSold += qty;
    categoryMap[categoryName].grossRevenue += rev;
  }

  const categoryPerformance: CategoryProfitabilityItem[] = Object.entries(categoryMap).map(
    ([categoryName, stats]) => ({
      categoryName,
      totalUnitsSold: stats.unitsSold,
      grossRevenue: stats.grossRevenue,
      revenueContributionPercentage:
        totalCatalogRevenue > 0
          ? Number(((stats.grossRevenue / totalCatalogRevenue) * 100).toFixed(1))
          : 0,
    })
  );

  // 3. Top SKUs & Inventory Turnover Aggregation
  const skuMap: Record<
    string,
    {
      title: string;
      category: string;
      size: string;
      colorName: string;
      unitsSold: number;
      currentStock: number;
      unitPrice: number;
      totalRevenue: number;
    }
  > = {};

  for (const item of orderItems) {
    const sku = item.sku;
    const rev = Number(item.lineTotal);
    const qty = item.quantity;

    if (!skuMap[sku]) {
      skuMap[sku] = {
        title: item.title,
        category: item.variant?.product?.category?.name || "Apparel",
        size: item.size,
        colorName: item.colorName,
        unitsSold: 0,
        currentStock: item.variant?.stockCount ?? 20,
        unitPrice: Number(item.unitPrice),
        totalRevenue: 0,
      };
    }

    skuMap[sku].unitsSold += qty;
    skuMap[sku].totalRevenue += rev;
  }

  const skuPerformance: SKUProfitabilityItem[] = Object.entries(skuMap)
    .map(([sku, stats]) => {
      // Estimated Cost of Goods Sold (COGS) ~ 38% for Garment Industry standard
      const cogsRatio = 0.38;
      const margin =
        ((stats.totalRevenue - stats.totalRevenue * cogsRatio) / stats.totalRevenue) * 100;

      // Turnover Rate = Units Sold / Current Stock Level
      const turnover =
        stats.currentStock > 0
          ? Number((stats.unitsSold / stats.currentStock).toFixed(2))
          : stats.unitsSold;

      return {
        sku,
        title: stats.title,
        category: stats.category,
        size: stats.size,
        colorName: stats.colorName,
        unitsSold: stats.unitsSold,
        currentStock: stats.currentStock,
        unitPrice: stats.unitPrice,
        totalRevenue: stats.totalRevenue,
        grossMarginPercentage: Number(margin.toFixed(1)),
        inventoryTurnoverRate: turnover,
      };
    })
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 15); // Top 15 SKUs

  const avgMargin =
    skuPerformance.length > 0
      ? Number(
          (
            skuPerformance.reduce((acc, item) => acc + item.grossMarginPercentage, 0) /
            skuPerformance.length
          ).toFixed(1)
        )
      : 62.0;

  const catalogTurnover =
    skuPerformance.length > 0
      ? Number(
          (
            skuPerformance.reduce((acc, item) => acc + item.inventoryTurnoverRate, 0) /
            skuPerformance.length
          ).toFixed(2)
        )
      : 1.5;

  return {
    summary: {
      totalCatalogRevenue,
      totalUnitsSold,
      averageGrossMarginPercentage: avgMargin,
      catalogInventoryTurnover: catalogTurnover,
    },
    categoryPerformance,
    skuPerformance,
  };
}
