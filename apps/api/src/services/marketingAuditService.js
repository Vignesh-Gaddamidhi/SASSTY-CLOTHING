"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runMarketingEngineAudit = runMarketingEngineAudit;
const database_1 = require("@sassty/database");
const couponEngineService_1 = require("./couponEngineService");
const abandonedCartService_1 = require("./abandonedCartService");
const webPushService_1 = require("./webPushService");
const prisma = new database_1.PrismaClient();
async function runMarketingEngineAudit(tenantId) {
    const results = [];
    // Check 1: Coupon & Discount Rule Engine
    const couponStartTime = Date.now();
    try {
        const testCalc = await (0, couponEngineService_1.validateAndCalculateCoupon)({
            tenantId,
            code: "FESTIVE20",
            cartSubtotal: 1000,
            shippingFee: 50,
            cartItems: [],
        });
        results.push({
            module: "Coupon Rule Engine",
            status: testCalc.valid ? "PASSED" : "WARNING",
            latencyMs: Date.now() - couponStartTime,
            details: testCalc.valid
                ? `Successfully calculated discount of ₹${testCalc.discountAmount} on ₹1000 subtotal.`
                : `Coupon validation returned invalid: ${testCalc.message || "Unknown rule limitation"}`,
            metadata: { calculatedDiscount: testCalc.discountAmount },
        });
    }
    catch (err) {
        results.push({
            module: "Coupon Rule Engine",
            status: "FAILED",
            latencyMs: Date.now() - couponStartTime,
            details: `Execution error: ${err.message}`,
        });
    }
    // Check 2: Flash Sale Inventory Lock-Ins
    const flashSaleStartTime = Date.now();
    try {
        const activeFlashSales = await prisma.flashSale.findMany({
            where: { tenantId, isActive: true },
            include: { items: true },
        });
        const totalFlashItems = activeFlashSales.reduce((acc, sale) => acc + sale.items.length, 0);
        results.push({
            module: "Flash Sale Inventory Engine",
            status: "PASSED",
            latencyMs: Date.now() - flashSaleStartTime,
            details: `Active Flash Sale Campaigns: ${activeFlashSales.length}. Total Inventory Lock-in items: ${totalFlashItems}.`,
            metadata: { activeCampaigns: activeFlashSales.length, totalLockedItems: totalFlashItems },
        });
    }
    catch (err) {
        results.push({
            module: "Flash Sale Inventory Engine",
            status: "FAILED",
            latencyMs: Date.now() - flashSaleStartTime,
            details: `Failed to query flash sale inventory: ${err.message}`,
        });
    }
    // Check 3: Automated Cart Abandonment Workflows
    const abandonmentStartTime = Date.now();
    try {
        const scan = await (0, abandonedCartService_1.processAbandonedCarts)(tenantId);
        results.push({
            module: "Cart Abandonment Recovery",
            status: "PASSED",
            latencyMs: Date.now() - abandonmentStartTime,
            details: `Scanned DB cleanly. Detected ${scan.detectedCount} uncompleted carts older than 2 hours.`,
            metadata: { detectedCarts: scan.detectedCount, recoveryIssued: scan.recoveryEmailsSent },
        });
    }
    catch (err) {
        results.push({
            module: "Cart Abandonment Recovery",
            status: "FAILED",
            latencyMs: Date.now() - abandonmentStartTime,
            details: `Cart recovery scan failed: ${err.message}`,
        });
    }
    // Check 4: Gift Card Redemption & Ledger Integrity
    const giftCardStartTime = Date.now();
    try {
        const giftCards = await prisma.giftCard.findMany({
            where: { tenantId, status: database_1.GiftCardStatus.ACTIVE },
        });
        results.push({
            module: "Gift Card & Voucher Ledger",
            status: "PASSED",
            latencyMs: Date.now() - giftCardStartTime,
            details: `Found ${giftCards.length} active redeemable gift cards ready for checkout redemption.`,
            metadata: { activeGiftCards: giftCards.length },
        });
    }
    catch (err) {
        results.push({
            module: "Gift Card & Voucher Ledger",
            status: "FAILED",
            latencyMs: Date.now() - giftCardStartTime,
            details: `Gift card database check failed: ${err.message}`,
        });
    }
    // Check 5: Web Push Notification Dispatcher
    const webPushStartTime = Date.now();
    try {
        const pushCount = await (0, webPushService_1.getPushSubscriberCount)(tenantId);
        results.push({
            module: "Web Push Notification Service",
            status: "PASSED",
            latencyMs: Date.now() - webPushStartTime,
            details: `VAPID / Browser Push endpoints active. Total registered subscribers: ${pushCount}.`,
            metadata: { totalSubscribers: pushCount },
        });
    }
    catch (err) {
        results.push({
            module: "Web Push Notification Service",
            status: "FAILED",
            latencyMs: Date.now() - webPushStartTime,
            details: `Push subscription check failed: ${err.message}`,
        });
    }
    const checksPassed = results.filter((r) => r.status === "PASSED").length;
    const overallStatus = checksPassed === results.length ? "HEALTHY" : checksPassed >= 3 ? "DEGRADED" : "CRITICAL";
    return {
        timestamp: new Date().toISOString(),
        overallStatus,
        checksPassed,
        checksTotal: results.length,
        results,
    };
}
