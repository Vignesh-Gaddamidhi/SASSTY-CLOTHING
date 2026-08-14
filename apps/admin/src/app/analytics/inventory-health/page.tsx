"use client";

import React, { useState, useEffect } from "react";
import {
  Boxes,
  Percent,
  AlertTriangle,
  RotateCcw,
  Loader2,
  RefreshCw,
  Sparkles,
  TrendingDown,
  DollarSign,
  Package,
} from "lucide-react";

interface DeadstockItem {
  sku: string;
  title: string;
  category: string;
  currentStock: number;
  unitPrice: number;
  capitalLocked: number;
  daysWithoutSale: number;
}

interface ReorderVelocityItem {
  sku: string;
  title: string;
  currentStock: number;
  dailyRunRate: number;
  daysOfInventoryRemaining: number;
  reorderPointThreshold: number;
  reorderStatus: "CRITICAL_REORDER" | "REORDER_SOON" | "HEALTHY";
}

interface InventoryHealthReport {
  summary: {
    totalCatalogVariants: number;
    sellThroughRatePercentage: number;
    stockoutFrequencyPercentage: number;
    totalDeadstockCapitalLocked: number;
    reorderRequiredCount: number;
  };
  deadstockItems: DeadstockItem[];
  reorderVelocityList: ReorderVelocityItem[];
}

export default function AdminInventoryHealthStudio() {
  const [report, setReport] = useState<InventoryHealthReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchInventoryData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/inventory-health");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch inventory error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventoryData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Boxes className="h-4 w-4" />
              <span>Supply Chain & Warehouse Optimization</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Inventory Health & Stock Turn Analytics
            </h1>
          </div>

          <button
            onClick={fetchInventoryData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Analytics</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Sell-Through Rate (STR)</span>
                <Percent className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {report.summary.sellThroughRatePercentage}%
              </div>
              <div className="text-[11px] text-slate-400">Inventory conversion velocity</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Deadstock Locked Capital</span>
                <DollarSign className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ₹{report.summary.totalDeadstockCapitalLocked.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Locked in 60+ day stagnant stock</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Reorder Triggers Required</span>
                <AlertTriangle className="h-4 w-4 text-red-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-red-400">
                {report.summary.reorderRequiredCount} SKUs
              </div>
              <div className="text-[11px] text-slate-400">Below threshold reorder point</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Stockout Frequency Rate</span>
                <TrendingDown className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {report.summary.stockoutFrequencyPercentage}%
              </div>
              <div className="text-[11px] text-slate-400">Depleted zero-stock catalog ratio</div>
            </div>
          </div>
        )}

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Reorder Point Velocity Table (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Reorder Point Velocity (Days of Inventory Remaining)</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                      <th className="py-3 px-2">SKU / Item</th>
                      <th className="py-3 px-2">Stock</th>
                      <th className="py-3 px-2">Daily Run Rate</th>
                      <th className="py-3 px-2">Days Left</th>
                      <th className="py-3 px-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {report.reorderVelocityList.map((r) => (
                      <tr key={r.sku} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-2 font-bold text-white font-sans truncate max-w-[150px]">
                          {r.title}
                        </td>
                        <td className="py-3.5 px-2 text-slate-300">{r.currentStock}</td>
                        <td className="py-3.5 px-2 text-indigo-400 font-bold">
                          {r.dailyRunRate}/day
                        </td>
                        <td className="py-3.5 px-2 font-bold text-amber-400">
                          {r.daysOfInventoryRemaining} days
                        </td>
                        <td className="py-3.5 px-2 text-right">
                          <span
                            className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                              r.reorderStatus === "CRITICAL_REORDER"
                                ? "bg-red-500/10 text-red-400 border border-red-500/30"
                                : r.reorderStatus === "REORDER_SOON"
                                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            }`}
                          >
                            {r.reorderStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Deadstock Risk Breakdown (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Package className="h-4 w-4 text-amber-400" />
              <span>Deadstock Risk (60+ Days No Sales)</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : report.deadstockItems.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-8 text-center">
                No stagnant deadstock detected in active inventory.
              </p>
            ) : (
              <div className="divide-y divide-slate-700/40 text-xs font-mono">
                {report.deadstockItems.map((d) => (
                  <div key={d.sku} className="py-3.5 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white text-sm font-sans truncate max-w-[160px]">
                        {d.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {d.currentStock} units • {d.daysWithoutSale} days idle
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-amber-400 font-bold text-sm">
                        ₹{d.capitalLocked.toLocaleString("en-IN")}
                      </div>
                      <div className="text-slate-500 text-[10px]">Capital Locked</div>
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
