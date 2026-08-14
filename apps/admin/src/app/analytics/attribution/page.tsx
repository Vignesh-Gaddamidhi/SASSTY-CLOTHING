"use client";

import React, { useState, useEffect } from "react";
import {
  Megaphone,
  DollarSign,
  TrendingUp,
  Tag,
  Users,
  Loader2,
  RefreshCw,
  Sparkles,
  Zap,
  Percent,
} from "lucide-react";

interface TouchpointItem {
  channel: "COUPON" | "REFERRAL" | "OUTREACH_CAMPAIGN";
  sourceName: string;
  conversionCount: number;
  attributedRevenue: number;
  totalDiscountsIssued: number;
  roasMultiplier: number;
}

interface AttributionReport {
  summary: {
    totalAttributedRevenue: number;
    totalPromotionalCost: number;
    blendedRoas: number;
    topPerformingChannel: string;
  };
  touchpoints: TouchpointItem[];
}

export default function AdminMarketingAttributionStudio() {
  const [report, setReport] = useState<AttributionReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAttributionData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/attribution");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch attribution error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttributionData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Megaphone className="h-4 w-4" />
              <span>Multi-Touch Revenue Attribution</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Marketing Campaign ROI & Attribution
            </h1>
          </div>

          <button
            onClick={fetchAttributionData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Attribution</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Attributed Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{report.summary.totalAttributedRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Total multi-touch order volume</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Promotional & Ad Spend</span>
                <Percent className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ₹{report.summary.totalPromotionalCost.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Total discounts & channel spend</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Blended ROAS Multiplier</span>
                <Zap className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-400">
                {report.summary.blendedRoas}x
              </div>
              <div className="text-[11px] text-slate-400">Return on ad spend yield</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Top Performing Source</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-sm font-bold text-emerald-400 font-sans truncate">
                {report.summary.topPerformingChannel}
              </div>
              <div className="text-[11px] text-slate-400">Peak revenue conversion driver</div>
            </div>
          </div>
        )}

        {/* Touchpoint Breakdown Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Multi-Touch Channel Performance & ROAS</span>
          </h2>

          {loading || !report ? (
            <div className="py-16 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : report.touchpoints.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono py-8 text-center">
              No promotional touchpoints attributed yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                    <th className="py-3 px-3">Channel / Source</th>
                    <th className="py-3 px-3">Type</th>
                    <th className="py-3 px-3">Conversions</th>
                    <th className="py-3 px-3">Discounts / Spend</th>
                    <th className="py-3 px-3">Attributed Revenue</th>
                    <th className="py-3 px-3 text-right">ROAS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40 font-mono">
                  {report.touchpoints.map((t, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-white font-sans">{t.sourceName}</td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            t.channel === "COUPON"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                              : t.channel === "REFERRAL"
                                ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/30"
                                : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                          }`}
                        >
                          {t.channel}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">{t.conversionCount}</td>
                      <td className="py-3.5 px-3 text-amber-400">
                        ₹{t.totalDiscountsIssued.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3.5 px-3 text-emerald-400 font-bold">
                        ₹{t.attributedRevenue.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-indigo-400">
                        {t.roasMultiplier}x
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
