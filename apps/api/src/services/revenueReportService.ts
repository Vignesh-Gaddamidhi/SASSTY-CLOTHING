import { PrismaClient, TransactionStatus } from "@sassty/database";

const prisma = new PrismaClient();

export async function generateRevenueAndTaxReport(
  tenantId: string,
  period: "daily" | "weekly" | "monthly"
) {
  const transactions = await prisma.transaction.findMany({
    where: { tenantId, status: TransactionStatus.SUCCESS },
    include: { order: true },
  });

  let grossRevenue = 0;
  let totalDiscounts = 0;
  let totalTaxes = 0;

  for (const tx of transactions) {
    grossRevenue += Number(tx.amount);
    if (tx.order) {
      const ord = tx.order as any;
      totalDiscounts += Number(ord.discountTotal || 0);
      totalTaxes += Number(ord.taxAmount || 0);
    }
  }

  const netRevenue = grossRevenue - totalDiscounts;

  return {
    period,
    grossRevenue,
    totalDiscounts,
    netRevenue,
    totalTaxes,
    transactionCount: transactions.length,
  };
}
