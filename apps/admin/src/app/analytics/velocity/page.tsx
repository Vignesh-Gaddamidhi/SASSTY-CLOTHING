"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  BarChart3,
  RefreshCw,
  Loader2,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Layers,
} from "lucide-react";

interface VelocityPoint {
  label: string;
  currentPeriodRevenue: number;
  priorPeriodRevenue: number;
  currentOrders: number;
  priorOrders: number;
  revenueGrowthPercentage: number;
}

interface VelocityReport {
  timeframe: string;
  summary: {
    totalCurrentRevenue: number;
    totalPriorRevenue: number;
    overallGrowthPercentage: number;
    trend: string;
  };
  timeSeries: VelocityPoint[];
}

export default function AdminRevenueVelocityStudio() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly" | "yearly">("monthly");
  const [report, setReport] = useState<VelocityReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchVelocityData = async (selectedTimeframe: string) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:4001/api/analytics/velocity?timeframe=${selectedTimeframe}`
      );
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Velocity fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVelocityData(timeframe);
  }, [timeframe]);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <TrendingUp className="h-4 w-4" />
              <span>Revenue Acceleration Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Sales & Revenue Velocity Analytics
            </h1>
          </div>

          {/* Timeframe Selector Pills */}
          <div className="flex items-center bg-[#1e293b] border border-slate-700/60 rounded-xl p-1 text-xs font-bold uppercase">
            {(["daily", "weekly", "monthly", "yearly"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  timeframe === t
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Current Period Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-emerald-400">
                ₹{report.summary.totalCurrentRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Active index period volume</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Prior Period Baseline</span>
                <Calendar className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-white">
                ₹{report.summary.totalPriorRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Prior baseline comparison</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Velocity Trend</span>
                <BarChart3 className="h-4 w-4 text-amber-400" />
              </div>
              <div
                className={`text-2xl font-extrabold font-mono ${
                  report.summary.overallGrowthPercentage >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {report.summary.overallGrowthPercentage >= 0 ? "+" : ""}
                {report.summary.overallGrowthPercentage}%
              </div>
              <div className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                {report.summary.trend}
              </div>
            </div>
          </div>
        )}

        {/* Time-Series Comparison Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Time-Series Performance Breakdown ({timeframe})</span>
          </h2>

          {loading || !report ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Computing Revenue Velocity & Baselines...
              </span>
            </div>
          ) : report.timeSeries.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono py-8 text-center">
              No velocity data recorded for this timeframe.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                    <th className="py-3 px-3">Period</th>
                    <th className="py-3 px-3">Current Revenue</th>
                    <th className="py-3 px-3">Prior Baseline</th>
                    <th className="py-3 px-3">Orders (Curr / Prior)</th>
                    <th className="py-3 px-3 text-right">Growth Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40 font-mono">
                  {report.timeSeries.map((p) => (
                    <tr key={p.label} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-white font-sans">{p.label}</td>
                      <td className="py-3.5 px-3 text-emerald-400 font-bold">
                        ₹{p.currentPeriodRevenue.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">
                        ₹{p.priorPeriodRevenue.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3.5 px-3 text-slate-400">
                        {p.currentOrders} / {p.priorOrders}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <span
                          className={`inline-flex items-center gap-1 font-bold ${
                            p.revenueGrowthPercentage >= 0 ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {p.revenueGrowthPercentage >= 0 ? (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowDownRight className="h-3.5 w-3.5" />
                          )}
                          {p.revenueGrowthPercentage}%
                        </span>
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
