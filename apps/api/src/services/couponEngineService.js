"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAndCalculateCoupon = validateAndCalculateCoupon;
exports.createCouponRule = createCouponRule;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Validates a coupon code against minimum thresholds, expiration dates, and user limits,
 * then computes precise discount allocations.
 */
async function validateAndCalculateCoupon(input) {
    const { tenantId, userId, code, cartSubtotal, cartItems, shippingFee = 0 } = input;
    const cleanCode = code.trim().toUpperCase();
    // 1. Fetch Coupon and related DiscountRule
    const coupon = await prisma.coupon.findFirst({
        where: {
            tenantId,
            code: cleanCode,
            isActive: true,
        },
        include: {
            discountRule: true,
        },
    });
    if (!coupon) {
        return {
            valid: false,
            discountAmount: 0,
            newSubtotal: cartSubtotal,
            newShippingFee: shippingFee,
            freeShipping: false,
            message: `Coupon code '${cleanCode}' is invalid or inactive.`,
        };
    }
    const rule = coupon.discountRule;
    const now = new Date();
    // 2. Check Rule Active Status and Time Windows
    if (!rule.isActive) {
        return {
            valid: false,
            discountAmount: 0,
            newSubtotal: cartSubtotal,
            newShippingFee: shippingFee,
            freeShipping: false,
            message: "This promotion is currently disabled.",
        };
    }
    if (rule.startsAt && now < new Date(rule.startsAt)) {
        return {
            valid: false,
            discountAmount: 0,
            newSubtotal: cartSubtotal,
            newShippingFee: shippingFee,
            freeShipping: false,
            message: "This coupon promotion has not started yet.",
        };
    }
    if (rule.endsAt && now > new Date(rule.endsAt)) {
        return {
            valid: false,
            discountAmount: 0,
            newSubtotal: cartSubtotal,
            newShippingFee: shippingFee,
            freeShipping: false,
            message: "This coupon code has expired.",
        };
    }
    // 3. Minimum Order Threshold Validation
    const minSpend = rule.minOrderValue ? Number(rule.minOrderValue) : 0;
    if (cartSubtotal < minSpend) {
        return {
            valid: false,
            discountAmount: 0,
            newSubtotal: cartSubtotal,
            newShippingFee: shippingFee,
            freeShipping: false,
            message: `Minimum order value of ₹${minSpend} required for this coupon.`,
        };
    }
    // 4. Global Usage Limit Check
    if (rule.usageLimitGlobal && rule.usageCount >= rule.usageLimitGlobal) {
        return {
            valid: false,
            discountAmount: 0,
            newSubtotal: cartSubtotal,
            newShippingFee: shippingFee,
            freeShipping: false,
            message: "This coupon has reached its maximum global usage limit.",
        };
    }
    // 5. Per-User Usage Limit Check
    if (userId && rule.usageLimitPerUser) {
        const userRedemptions = await prisma.couponRedemption.count({
            where: {
                couponId: coupon.id,
                userId,
            },
        });
        if (userRedemptions >= rule.usageLimitPerUser) {
            return {
                valid: false,
                discountAmount: 0,
                newSubtotal: cartSubtotal,
                newShippingFee: shippingFee,
                freeShipping: false,
                message: "You have reached the maximum redemption limit for this coupon.",
            };
        }
    }
    // 6. Calculate Discount Amount based on Rule Type
    let discountAmount = 0;
    let freeShipping = false;
    let computedShippingFee = shippingFee;
    const rawRuleValue = Number(rule.value);
    switch (rule.discountType) {
        case database_1.DiscountType.PERCENTAGE: {
            // Percentage off cart subtotal
            discountAmount = (cartSubtotal * rawRuleValue) / 100;
            if (rule.maxDiscountAmount) {
                const maxCap = Number(rule.maxDiscountAmount);
                if (discountAmount > maxCap) {
                    discountAmount = maxCap;
                }
            }
            break;
        }
        case database_1.DiscountType.FIXED_AMOUNT: {
            // Flat value off
            discountAmount = Math.min(rawRuleValue, cartSubtotal);
            break;
        }
        case database_1.DiscountType.BUY_X_GET_Y: {
            // BOGO: Every 2nd item (cheapest or equal) gets 100% discount
            const sortedItems = [];
            cartItems.forEach((item) => {
                for (let i = 0; i < item.quantity; i++) {
                    sortedItems.push({ unitPrice: item.unitPrice });
                }
            });
            // Sort items by price ascending
            sortedItems.sort((a, b) => a.unitPrice - b.unitPrice);
            const totalQuantity = sortedItems.length;
            const bogoPairs = Math.floor(totalQuantity / 2);
            for (let i = 0; i < bogoPairs; i++) {
                discountAmount += sortedItems[i].unitPrice;
            }
            break;
        }
        case database_1.DiscountType.FREE_SHIPPING: {
            freeShipping = true;
            computedShippingFee = 0;
            discountAmount = shippingFee;
            break;
        }
        default:
            discountAmount = 0;
    }
    // Ensure discount does not exceed subtotal
    discountAmount = Math.round(Math.min(discountAmount, cartSubtotal) * 100) / 100;
    const newSubtotal = Math.max(0, cartSubtotal - discountAmount);
    return {
        valid: true,
        couponId: coupon.id,
        code: coupon.code,
        discountType: rule.discountType,
        discountAmount,
        newSubtotal,
        newShippingFee: computedShippingFee,
        freeShipping,
        appliedRuleName: rule.name,
        message: `Coupon '${coupon.code}' applied successfully! You save ₹${discountAmount}.`,
    };
}
/**
 * Creates a new Discount Rule and corresponding Coupon Code.
 */
async function createCouponRule(input) {
    const cleanCode = input.code.trim().toUpperCase();
    return await prisma.$transaction(async (tx) => {
        const discountRule = await tx.discountRule.create({
            data: {
                tenantId: input.tenantId,
                name: input.name,
                discountType: input.discountType,
                value: input.value,
                minOrderValue: input.minOrderValue,
                maxDiscountAmount: input.maxDiscountAmount,
                usageLimitGlobal: input.usageLimitGlobal,
                usageLimitPerUser: input.usageLimitPerUser ?? 1,
                startsAt: input.startsAt ?? new Date(),
                endsAt: input.endsAt,
                isActive: true,
            },
        });
        const coupon = await tx.coupon.create({
            data: {
                tenantId: input.tenantId,
                discountRuleId: discountRule.id,
                code: cleanCode,
                isActive: true,
            },
        });
        return {
            discountRule,
            coupon,
        };
    });
}
