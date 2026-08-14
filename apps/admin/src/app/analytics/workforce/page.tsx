"use client";

import React, { useState, useEffect } from "react";
import {
  Users,
  Timer,
  Target,
  CreditCard,
  Trophy,
  Warehouse,
  Loader2,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Award,
} from "lucide-react";

interface WarehouseMetrics {
  warehouseName: string;
  totalFulfillments: number;
  averageFulfillmentHours: number;
  packingAccuracy: number;
}

interface StaffPerformanceItem {
  employeeName: string;
  department: string;
  ordersProcessed: number;
  averageTimePerOrderMins: number;
  accuracyRate: number;
}

interface WorkforceReport {
  summary: {
    averageFulfillmentSpeedHours: number;
    overallPackingAccuracy: number;
    totalPosOrders: number;
    topPerformingWarehouse: string;
  };
  warehousePerformance: WarehouseMetrics[];
  staffLeaderboard: StaffPerformanceItem[];
}

export default function AdminWorkforceAnalyticsStudio() {
  const [report, setReport] = useState<WorkforceReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchWorkforceData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/workforce-performance");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch workforce analytics error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkforceData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Users className="h-4 w-4" />
              <span>HR & Supply Chain Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Staff & Warehouse Performance Metrics
            </h1>
          </div>

          <button
            onClick={fetchWorkforceData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Operations Data</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Avg Fulfillment Speed</span>
                <Timer className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                {report.summary.averageFulfillmentSpeedHours} Hrs
              </div>
              <div className="text-[11px] text-slate-400">Order placement to dispatch</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Overall Packing Accuracy</span>
                <Target className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {report.summary.overallPackingAccuracy}%
              </div>
              <div className="text-[11px] text-slate-400">Orders shipped without defect</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Retail POS Throughput</span>
                <CreditCard className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-400">
                {report.summary.totalPosOrders.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">In-store manual terminal checkouts</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Top Operations Hub</span>
                <Trophy className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-sm font-bold text-white font-sans truncate py-1">
                {report.summary.topPerformingWarehouse}
              </div>
              <div className="text-[11px] text-slate-400">Fastest dispatch velocity</div>
            </div>
          </div>
        )}

        {/* Breakdown Tables Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Warehouse Performance Matrix (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Warehouse className="h-4 w-4 text-indigo-400" />
              <span>Fulfillment Center Efficiency</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : report.warehousePerformance.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-8 text-center">
                No warehouse fulfillment data recorded.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                      <th className="py-3 px-3">Warehouse / Hub</th>
                      <th className="py-3 px-3">Total Shipped</th>
                      <th className="py-3 px-3">Avg Speed</th>
                      <th className="py-3 px-3 text-right">QC Accuracy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {report.warehousePerformance.map((w, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-3 font-bold text-white font-sans flex items-center gap-2">
                          {idx === 0 && <Award className="h-4 w-4 text-amber-400" />}
                          {w.warehouseName}
                        </td>
                        <td className="py-3.5 px-3 text-slate-300">
                          {w.totalFulfillments.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-3 font-bold text-amber-400">
                          {w.averageFulfillmentHours} hrs
                        </td>
                        <td className="py-3.5 px-3 text-right text-emerald-400 font-bold">
                          {w.packingAccuracy}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Operational Staff Leaderboard (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Staff Processing Leaderboard</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : report.staffLeaderboard.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-8 text-center">
                No operations staff metrics available.
              </p>
            ) : (
              <div className="divide-y divide-slate-700/40 text-xs font-mono">
                {report.staffLeaderboard.map((emp, idx) => (
                  <div key={idx} className="py-3 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <div className="h-7 w-7 rounded-full bg-slate-800 border border-slate-700 text-slate-400 flex items-center justify-center font-bold text-[10px]">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="font-bold text-indigo-300 text-sm font-sans">
                          {emp.employeeName}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {emp.department} • {emp.ordersProcessed} Orders
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold text-sm">
                        {emp.averageTimePerOrderMins}m / ord
                      </div>
                      <div className="text-amber-400 text-[10px] font-bold">
                        {emp.accuracyRate}% Acc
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
