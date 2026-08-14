import { Router, Request, Response } from "express";

const router = Router();

interface CouponRule {
  couponId: string;
  code: string;
  ruleName: string;
  discountType: "PERCENTAGE" | "FIXED_AMOUNT" | "FREE_SHIPPING";
  discountValue: number;
  minSpendInr: number;
  maxDiscountCapInr?: number;
  usageLimit: number;
  redemptionsCount: number;
  isActive: boolean;
  expiresAt: string;
}

let activeCoupons: CouponRule[] = [
  {
    couponId: "coup-101",
    code: "FESTIVE20",
    ruleName: "Festive Collection 20% Discount",
    discountType: "PERCENTAGE",
    discountValue: 20,
    minSpendInr: 5000,
    maxDiscountCapInr: 2000,
    usageLimit: 1000,
    redemptionsCount: 142,
    isActive: true,
    expiresAt: "2026-12-31T23:59:59.000Z",
  },
  {
    couponId: "coup-102",
    code: "SASSTY500",
    ruleName: "Flat ₹500 Off Order Discount",
    discountType: "FIXED_AMOUNT",
    discountValue: 500,
    minSpendInr: 3000,
    usageLimit: 500,
    redemptionsCount: 88,
    isActive: true,
    expiresAt: "2026-12-31T23:59:59.000Z",
  },
];

// Fetch All Coupons
router.get("/coupons", (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: activeCoupons });
});

// Create New Coupon Rule
router.post("/coupons/create", (req: Request, res: Response) => {
  const {
    code,
    ruleName,
    discountType,
    discountValue,
    minSpendInr,
    maxDiscountCapInr,
    usageLimit,
  } = req.body;

  const newCoupon: CouponRule = {
    couponId: `coup-${Math.floor(100 + Math.random() * 900)}`,
    code: String(code).toUpperCase(),
    ruleName,
    discountType: discountType || "PERCENTAGE",
    discountValue: Number(discountValue) || 10,
    minSpendInr: Number(minSpendInr) || 0,
    maxDiscountCapInr: maxDiscountCapInr ? Number(maxDiscountCapInr) : undefined,
    usageLimit: Number(usageLimit) || 100,
    redemptionsCount: 0,
    isActive: true,
    expiresAt: new Date(Date.now() + 180 * 86400000).toISOString(),
  };

  activeCoupons.unshift(newCoupon);
  res.status(201).json({
    success: true,
    message: `Coupon '${newCoupon.code}' successfully created!`,
    data: newCoupon,
  });
});

// Validate Coupon Code for Storefront Cart
router.post("/coupons/validate", (req: Request, res: Response) => {
  const { code, cartSubtotal } = req.body;
  const match = activeCoupons.find((c) => c.code === String(code).toUpperCase() && c.isActive);

  if (!match) {
    res.status(400).json({
      success: false,
      data: { valid: false, message: "Invalid or expired promo code." },
    });
    return;
  }

  if (cartSubtotal < match.minSpendInr) {
    res.status(400).json({
      success: false,
      data: {
        valid: false,
        message: `Minimum cart spend of ₹${match.minSpendInr.toLocaleString("en-IN")} required for ${match.code}.`,
      },
    });
    return;
  }

  let discountAmount = 0;
  if (match.discountType === "PERCENTAGE") {
    discountAmount = Math.round((cartSubtotal * match.discountValue) / 100);
    if (match.maxDiscountCapInr && discountAmount > match.maxDiscountCapInr) {
      discountAmount = match.maxDiscountCapInr;
    }
  } else if (match.discountType === "FIXED_AMOUNT") {
    discountAmount = match.discountValue;
  }

  res.status(200).json({
    success: true,
    data: {
      valid: true,
      couponId: match.couponId,
      code: match.code,
      discountType: match.discountType,
      discountAmount,
      freeShipping: match.discountType === "FREE_SHIPPING",
      appliedRuleName: match.ruleName,
    },
  });
});

export default router;
