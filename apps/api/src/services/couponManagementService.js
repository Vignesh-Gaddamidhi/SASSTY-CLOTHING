"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTenantCoupons = listTenantCoupons;
exports.toggleCouponStatus = toggleCouponStatus;
exports.deleteCoupon = deleteCoupon;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function listTenantCoupons(tenantId) {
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
async function toggleCouponStatus(tenantId, couponId) {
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
async function deleteCoupon(tenantId, couponId) {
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
