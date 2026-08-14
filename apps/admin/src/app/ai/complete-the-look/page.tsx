"use client";

import React, { useState } from "react";
import { Sparkles, Zap, Loader2, RefreshCw, Tag, Layers, ShoppingBag } from "lucide-react";

interface BundleData {
  outfitName: string;
  stylingNote: string;
  bundleTotalPrice: number;
  bundleDiscountedPrice: number;
  bundleSavings: number;
  complementaryProducts: Array<{
    id: string;
    title: string;
    sku: string;
    category: string;
    price: number;
    pairingReason: string;
    compatibilityScore: number;
  }>;
}

export default function AICompleteTheLookStudio() {
  const [productId, setProductId] = useState<string>("p1");
  const [loading, setLoading] = useState<boolean>(false);
  const [bundle, setBundle] = useState<BundleData | null>(null);

  const handleGenerateBundle = async () => {
    setLoading(true);
    setBundle(null);
    try {
      const res = await fetch("http://localhost:4001/api/ai/complete-the-look", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          productId,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setBundle(json.data);
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="h-4 w-4" />
              <span>Outfit Bundle Cross-Selling Engine</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              "Complete the Look" Recommendation AI
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Tag className="h-4 w-4 text-indigo-400" />
              <span>Target Anchor Product</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Anchor Item ID
                </label>
                <input
                  type="text"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <button
                onClick={handleGenerateBundle}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Generate Complementary Outfit</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Bundle Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Layers className="h-4 w-4 text-emerald-400" />
              <span>Generated Outfit Bundle Package</span>
            </h2>

            {!bundle ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <ShoppingBag className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Click 'Generate Complementary Outfit' to preview bundle recommendations
                </span>
              </div>
            ) : (
              <div className="space-y-4 text-xs font-sans">
                <div className="font-bold text-white text-base">{bundle.outfitName}</div>
                <p className="text-slate-300">{bundle.stylingNote}</p>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                    Curated Pairings:
                  </span>
                  {bundle.complementaryProducts.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-[#0f172a] border border-slate-700/80 rounded-xl space-y-1 font-mono"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white font-sans">{item.title}</span>
                        <span className="text-emerald-400 font-bold">
                          {item.compatibilityScore}% Synergy
                        </span>
                      </div>
                      <div className="text-[11px] text-amber-400 font-bold">
                        ₹{item.price.toLocaleString("en-IN")}
                      </div>
                      <p className="text-[10px] text-slate-400 font-sans">{item.pairingReason}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex justify-between items-center font-mono text-sm pt-3">
                  <span>Bundle Special Price (15% Off)</span>
                  <span className="text-emerald-400 font-bold text-base">
                    ₹{bundle.bundleDiscountedPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
