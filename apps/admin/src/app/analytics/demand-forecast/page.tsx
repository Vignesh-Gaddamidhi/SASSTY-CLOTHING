"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Boxes,
  AlertTriangle,
  ShoppingCart,
  Loader2,
  RefreshCw,
  Sparkles,
  Zap,
  Calendar,
} from "lucide-react";

interface ForecastItem {
  sku: string;
  productTitle: string;
  category: string;
  currentStock: number;
  historical30DaySales: number;
  seasonalityMultiplier: number;
  forecasted30DayDemand: number;
  forecasted60DayDemand: number;
  forecasted90DayDemand: number;
  suggestedPoReorderQty: number;
  riskLevel: "HIGH_STOCKOUT_RISK" | "MODERATE_STOCKOUT_RISK" | "SUFFICIENT_STOCK";
}

interface ForecastReport {
  summary: {
    totalForecasted30DayUnits: number;
    highRiskSkuCount: number;
    recommendedTotalPoValue: number;
    averageSeasonalityLift: number;
  };
  forecasts: ForecastItem[];
}

export default function AdminDemandForecastingStudio() {
  const [report, setReport] = useState<ForecastReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchForecastData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/demand-forecast");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch forecast error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecastData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Zap className="h-4 w-4" />
              <span>Predictive Supply Chain & Seasonality Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Predictive Demand Forecasting Model
            </h1>
          </div>

          <button
            onClick={fetchForecastData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Run Prediction Algorithm</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>30-Day Demand Projection</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {report.summary.totalForecasted30DayUnits.toLocaleString("en-IN")} Units
              </div>
              <div className="text-[11px] text-slate-400">
                Includes +{report.summary.averageSeasonalityLift}% seasonal lift
              </div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>High Stockout Risk SKUs</span>
                <AlertTriangle className="h-4 w-4 text-red-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-red-400">
                {report.summary.highRiskSkuCount} SKUs
              </div>
              <div className="text-[11px] text-slate-400">Inventory depleted before surge</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Recommended PO Reorder Value</span>
                <ShoppingCart className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ₹{report.summary.recommendedTotalPoValue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Estimated PO procurement capital</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Seasonal Lift Factor</span>
                <Calendar className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-400">
                +{report.summary.averageSeasonalityLift}%
              </div>
              <div className="text-[11px] text-slate-400">Q3 festive surge multiplier</div>
            </div>
          </div>
        )}

        {/* Prediction Matrix Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>30 / 60 / 90 Day SKU Demand Projections & Suggested POs</span>
          </h2>

          {loading || !report ? (
            <div className="py-16 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : report.forecasts.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono py-8 text-center">
              No product forecasts generated.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                    <th className="py-3 px-3">SKU / Item</th>
                    <th className="py-3 px-3">Current Stock</th>
                    <th className="py-3 px-3">Hist 30d Sales</th>
                    <th className="py-3 px-3">30d Demand</th>
                    <th className="py-3 px-3">60d Demand</th>
                    <th className="py-3 px-3">Suggested PO Qty</th>
                    <th className="py-3 px-3 text-right">Stock Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40 font-mono">
                  {report.forecasts.map((f, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-white font-sans truncate max-w-[180px]">
                        {f.productTitle}
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">{f.currentStock}</td>
                      <td className="py-3.5 px-3 text-slate-400">{f.historical30DaySales}</td>
                      <td className="py-3.5 px-3 text-emerald-400 font-bold">
                        {f.forecasted30DayDemand}
                      </td>
                      <td className="py-3.5 px-3 text-indigo-300 font-bold">
                        {f.forecasted60DayDemand}
                      </td>
                      <td className="py-3.5 px-3 text-amber-400 font-bold">
                        +{f.suggestedPoReorderQty} units
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <span
                          className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                            f.riskLevel === "HIGH_STOCKOUT_RISK"
                              ? "bg-red-500/10 text-red-400 border border-red-500/30"
                              : f.riskLevel === "MODERATE_STOCKOUT_RISK"
                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                                : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                          }`}
                        >
                          {f.riskLevel}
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
