import { Router, Request, Response } from "express";

const router = Router();

// --- COUPON TYPES & STORE ---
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

// --- POPUP CAMPAIGN TYPES & STORE ---
interface PopupCampaign {
  id: string;
  title: string;
  type: "ANNOUNCEMENT_BAR" | "EXIT_INTENT_MODAL" | "NEWSLETTER_MODAL" | "SLIDE_IN_BANNER";
  headline?: string;
  bodyText?: string;
  ctaText?: string;
  ctaUrl?: string;
  couponCode?: string;
  backgroundColor: string;
  textColor: string;
  delaySeconds: number;
  triggerOnExit: boolean;
  isActive: boolean;
}

let activePopups: PopupCampaign[] = [
  {
    id: "pop-001",
    title: "Festive Season Exit-Intent Discount",
    type: "EXIT_INTENT_MODAL",
    headline: "Wait! Don't leave without 20% Off",
    bodyText: "Use code FESTIVE20 at checkout on orders over ₹5,000.",
    ctaText: "Claim 20% Discount",
    ctaUrl: "/collections/tees",
    couponCode: "FESTIVE20",
    backgroundColor: "#4f46e5",
    textColor: "#ffffff",
    delaySeconds: 0,
    triggerOnExit: true,
    isActive: true,
  },
  {
    id: "pop-002",
    title: "Worldwide Shipping Header Banner",
    type: "ANNOUNCEMENT_BAR",
    headline: "Complimentary Express Worldwide Shipping Over ₹5,000",
    ctaText: "Shop New Arrivals",
    ctaUrl: "/collections/men",
    backgroundColor: "#0f172a",
    textColor: "#D4AF37",
    delaySeconds: 0,
    triggerOnExit: false,
    isActive: true,
  },
];

// ==========================================
// 1. COUPON ROUTES
// ==========================================

router.get("/coupons", (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: activeCoupons });
});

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

// ==========================================
// 2. POPUP CAMPAIGN ROUTES
// ==========================================

// Get All Popups
router.get("/popups", (req: Request, res: Response) => {
  res.status(200).json({ success: true, count: activePopups.length, data: activePopups });
});

// Create New Popup
router.post("/popups/create", (req: Request, res: Response) => {
  const {
    title,
    type,
    headline,
    bodyText,
    ctaText,
    ctaUrl,
    couponCode,
    backgroundColor,
    textColor,
    delaySeconds,
    triggerOnExit,
  } = req.body;

  if (!title) {
    res.status(400).json({ success: false, error: "Campaign title is required." });
    return;
  }

  const newPopup: PopupCampaign = {
    id: `pop-${Date.now()}`,
    title,
    type: type || "ANNOUNCEMENT_BAR",
    headline,
    bodyText,
    ctaText: ctaText || "Shop Now",
    ctaUrl: ctaUrl || "/collections",
    couponCode: couponCode ? String(couponCode).toUpperCase() : undefined,
    backgroundColor: backgroundColor || "#4f46e5",
    textColor: textColor || "#ffffff",
    delaySeconds: Number(delaySeconds) || 0,
    triggerOnExit: Boolean(triggerOnExit),
    isActive: true,
  };

  activePopups.unshift(newPopup);
  res.status(201).json({
    success: true,
    message: "Pop-up campaign successfully published!",
    data: newPopup,
  });
});

// Toggle Active/Pause Status
router.patch("/popups/:id/toggle", (req: Request, res: Response) => {
  const { id } = req.params;
  const match = activePopups.find((p) => p.id === id);

  if (!match) {
    res.status(404).json({ success: false, error: "Campaign not found." });
    return;
  }

  match.isActive = !match.isActive;
  res.status(200).json({
    success: true,
    message: `Campaign '${match.title}' is now ${match.isActive ? "Active" : "Paused"}.`,
    data: match,
  });
});

// Delete Popup
router.delete("/popups/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  activePopups = activePopups.filter((p) => p.id !== id);
  res.status(200).json({
    success: true,
    message: "Pop-up campaign deleted successfully.",
  });
});

export default router;
