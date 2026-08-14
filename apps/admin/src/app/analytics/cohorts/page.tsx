"use client";

import React, { useState, useEffect } from "react";
import {
  Users,
  TrendingUp,
  RotateCcw,
  Crown,
  Loader2,
  RefreshCw,
  Sparkles,
  DollarSign,
  UserX,
} from "lucide-react";

interface CohortData {
  cohortMonth: string;
  customerCount: number;
  retentionByMonth: number[];
  ltvProgression: number[];
}

interface TierData {
  tier: string;
  customerCount: number;
  averageLtv: number;
  averageOrderFrequency: number;
  churnRatePercentage: number;
}

interface CohortLtvReport {
  summary: {
    overallAverageLtv: number;
    repeatPurchaseRate: number;
    overallChurnRate: number;
    topSegmentLtv: number;
  };
  cohortRetentionMatrix: CohortData[];
  tierBreakdowns: TierData[];
}

export default function AdminCohortLtvStudio() {
  const [report, setReport] = useState<CohortLtvReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCohortData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/cohort-ltv");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch cohort error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCohortData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Users className="h-4 w-4" />
              <span>Customer Equity & Cohort Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Customer Lifetime Value (LTV) & Cohort Charts
            </h1>
          </div>

          <button
            onClick={fetchCohortData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Cohorts</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Overall Average LTV</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{report.summary.overallAverageLtv.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Lifetime cumulative revenue per user</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Repeat Purchase Rate</span>
                <RotateCcw className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-400">
                {report.summary.repeatPurchaseRate}%
              </div>
              <div className="text-[11px] text-slate-400">Users with 2+ paid orders</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>VIP Tier Max LTV</span>
                <Crown className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ₹{report.summary.topSegmentLtv.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Peak customer equity tier</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Active Churn Rate</span>
                <UserX className="h-4 w-4 text-red-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-red-400">
                {report.summary.overallChurnRate}%
              </div>
              <div className="text-[11px] text-slate-400">90-day inactive customer ratio</div>
            </div>
          </div>
        )}

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cohort Retention Heatmap Matrix (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Cohort Retention Matrix (% Active Repeat Buyers)</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : report.cohortRetentionMatrix.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-8 text-center">
                No cohort historical data available.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                      <th className="py-3 px-2">Cohort</th>
                      <th className="py-3 px-2">Users</th>
                      <th className="py-3 px-2 text-center">Month 0</th>
                      <th className="py-3 px-2 text-center">Month 1</th>
                      <th className="py-3 px-2 text-center">Month 2</th>
                      <th className="py-3 px-2 text-center">Month 3</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {report.cohortRetentionMatrix.map((c) => (
                      <tr key={c.cohortMonth} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-2 font-bold text-white font-sans">
                          {c.cohortMonth}
                        </td>
                        <td className="py-3.5 px-2 text-slate-300">{c.customerCount}</td>
                        {c.retentionByMonth.map((val, idx) => (
                          <td key={idx} className="py-3.5 px-2 text-center">
                            <span
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                                val >= 50
                                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                  : val >= 20
                                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                                    : val > 0
                                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                      : "bg-slate-800 text-slate-500"
                              }`}
                            >
                              {val}%
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* LTV & Churn Rate by Customer Tier (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Crown className="h-4 w-4 text-amber-400" />
              <span>LTV & Churn Progression by VIP Tier</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="divide-y divide-slate-700/40 text-xs font-mono">
                {report.tierBreakdowns.map((tb) => (
                  <div key={tb.tier} className="py-3.5 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-amber-400 text-sm font-sans">{tb.tier}</div>
                      <div className="text-[11px] text-slate-400">
                        {tb.customerCount} Users • {tb.averageOrderFrequency}x Avg Orders
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold text-sm">
                        ₹{tb.averageLtv.toLocaleString("en-IN")} LTV
                      </div>
                      <div className="text-red-400 text-[10px] font-bold">
                        {tb.churnRatePercentage}% Churn Rate
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
