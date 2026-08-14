"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Plus,
  ShoppingBag,
  Check,
  CheckCircle2,
  Tag,
  Loader2,
  RefreshCw,
} from "lucide-react";

interface RecommendedItem {
  id: string;
  sku: string;
  title: string;
  category: string;
  priceInr: number;
  imageUrl: string;
  matchScorePercent: number;
  reason: string;
}

interface CompleteTheLookBundle {
  baseProductId: string;
  baseProductTitle: string;
  baseProductPriceInr: number;
  matchingItems: RecommendedItem[];
  bundleTotalInr: number;
  bundleDiscountPercent: number;
  discountedBundleTotalInr: number;
}

export default function CompleteTheLookWidget({
  productId = "prod-kanjeevaram-gold",
}: {
  productId?: string;
}) {
  const [bundle, setBundle] = useState<CompleteTheLookBundle | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [addedToCart, setAddedToCart] = useState<boolean>(false);

  const fetchBundle = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:4001/api/catalog/complete-the-look?productId=${productId}`
      );
      const json = await res.json();
      if (json.success && json.data) {
        setBundle(json.data);
        // Select all matching items by default
        setSelectedItemIds(json.data.matchingItems.map((i: RecommendedItem) => i.id));
      }
    } catch (err) {
      console.error("Fetch Complete the Look bundle error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBundle();
  }, [productId]);

  const toggleItemSelection = (id: string) => {
    if (selectedItemIds.includes(id)) {
      setSelectedItemIds(selectedItemIds.filter((i) => i !== id));
    } else {
      setSelectedItemIds([...selectedItemIds, id]);
    }
  };

  const handleAddBundleToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  if (loading) {
    return (
      <div className="w-full bg-white border border-[#D4AF37]/30 rounded-3xl p-8 flex flex-col items-center justify-center space-y-3 font-mono">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
        <span className="text-xs font-bold text-slate-700">
          CURATING MATCHING ACCESSORIES & GARMENTS...
        </span>
      </div>
    );
  }

  if (!bundle) return null;

  const activeMatching = bundle.matchingItems.filter((item) => selectedItemIds.includes(item.id));
  const activeMatchingTotal = activeMatching.reduce((acc, item) => acc + item.priceInr, 0);
  const calculatedTotal = bundle.baseProductPriceInr + activeMatchingTotal;
  const isFullBundle = selectedItemIds.length === bundle.matchingItems.length;
  const finalPrice = isFullBundle ? bundle.discountedBundleTotalInr : calculatedTotal;

  return (
    <div className="w-full bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-6 shadow-sm font-sans">
      {/* Widget Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/20 pb-4 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-amber-500 via-[#D4AF37] to-amber-200 rounded-xl text-slate-950 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <Sparkles className="h-5 w-5 font-bold" />
          </div>
          <div>
            <span className="text-[10px] text-[#D4AF37] font-mono font-bold uppercase tracking-widest block">
              AI STYLIST RECOMMENDATION
            </span>
            <h2 className="text-xl font-bold font-serif text-slate-900 uppercase tracking-tight">
              Complete The Look
            </h2>
          </div>
        </div>

        {isFullBundle && (
          <div className="px-3 py-1.5 bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-xl text-xs font-mono font-bold text-slate-900 flex items-center space-x-1.5">
            <Tag className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>BUNDLE DISCOUNTS ACTIVE ({bundle.bundleDiscountPercent}% OFF)</span>
          </div>
        )}
      </div>

      {/* Product Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        {/* Base Garment Card */}
        <div className="p-4 bg-slate-50 border-2 border-[#D4AF37] rounded-2xl space-y-3 relative shadow-sm">
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#D4AF37] text-slate-950 font-bold text-[9px] font-mono rounded">
            THIS ITEM
          </span>
          <div className="h-36 bg-slate-200 rounded-xl overflow-hidden pt-6 flex items-center justify-center">
            <ShoppingBag className="h-10 w-10 text-[#D4AF37]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-900 font-serif line-clamp-1">
              {bundle.baseProductTitle}
            </h4>
            <div className="text-sm font-bold font-mono text-emerald-600">
              ₹{bundle.baseProductPriceInr.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        {/* Plus Sign */}
        <div className="hidden md:flex items-center justify-center">
          <Plus className="h-6 w-6 text-[#D4AF37]" />
        </div>

        {/* Matching Items Grid */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {bundle.matchingItems.map((item) => {
            const isSelected = selectedItemIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => toggleItemSelection(item.id)}
                className={`p-3 rounded-2xl border cursor-pointer transition-all space-y-2 relative ${
                  isSelected
                    ? "bg-white border-[#D4AF37] shadow-md"
                    : "bg-slate-50 border-slate-200 opacity-60 hover:opacity-100"
                }`}
              >
                <div className="absolute top-2 right-2 h-5 w-5 rounded-full border flex items-center justify-center transition-all bg-white border-[#D4AF37]">
                  {isSelected && <Check className="h-3.5 w-3.5 text-[#D4AF37] font-bold" />}
                </div>

                <div className="h-24 bg-slate-100 rounded-lg overflow-hidden flex items-center justify-center">
                  <span className="text-[10px] font-mono font-bold text-[#D4AF37]">
                    {item.category}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <div className="text-[10px] text-[#D4AF37] font-mono font-bold">
                    {item.matchScorePercent}% AI MATCH
                  </div>
                  <h5 className="text-[11px] font-bold text-slate-900 line-clamp-1 font-serif">
                    {item.title}
                  </h5>
                  <div className="text-xs font-bold font-mono text-slate-900">
                    ₹{item.priceInr.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Total & 1-Click Action Footer */}
      <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-5 rounded-2xl">
        <div className="space-y-0.5 font-mono">
          <div className="text-xs text-slate-600">
            Selected Items:{" "}
            <strong className="text-slate-900">{selectedItemIds.length + 1} Products</strong>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-emerald-600 font-mono">
              ₹{finalPrice.toLocaleString("en-IN")}
            </span>
            {isFullBundle && (
              <span className="text-xs text-slate-400 line-through">
                ₹{bundle.bundleTotalInr.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleAddBundleToCart}
          className={`px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 shadow-md ${
            addedToCart
              ? "bg-emerald-600 text-white"
              : "bg-[#D4AF37] hover:bg-amber-400 text-slate-950"
          }`}
        >
          {addedToCart ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              <span>Bundle Added To Cart!</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              <span>Add Complete Look To Bag (₹{finalPrice.toLocaleString("en-IN")})</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
