"use client";

import React, { createContext, useContext, useState } from "react";
import { useCartStore, CartItem as ZustandCartItem } from "@/store/useCartStore";

export interface CartItem {
  productId: string;
  variantId: string;
  title: string;
  size: string;
  colorName: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
}

export interface AppliedCoupon {
  couponId: string;
  code: string;
  discountType: "PERCENTAGE" | "FIXED_AMOUNT" | "BUY_X_GET_Y" | "FREE_SHIPPING";
  discountAmount: number;
  freeShipping: boolean;
  appliedRuleName: string;
}

interface CartContextType {
  cartItems: CartItem[];
  shippingFee: number;
  appliedCoupon: AppliedCoupon | null;
  couponError: string | null;
  isValidatingCoupon: boolean;

  subtotal: number;
  discountTotal: number;
  effectiveShippingFee: number;
  taxAmount: number;
  grandTotal: number;

  addItem: (item: CartItem) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  applyCouponCode: (code: string) => Promise<boolean>;
  removeCouponCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    items,
    addItem: zustandAdd,
    removeItem: zustandRemove,
    updateQuantity: zustandUpdate,
    getSubtotal,
  } = useCartStore();

  const [shippingFee] = useState<number>(150.0);
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isValidatingCoupon, setIsValidatingCoupon] = useState<boolean>(false);

  const cartItems: CartItem[] = items.map((i) => ({
    productId: i.productId,
    variantId: i.id,
    title: i.title,
    size: i.size,
    colorName: i.color,
    unitPrice: i.price,
    quantity: i.quantity,
    imageUrl: i.image,
  }));

  const subtotal = getSubtotal();
  const discountTotal = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const freeShipping = appliedCoupon ? appliedCoupon.freeShipping : false;
  const effectiveShippingFee = freeShipping || subtotal > 5000 || subtotal === 0 ? 0 : shippingFee;

  const taxableAmount = Math.max(0, subtotal - discountTotal);
  const taxAmount = Math.round(taxableAmount * 0.18 * 100) / 100;
  const grandTotal = Math.round((taxableAmount + effectiveShippingFee + taxAmount) * 100) / 100;

  const applyCouponCode = async (code: string): Promise<boolean> => {
    setIsValidatingCoupon(true);
    setCouponError(null);

    try {
      const res = await fetch("http://localhost:4001/api/marketing/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          code,
          cartSubtotal: subtotal,
          shippingFee,
          cartItems,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success || !json.data?.valid) {
        const errorMsg = json.data?.message || json.error || "Invalid promo coupon code.";
        setCouponError(errorMsg);
        setAppliedCoupon(null);
        return false;
      }

      const data = json.data;
      setAppliedCoupon({
        couponId: data.couponId,
        code: data.code,
        discountType: data.discountType,
        discountAmount: data.discountAmount,
        freeShipping: data.freeShipping,
        appliedRuleName: data.appliedRuleName || "Promo Coupon",
      });
      return true;
    } catch {
      setCouponError("Unable to reach promotion server.");
      return false;
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  const removeCouponCode = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const addItem = (item: CartItem) => {
    zustandAdd({
      productId: item.productId,
      title: item.title,
      slug: item.productId,
      price: item.unitPrice,
      size: item.size,
      color: item.colorName,
      image:
        item.imageUrl || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80",
      quantity: item.quantity,
    });
  };

  const removeItem = (variantId: string) => {
    zustandRemove(variantId);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    zustandUpdate(variantId, quantity);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        shippingFee,
        appliedCoupon,
        couponError,
        isValidatingCoupon,
        subtotal,
        discountTotal,
        effectiveShippingFee,
        taxAmount,
        grandTotal,
        addItem,
        removeItem,
        updateQuantity,
        applyCouponCode,
        removeCouponCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
