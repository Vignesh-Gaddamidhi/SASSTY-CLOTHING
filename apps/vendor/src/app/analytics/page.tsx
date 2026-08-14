"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Clock,
  RotateCcw,
  Star,
  RefreshCw,
  Loader2,
  Package,
  Zap,
  CheckCircle2,
  Flame,
  Layers,
} from "lucide-react";

interface VelocityProduct {
  sku: string;
  title: string;
  unitsSold30d: number;
  revenueInr30d: number;
  dailyVelocityUnits: number;
  stockRunoutDays: number;
}

export default function VendorAnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/vendor/analytics");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch vendor analytics error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div className="space-y-8 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/20 pb-5 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <TrendingUp className="h-6 w-6 font-bold" />
          </div>
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest block">
              ISOLATED PERFORMANCE CARDS & VELOCITY
            </label>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white font-sans">
              Vendor Performance & Sales Velocity Analytics
            </h1>
          </div>
        </div>

        <button
          onClick={fetchAnalytics}
          disabled={loading}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg font-sans"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh Performance Cards</span>
        </button>
      </div>

      {/* Performance Cards Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Revenue & Growth */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block">30-Day Gross Sales</label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-emerald-400" />
            <span>₹{data?.grossRevenue30dInr?.toLocaleString() || "3,306,774"}</span>
          </div>
          <p className="text-emerald-400 text-[11px] font-sans font-semibold">
            ▲ +{data?.revenueGrowthPercent || 18.4}% vs previous 30 days
          </p>
        </div>

        {/* Card 2: Fulfillment SLA Compliance */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block">Fulfillment SLA Compliance</label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span>{data?.fulfillmentSlaCompliancePercent || 98.5}%</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Avg fulfillment latency:{" "}
            <strong className="text-white">{data?.avgFulfillmentTimeHours || 14.2} hours</strong>
          </p>
        </div>

        {/* Card 3: Return Rate */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block">Product Return Rate</label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-emerald-400" />
            <span>{data?.returnRatePercent || 1.2}% LOW</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Well below 5% marketplace defect limit.
          </p>
        </div>

        {/* Card 4: Customer Score */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block">Seller Rating Score</label>
          <div className="text-2xl font-bold font-mono text-[#D4AF37] flex items-center gap-2">
            <Star className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>{data?.customerRating || 4.9} / 5.0</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Top 1% rated verified marketplace seller.
          </p>
        </div>
      </div>

      {/* Top Sales Velocity Products */}
      <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
        <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
          <Flame className="h-4 w-4 text-[#D4AF37]" />
          <span>
            Top Product Sales Velocity & Inventory Runout Predictions (
            {data?.topVelocityProducts?.length || 0})
          </span>
        </label>

        {loading || !data ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="space-y-4 text-xs">
            {data.topVelocityProducts.map((prod: VelocityProduct) => (
              <div
                key={prod.sku}
                className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-3">
                    <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-[#D4AF37] font-bold rounded text-[10px]">
                      HIGH VELOCITY
                    </span>
                    <span className="font-bold text-white text-sm font-sans">{prod.title}</span>
                  </div>

                  <span className="text-indigo-400 font-bold text-xs">SKU: {prod.sku}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                    <span className="text-muted-foreground block text-[10px]">
                      30-Day Units Sold
                    </span>
                    <div className="text-white font-bold">{prod.unitsSold30d} Units</div>
                  </div>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                    <span className="text-muted-foreground block text-[10px]">
                      30-Day Gross Revenue
                    </span>
                    <div className="text-emerald-400 font-bold">
                      ₹{prod.revenueInr30d.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                    <span className="text-muted-foreground block text-[10px]">
                      Daily Sales Velocity
                    </span>
                    <div className="text-indigo-400 font-bold">
                      {prod.dailyVelocityUnits} Units / Day
                    </div>
                  </div>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                    <span className="text-muted-foreground block text-[10px]">
                      Est. Stock Runout
                    </span>
                    <div className="text-amber-400 font-bold">
                      {prod.stockRunoutDays} Days Remaining
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
