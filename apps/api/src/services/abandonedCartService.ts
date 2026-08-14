import { PrismaClient, DiscountType } from "@sassty/database";

const prisma = new PrismaClient();

export interface AbandonedCartScanResult {
  detectedCount: number;
  recoveryEmailsSent: number;
  recoveredCarts: Array<{
    cartId: string;
    userId: string;
    userEmail: string;
    subtotal: number;
    recoveryCoupon: string;
    recoveryUrl: string;
  }>;
}

/**
 * Scans for uncompleted orders/carts idle for over 2 hours and generates recovery offers.
 */
export async function processAbandonedCarts(tenantId: string): Promise<AbandonedCartScanResult> {
  const twoHoursAgo = new Date();
  twoHoursAgo.setHours(twoHoursAgo.getHours() - 2);

  // Query pending orders created/updated > 2 hours ago
  const abandonedOrders = await prisma.order.findMany({
    where: {
      tenantId,
      status: "PENDING",
      paymentStatus: "PENDING",
      updatedAt: { lte: twoHoursAgo },
      userId: { not: null },
    },
    include: {
      user: {
        select: { id: true, email: true, fullName: true },
      },
      items: true,
    },
    take: 20,
  });

  const recoveredCarts: AbandonedCartScanResult["recoveredCarts"] = [];

  for (const order of abandonedOrders) {
    if (!order.user) continue;

    // Generate clean single-use 10% Recovery Coupon
    const recoveryCode = `SAVE10-${order.id.slice(0, 5).toUpperCase()}`;

    // Ensure or create discount rule
    let rule = await prisma.discountRule.findFirst({
      where: { tenantId, name: "Abandoned Cart 10% Recovery" },
    });

    if (!rule) {
      rule = await prisma.discountRule.create({
        data: {
          tenantId,
          name: "Abandoned Cart 10% Recovery",
          discountType: DiscountType.PERCENTAGE,
          value: 10,
          usageLimitPerUser: 1,
          isActive: true,
        },
      });
    }

    // Upsert single-use coupon
    await prisma.coupon.upsert({
      where: { code: recoveryCode },
      update: {},
      create: {
        tenantId,
        discountRuleId: rule.id,
        code: recoveryCode,
        isSingleUse: true,
        isActive: true,
      },
    });

    const recoveryUrl = `http://localhost:3000/checkout?cartId=${order.id}&coupon=${recoveryCode}`;

    recoveredCarts.push({
      cartId: order.id,
      userId: order.user.id,
      userEmail: order.user.email,
      subtotal: Number(order.subtotal),
      recoveryCoupon: recoveryCode,
      recoveryUrl,
    });
  }

  return {
    detectedCount: abandonedOrders.length,
    recoveryEmailsSent: recoveredCarts.length,
    recoveredCarts,
  };
}
