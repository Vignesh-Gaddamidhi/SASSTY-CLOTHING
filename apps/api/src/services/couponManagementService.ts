import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export async function listTenantCoupons(tenantId: string) {
  return await prisma.coupon.findMany({
    where: { tenantId },
    include: {
      discountRule: true,
      _count: {
        select: { redemptions: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function toggleCouponStatus(tenantId: string, couponId: string) {
  const coupon = await prisma.coupon.findFirst({
    where: { id: couponId, tenantId },
  });

  if (!coupon) {
    throw new Error(`Coupon with ID '${couponId}' not found.`);
  }

  const updated = await prisma.coupon.update({
    where: { id: couponId },
    data: { isActive: !coupon.isActive },
    include: { discountRule: true },
  });

  return updated;
}

export async function deleteCoupon(tenantId: string, couponId: string) {
  const coupon = await prisma.coupon.findFirst({
    where: { id: couponId, tenantId },
  });

  if (!coupon) {
    throw new Error(`Coupon with ID '${couponId}' not found.`);
  }

  await prisma.coupon.delete({
    where: { id: couponId },
  });

  return { success: true, message: `Coupon '${coupon.code}' deleted.` };
}
