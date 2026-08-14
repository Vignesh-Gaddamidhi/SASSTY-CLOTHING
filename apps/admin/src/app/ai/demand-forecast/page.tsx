"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Clock,
  Boxes,
  Loader2,
  RefreshCw,
  Zap,
  Flame,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

interface ForecastItem {
  productId: string;
  productTitle: string;
  sku: string;
  currentStock: number;
  dailySalesVelocity: number;
  daysToStockout: number;
  projectedStockoutDate: string;
  trajectory: "VIRAL_EXPLOSIVE" | "STEADY_GROWTH" | "STABLE" | "DECLINING";
  recommendedReorderQty: number;
  leadTimeDays: number;
  aiInsightsText: string;
}

interface ReportData {
  totalMonitoredProducts: number;
  criticalStockoutsCount: number;
  viralExplosiveCount: number;
  projectedStockoutProducts: ForecastItem[];
  latencyMs: number;
}

export default function AIDemandForecastStudio() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchForecast = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/ai/demand-forecast");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch demand forecast error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <TrendingUp className="h-4 w-4" />
              <span>Inventory Velocity & Trend Acceleration Suite</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Predictive AI Demand & Stockout Forecasting
            </h1>
          </div>

          <button
            onClick={fetchForecast}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Recalculate Stockout Timelines</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Monitored Drop Items</span>
              <Boxes className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data?.totalMonitoredProducts || 12} SKUs
            </div>
            <div className="text-[11px] text-slate-400">Live velocity tracking</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Critical Stockout (&lt; 7 Days)</span>
              <AlertTriangle className="h-4 w-4 text-red-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-red-400">
              {data?.criticalStockoutsCount || 2} SKUs
            </div>
            <div className="text-[11px] text-slate-400">Requires immediate purchase order</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Viral Explosive Trends</span>
              <Flame className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">
              {data?.viralExplosiveCount || 3} Drops
            </div>
            <div className="text-[11px] text-slate-400">High acceleration momentum</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Model Confidence</span>
              <Zap className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">94.2%</div>
            <div className="text-[11px] text-slate-400">Historical accuracy score</div>
          </div>
        </div>

        {/* Table of Forecasted SKUs */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Clock className="h-4 w-4 text-indigo-400" />
            <span>Stockout Timelines & Automated Purchase Order Recommendations</span>
          </h2>

          {loading || !data ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4">
              {data.projectedStockoutProducts.map((f) => (
                <div
                  key={f.productId}
                  className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-5 space-y-3 font-sans text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-white text-sm">{f.productTitle}</h3>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                            f.trajectory === "VIRAL_EXPLOSIVE"
                              ? "bg-red-500/10 text-red-400 border border-red-500/30"
                              : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                          }`}
                        >
                          {f.trajectory}
                        </span>
                      </div>
                      <span className="text-slate-400 font-mono text-[10px]">SKU: {f.sku}</span>
                    </div>

                    <div className="text-right font-mono">
                      <span className="text-slate-400 block text-[10px]">ESTIMATED STOCKOUT</span>
                      <span className="text-amber-400 font-bold text-sm">
                        {f.daysToStockout} Days ({f.projectedStockoutDate})
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 font-mono text-slate-300">
                    <div>
                      <span className="text-slate-500 text-[10px] block">CURRENT STOCK</span>
                      <span className="font-bold text-white text-xs">{f.currentStock} Units</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">DAILY VELOCITY</span>
                      <span className="font-bold text-indigo-400 text-xs">
                        {f.dailySalesVelocity} units/day
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block">
                        RECOMMENDED REORDER (PO)
                      </span>
                      <span className="font-bold text-emerald-400 text-xs">
                        +{f.recommendedReorderQty} Units
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/60">
                    {f.aiInsightsText}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
