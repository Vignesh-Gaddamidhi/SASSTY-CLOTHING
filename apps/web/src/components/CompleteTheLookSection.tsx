"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function CompleteTheLookSection({ productId }: { productId?: string }) {
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);
  const [crossSellItems, setCrossSellItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchCrossSells = async () => {
      try {
        const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          // Find the active product or grab the top 2 items for bundling
          const items = json.data.slice(0, 2);
          setCrossSellItems(items);
        }
      } catch (err) {
        console.error("Error fetching cross-sell items:", err);
      }
    };
    fetchCrossSells();
  }, [productId]);

  const totalBundlePrice = crossSellItems.reduce((acc, item) => acc + (item.price || 0), 0);
  const discountedPrice = Math.round(totalBundlePrice * 0.85);

  const handleAddBundle = () => {
    crossSellItems.forEach((item) => {
      addItem({
        productId: item.id,
        title: item.title,
        slug: item.id,
        price: item.price,
        size: "L",
        color: "Standard",
        image: item.image,
        quantity: 1,
      });
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  if (crossSellItems.length === 0) return null;

  return (
    <div className="w-full bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-6 shadow-sm font-sans">
      <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-[#D4AF37]" />
          <h3 className="text-lg font-bold font-serif uppercase tracking-tight">
            COMPLETE THE LOOK — CURATED MENSWEAR OUTFIT
          </h3>
        </div>
        <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] font-mono text-[10px] font-bold rounded-xl">
          SAVE 15% ON BUNDLE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center font-mono">
        {crossSellItems.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-40 w-full object-cover rounded-xl bg-slate-200"
            />
            <h4 className="text-xs font-bold text-slate-900 font-sans line-clamp-1">
              {item.title}
            </h4>
            <div className="text-emerald-600 font-bold text-xs">
              ₹{item.price?.toLocaleString("en-IN")}
            </div>
          </div>
        ))}

        <div className="p-6 bg-slate-900 text-white rounded-2xl space-y-4 text-center">
          <div className="space-y-1 font-mono">
            <span className="text-[10px] text-amber-400 block font-bold">
              MENSWEAR BUNDLE TOTAL
            </span>
            <div className="text-2xl font-bold text-emerald-400">
              ₹{discountedPrice.toLocaleString("en-IN")}
            </div>
            <span className="text-[10px] text-slate-400 line-through">
              ₹{totalBundlePrice.toLocaleString("en-IN")}
            </span>
          </div>

          <button
            onClick={handleAddBundle}
            className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
              added ? "bg-emerald-600 text-white" : "bg-[#D4AF37] hover:bg-amber-400 text-slate-950"
            }`}
          >
            {added ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Bundle Added To Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>Add Entire Outfit Bundle</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
