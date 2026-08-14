"use client";

import React, { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Zap,
  Loader2,
  Percent,
  Sparkles,
  PieChart,
  Tag,
  ShieldCheck,
} from "lucide-react";

interface AdvisoryResult {
  productTitle: string;
  basePrice: number;
  cogsCost: number;
  recommendedDiscountPercent: number;
  optimizedSalePrice: number;
  projectedVolumeUnits: number;
  projectedGrossMargin: number;
  projectedMarginPercent: number;
  elasticityModel: string;
  merchandiserAdvice: string;
}

export default function AIDynamicPricingStudio() {
  const [basePrice, setBasePrice] = useState<number>(2499);
  const [cogsCost, setCogsCost] = useState<number>(750);
  const [inventoryQty, setInventoryQty] = useState<number>(150);
  const [priceElasticity, setPriceElasticity] = useState<number>(-1.8);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AdvisoryResult | null>(null);

  const handleOptimizePrice = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("http://localhost:4001/api/ai/dynamic-pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          basePrice,
          cogsCost,
          inventoryQty,
          priceElasticity,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResult(json.data);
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
              <DollarSign className="h-4 w-4" />
              <span>Elasticity Modeling & Gross Margin Advisory</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Dynamic Pricing & Discount Optimizer
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Tag className="h-4 w-4 text-indigo-400" />
              <span>Product Cost & Inventory Inputs</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Retail Base Price (₹)
                </label>
                <input
                  type="number"
                  value={basePrice}
                  onChange={(e) => setBasePrice(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  COGS Unit Cost (₹)
                </label>
                <input
                  type="number"
                  value={cogsCost}
                  onChange={(e) => setCogsCost(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Target Clearance Units
                </label>
                <input
                  type="number"
                  value={inventoryQty}
                  onChange={(e) => setInventoryQty(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Price Elasticity coefficient ({priceElasticity})
                </label>
                <input
                  type="range"
                  min="-3.0"
                  max="-0.5"
                  step="0.1"
                  value={priceElasticity}
                  onChange={(e) => setPriceElasticity(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <button
                onClick={handleOptimizePrice}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Calculate Optimal Flash Discount</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Gross Margin Optimization Output</span>
            </h2>

            {!result ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <PieChart className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Enter base price & COGS to calculate margin-maximizing flash sale price
                </span>
              </div>
            ) : (
              <div className="space-y-5 font-sans text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Recommended Discount
                    </span>
                    <span className="text-3xl font-bold text-amber-400 font-mono">
                      {result.recommendedDiscountPercent}% OFF
                    </span>
                    <span className="text-[10px] text-emerald-400 block font-mono">
                      Sale Price: ₹{result.optimizedSalePrice}
                    </span>
                  </div>

                  <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Projected Daily Margin
                    </span>
                    <span className="text-3xl font-bold text-emerald-400 font-mono">
                      ₹{result.projectedGrossMargin.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-mono">
                      Margin Rate: {result.projectedMarginPercent}%
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2 text-slate-200 leading-relaxed font-sans">
                  <div className="font-bold text-white flex items-center gap-1.5 text-xs">
                    <ShieldCheck className="h-4 w-4 text-indigo-400" />
                    <span>Merchandising Advisory Strategy</span>
                  </div>
                  <p>{result.merchandiserAdvice}</p>
                </div>

                <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-300 font-mono text-[11px]">
                  Model Detail: {result.elasticityModel}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
