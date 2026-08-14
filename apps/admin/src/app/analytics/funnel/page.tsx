"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Filter,
  Users,
  ShoppingBag,
  ArrowDown,
  Loader2,
  RefreshCw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

interface StageMetrics {
  stageName: string;
  count: number;
  dropoffCount: number;
  conversionFromPrevious: number;
  conversionFromTop: number;
}

interface FunnelReport {
  summary: {
    totalVisitors: number;
    completedCheckouts: number;
    overallConversionRate: number;
    highestDropoffStage: string;
  };
  stages: StageMetrics[];
}

export default function AdminConversionFunnelStudio() {
  const [report, setReport] = useState<FunnelReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchFunnelData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/conversion-funnel");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Funnel fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFunnelData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Filter className="h-4 w-4" />
              <span>E-Commerce Customer Journey Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Conversion Funnel Analytics
            </h1>
          </div>

          <button
            onClick={fetchFunnelData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Funnel</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Total Storefront Visitors</span>
                <Users className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {report.summary.totalVisitors.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Homepage entering sessions</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Completed Checkouts</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {report.summary.completedCheckouts.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Paid order transactions</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Funnel Conversion Rate</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {report.summary.overallConversionRate}%
              </div>
              <div className="text-[11px] text-slate-400">Visitor to paid order yield</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Highest Drop-off Stage</span>
                <AlertTriangle className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-sm font-bold text-amber-400 font-sans truncate">
                {report.summary.highestDropoffStage}
              </div>
              <div className="text-[11px] text-slate-400">Primary conversion bottleneck</div>
            </div>
          </div>
        )}

        {/* Funnel Visualization Stack */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Visual Customer Journey Flow</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Materializing Funnel Stage Transitions...
              </span>
            </div>
          ) : (
            <div className="space-y-4 max-w-4xl mx-auto">
              {report.stages.map((stage, idx) => {
                // Width percentage scaled for visualization
                const widthPercent = Math.max(
                  (stage.count / report.summary.totalVisitors) * 100,
                  18
                );

                return (
                  <div key={stage.stageName} className="space-y-2">
                    {/* Funnel Stage Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="font-bold text-white font-sans text-sm flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center text-[10px] font-mono">
                          {idx + 1}
                        </span>
                        <span>{stage.stageName}</span>
                      </div>
                      <div className="font-mono text-slate-300 flex items-center gap-4">
                        <span className="font-bold text-white">
                          {stage.count.toLocaleString("en-IN")} sessions
                        </span>
                        <span className="text-emerald-400 font-bold">
                          {stage.conversionFromTop}% total
                        </span>
                      </div>
                    </div>

                    <div className="w-full bg-[#0f172a] h-10 rounded-2xl border border-slate-700/80 p-1 flex items-center overflow-hidden">
                      <div
                        style={{ width: `${widthPercent}%` }}
                        className={`h-full rounded-xl transition-all duration-500 flex items-center justify-end px-3 font-mono text-[10px] font-bold ${
                          idx === 0
                            ? "bg-indigo-600 text-white"
                            : idx === 1
                              ? "bg-indigo-500 text-white"
                              : idx === 2
                                ? "bg-blue-500 text-white"
                                : idx === 3
                                  ? "bg-amber-500 text-slate-950"
                                  : "bg-emerald-500 text-slate-950"
                        }`}
                      >
                        {stage.conversionFromPrevious}%
                      </div>
                    </div>

                    {/* Stage Drop-off Indicator */}
                    {idx < report.stages.length - 1 && (
                      <div className="flex items-center justify-center space-x-2 text-[10px] font-mono text-slate-400 py-1">
                        <ArrowDown className="h-3 w-3 text-red-400" />
                        <span className="text-red-400 font-bold">
                          -{stage.dropoffCount.toLocaleString("en-IN")} drop-off
                        </span>
                        <span>
                          ({(100 - report.stages[idx + 1].conversionFromPrevious).toFixed(1)}%
                          exited)
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
