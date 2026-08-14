"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  Tag,
  Users,
  BarChart3,
  RefreshCw,
  Loader2,
  Sparkles,
  MousePointer,
  Percent,
} from "lucide-react";

interface ROIAnalyticsData {
  overview: {
    totalPromoRevenue: number;
    totalDiscountsIssued: number;
    couponRedemptionCount: number;
    referralConversionsCount: number;
    averageOrderValueWithPromo: number;
  };
  couponPerformance: Array<{
    code: string;
    redemptions: number;
    discountTotal: number;
  }>;
  campaignPerformance: Array<{
    id: string;
    title: string;
    channel: string;
    totalRecipients: number;
    totalOpened: number;
    totalClicked: number;
    ctrPercentage: number;
    sentAt: string | null;
  }>;
}

export default function AdminPromoAnalyticsStudio() {
  const [data, setData] = useState<ROIAnalyticsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchAnalytics = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4001/api/marketing/analytics/roi");
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to load promotional analytics.");
      }

      setData(json.data);
    } catch (err: any) {
      setError(err.message || "Error fetching analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <BarChart3 className="h-4 w-4" />
              <span>Marketing ROI Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Promotional Analytics & ROI Tracking
            </h1>
          </div>

          <button
            onClick={fetchAnalytics}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl">
            {error}
          </div>
        )}

        {loading || !data ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Aggregating Promotional Revenue & Campaign CTR...
            </span>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Overview Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Gross Promo Revenue</span>
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-extrabold font-mono text-emerald-400">
                  ₹{data.overview.totalPromoRevenue.toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-400">
                  Revenue generated via applied discounts.
                </p>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Total Discounts Given</span>
                  <Percent className="h-4 w-4 text-amber-400" />
                </div>
                <div className="text-2xl font-extrabold font-mono text-amber-400">
                  ₹{data.overview.totalDiscountsIssued.toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-400">Total customer savings distributed.</p>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Coupon Redemptions</span>
                  <Tag className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-extrabold font-mono text-white">
                  {data.overview.couponRedemptionCount}
                </div>
                <p className="text-[11px] text-slate-400">Successfully redeemed coupon codes.</p>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Referral Conversions</span>
                  <Users className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-extrabold font-mono text-indigo-400">
                  {data.overview.referralConversionsCount}
                </div>
                <p className="text-[11px] text-slate-400">New referred customer purchases.</p>
              </div>
            </div>

            {/* Tables Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Campaign CTR Performance (7 Cols) */}
              <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                  <span>Outreach Campaign Click-Through Rates (CTR)</span>
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                        <th className="py-3 px-3">Campaign Title</th>
                        <th className="py-3 px-3">Channel</th>
                        <th className="py-3 px-3">Recipients</th>
                        <th className="py-3 px-3">Clicks</th>
                        <th className="py-3 px-3 text-right">CTR %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/40 font-mono">
                      {data.campaignPerformance.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3.5 px-3 font-bold text-white font-sans">{c.title}</td>
                          <td className="py-3.5 px-3">
                            <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase">
                              {c.channel}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-slate-300">{c.totalRecipients}</td>
                          <td className="py-3.5 px-3 text-slate-300">{c.totalClicked}</td>
                          <td className="py-3.5 px-3 text-right text-emerald-400 font-bold">
                            {c.ctrPercentage}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Top Promo Coupons (5 Cols) */}
              <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-amber-400" />
                  <span>Top Performing Coupons</span>
                </h2>

                <div className="divide-y divide-slate-700/40 text-xs font-mono">
                  {data.couponPerformance.length === 0 ? (
                    <p className="text-slate-500 py-6 text-center">
                      No coupon redemptions recorded yet.
                    </p>
                  ) : (
                    data.couponPerformance.map((cp) => (
                      <div key={cp.code} className="py-3 flex justify-between items-center">
                        <div>
                          <div className="font-bold text-indigo-400 text-sm">{cp.code}</div>
                          <div className="text-[11px] text-slate-400">
                            {cp.redemptions} Redemptions
                          </div>
                        </div>
                        <div className="text-right text-amber-400 font-bold">
                          ₹{cp.discountTotal.toLocaleString()} Saved
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
