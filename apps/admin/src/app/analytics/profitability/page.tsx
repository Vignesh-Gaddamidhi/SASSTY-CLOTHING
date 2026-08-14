"use client";

import React, { useState, useEffect } from "react";
import {
  Package,
  Layers,
  Percent,
  RotateCcw,
  Loader2,
  RefreshCw,
  Sparkles,
  BarChart3,
  DollarSign,
  TrendingUp,
} from "lucide-react";

interface CategoryPerf {
  categoryName: string;
  totalUnitsSold: number;
  grossRevenue: number;
  revenueContributionPercentage: number;
}

interface SKUPerf {
  sku: string;
  title: string;
  category: string;
  size: string;
  colorName: string;
  unitsSold: number;
  currentStock: number;
  unitPrice: number;
  totalRevenue: number;
  grossMarginPercentage: number;
  inventoryTurnoverRate: number;
}

interface MatrixReport {
  summary: {
    totalCatalogRevenue: number;
    totalUnitsSold: number;
    averageGrossMarginPercentage: number;
    catalogInventoryTurnover: number;
  };
  categoryPerformance: CategoryPerf[];
  skuPerformance: SKUPerf[];
}

export default function AdminProfitabilityMatrixStudio() {
  const [report, setReport] = useState<MatrixReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMatrixData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/profitability-matrix");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatrixData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Package className="h-4 w-4" />
              <span>Catalog Financial Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Product & Category Profitability Matrix
            </h1>
          </div>

          <button
            onClick={fetchMatrixData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Matrix</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Total Catalog Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{report.summary.totalCatalogRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Aggregated order item totals</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Units Sold Volume</span>
                <Package className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {report.summary.totalUnitsSold.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Total garment quantities</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Average Gross Margin</span>
                <Percent className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                {report.summary.averageGrossMarginPercentage}%
              </div>
              <div className="text-[11px] text-slate-400">Est. revenue after COGS</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Avg Inventory Turnover</span>
                <RotateCcw className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-400">
                {report.summary.catalogInventoryTurnover}x
              </div>
              <div className="text-[11px] text-slate-400">Stock turnover velocity</div>
            </div>
          </div>
        )}

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Category Breakdown (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Layers className="h-4 w-4 text-indigo-400" />
              <span>Revenue by Garment Category</span>
            </h2>

            {loading || !report ? (
              <div className="py-12 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : report.categoryPerformance.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-6 text-center">
                No categories recorded.
              </p>
            ) : (
              <div className="divide-y divide-slate-700/40 text-xs font-mono">
                {report.categoryPerformance.map((c) => (
                  <div key={c.categoryName} className="py-3.5 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white font-sans text-sm">{c.categoryName}</div>
                      <div className="text-[11px] text-slate-400">
                        {c.totalUnitsSold} Units Sold
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold text-sm">
                        ₹{c.grossRevenue.toLocaleString("en-IN")}
                      </div>
                      <div className="text-amber-400 text-[10px] font-bold">
                        {c.revenueContributionPercentage}% Share
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top Selling SKUs & Turnover Table (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Top SKUs, Turnover & Gross Margin</span>
            </h2>

            {loading || !report ? (
              <div className="py-12 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                      <th className="py-3 px-2">SKU / Item</th>
                      <th className="py-3 px-2">Sold</th>
                      <th className="py-3 px-2">Stock</th>
                      <th className="py-3 px-2">Turnover</th>
                      <th className="py-3 px-2">Margin</th>
                      <th className="py-3 px-2 text-right">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {report.skuPerformance.map((s) => (
                      <tr key={s.sku} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-2">
                          <div className="font-bold text-white font-sans truncate max-w-[140px]">
                            {s.title}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {s.sku} • {s.size}/{s.colorName}
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-slate-300">{s.unitsSold}</td>
                        <td className="py-3.5 px-2 text-slate-300">{s.currentStock}</td>
                        <td className="py-3.5 px-2 text-indigo-400 font-bold">
                          {s.inventoryTurnoverRate}x
                        </td>
                        <td className="py-3.5 px-2 text-amber-400 font-bold">
                          {s.grossMarginPercentage}%
                        </td>
                        <td className="py-3.5 px-2 text-right text-emerald-400 font-bold">
                          ₹{s.totalRevenue.toLocaleString("en-IN")}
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
    </div>
  );
}
