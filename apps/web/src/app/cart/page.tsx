"use client";

import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import {
  Tag,
  AlertCircle,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function StorefrontCartPage() {
  const router = useRouter();
  const {
    cartItems,
    appliedCoupon,
    couponError,
    isValidatingCoupon,
    subtotal,
    discountTotal,
    effectiveShippingFee,
    taxAmount,
    grandTotal,
    updateQuantity,
    removeItem,
    applyCouponCode,
    removeCouponCode,
  } = useCart();

  const [couponInput, setCouponInput] = useState<string>("");

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const success = await applyCouponCode(couponInput);
    if (success) {
      setCouponInput("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 sm:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-200 pb-5 flex justify-between items-end">
          <div>
            <div className="flex items-center space-x-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-1 font-mono">
              <Sparkles className="h-4 w-4" />
              <span>SASSTY MENSWEAR SHOPPING BAG</span>
            </div>
            <h1 className="text-3xl font-bold font-serif uppercase tracking-tight text-slate-900">
              Shopping Cart ({cartItems.reduce((a, b) => a + b.quantity, 0)})
            </h1>
          </div>
          <Link
            href="/collections/men"
            className="text-xs font-bold font-mono text-[#D4AF37] hover:underline uppercase"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items List (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4 shadow-sm font-mono">
                <ShoppingBag className="h-12 w-12 text-[#D4AF37] mx-auto" />
                <p className="text-slate-600 text-sm font-bold">
                  Your shopping bag is currently empty.
                </p>
                <Link
                  href="/collections/men"
                  className="inline-block bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase px-6 py-3 rounded-xl transition-all"
                >
                  Explore Men's Collection
                </Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.variantId}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex gap-4 sm:gap-6 items-center transition-all hover:border-[#D4AF37]/50 shadow-sm"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl bg-slate-100 border border-slate-200 flex-shrink-0"
                    />
                  )}

                  <div className="flex-1 space-y-2 font-sans">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-bold font-serif text-slate-900 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 font-mono">
                          Size: <span className="text-slate-900 font-bold">{item.size}</span> |
                          Color: <span className="text-slate-900 font-bold">{item.colorName}</span>
                        </p>
                      </div>

                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                        title="Remove Item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2 bg-slate-100 border border-slate-200 rounded-xl p-1 font-mono">
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          className="p-1 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-bold px-2 text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          className="p-1 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right font-mono">
                        <div className="text-sm font-bold text-emerald-600">
                          ₹{(item.unitPrice * item.quantity).toLocaleString("en-IN")}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          ₹{item.unitPrice.toLocaleString("en-IN")} each
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right: Order Summary & Coupon Integration (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 font-sans">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-3 font-mono">
                Order Financial Summary
              </h2>

              {/* Coupon Application Box */}
              <div className="space-y-3 font-mono">
                <label className="text-[11px] font-bold uppercase text-slate-500 block tracking-wider">
                  Promo / Coupon Code
                </label>

                {appliedCoupon ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2.5">
                      <Tag className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <div>
                        <span className="font-bold text-emerald-700 text-sm block">
                          {appliedCoupon.code}
                        </span>
                        <span className="text-[10px] text-slate-600 font-sans block">
                          {appliedCoupon.appliedRuleName} (-₹{appliedCoupon.discountAmount})
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={removeCouponCode}
                      className="p-1 hover:bg-red-100 text-slate-500 hover:text-red-500 rounded-lg transition-colors"
                      title="Remove Coupon"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Enter Promo Code (e.g. MENSWEAR10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        className="w-full bg-slate-50 border border-slate-300 focus:border-[#D4AF37] px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase text-slate-900 tracking-wider focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isValidatingCoupon || !couponInput.trim()}
                      className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs uppercase px-4 py-2.5 rounded-xl transition-all flex items-center justify-center min-w-[80px]"
                    >
                      {isValidatingCoupon ? (
                        <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
                      ) : (
                        <span>Apply</span>
                      )}
                    </button>
                  </form>
                )}

                {couponError && (
                  <div className="bg-red-50 border border-red-200 p-3 rounded-xl text-xs text-red-600 flex items-center space-x-2 font-sans">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{couponError}</span>
                  </div>
                )}
              </div>

              {/* Price Calculation Line Items */}
              <div className="space-y-3 font-mono text-xs pt-3 border-t border-slate-200">
                <div className="flex justify-between text-slate-600">
                  <span>Bag Subtotal</span>
                  <span className="text-slate-900 font-bold">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon Savings ({appliedCoupon.code})</span>
                    <span className="font-bold">-₹{discountTotal.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600">
                  <span>Express Shipping</span>
                  {effectiveShippingFee === 0 ? (
                    <span className="text-emerald-600 font-bold uppercase text-[10px] bg-emerald-100 px-2 py-0.5 rounded">
                      FREE
                    </span>
                  ) : (
                    <span className="text-slate-900">
                      ₹{effectiveShippingFee.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Estimated GST (18%)</span>
                  <span className="text-slate-900">₹{taxAmount.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-3 border-t border-slate-200">
                  <span>Grand Total</span>
                  <span className="text-emerald-600">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <button
                disabled={cartItems.length === 0}
                onClick={() => router.push("/checkout")}
                className="w-full bg-[#D4AF37] hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs uppercase tracking-wider py-4 rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-500 font-semibold uppercase font-mono">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>SBI Direct Wire & 256-Bit Encrypted Gateway</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
