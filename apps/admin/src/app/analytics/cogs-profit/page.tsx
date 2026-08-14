"use client";

import React, { useState, useEffect } from "react";
import {
  DollarSign,
  TrendingUp,
  Truck,
  CreditCard,
  Tag,
  Scale,
  Loader2,
  RefreshCw,
  Sparkles,
  PieChart,
} from "lucide-react";

interface CategoryProfit {
  categoryName: string;
  grossRevenue: number;
  cogsAmount: number;
  grossMarginAmount: number;
  grossMarginPercentage: number;
}

interface CogsReport {
  summary: {
    grossRevenue: number;
    totalCogs: number;
    grossMarginAmount: number;
    grossMarginPercentage: number;
    totalShippingExpense: number;
    totalGatewayFees: number;
    totalPromotionalDiscounts: number;
    netOperatingProfit: number;
    netOperatingMarginPercentage: number;
  };
  categoryProfitability: CategoryProfit[];
}

export default function AdminCogsProfitStudio() {
  const [report, setReport] = useState<CogsReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCogsData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/cogs-profit");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch COGS error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCogsData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Scale className="h-4 w-4" />
              <span>Unit Economics & Net Profitability</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              COGS & Profit Engine Studio
            </h1>
          </div>

          <button
            onClick={fetchCogsData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Recalculate Profit Ledger</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Gross Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{report.summary.grossRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">
                Total settled customer checkout value
              </div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Total COGS (Supplier PO)</span>
                <PieChart className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                ₹{report.summary.totalCogs.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Product unit cost of items sold</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Gross Margin</span>
                <TrendingUp className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ₹{report.summary.grossMarginAmount.toLocaleString("en-IN")} (
                {report.summary.grossMarginPercentage}%)
              </div>
              <div className="text-[11px] text-slate-400">Revenue minus supplier COGS</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Net Operating Profit</span>
                <Scale className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{report.summary.netOperatingProfit.toLocaleString("en-IN")} (
                {report.summary.netOperatingMarginPercentage}%)
              </div>
              <div className="text-[11px] text-slate-400">Net after shipping, gateway & promos</div>
            </div>
          </div>
        )}

        {/* Operating Expense Waterfall & Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Deductions & Operating Expense Waterfall (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Operating Expense Deductions Waterfall</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="divide-y divide-slate-700/40 text-xs font-mono">
                <div className="py-3 flex justify-between items-center">
                  <span className="text-slate-300 font-sans font-bold flex items-center gap-2">
                    <Truck className="h-4 w-4 text-amber-400" />
                    <span>Courier & Shipping Fees</span>
                  </span>
                  <span className="text-red-400 font-bold">
                    -₹{report.summary.totalShippingExpense.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="py-3 flex justify-between items-center">
                  <span className="text-slate-300 font-sans font-bold flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-indigo-400" />
                    <span>Gateway Merchant Fees (2.36%)</span>
                  </span>
                  <span className="text-red-400 font-bold">
                    -₹{report.summary.totalGatewayFees.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="py-3 flex justify-between items-center">
                  <span className="text-slate-300 font-sans font-bold flex items-center gap-2">
                    <Tag className="h-4 w-4 text-amber-400" />
                    <span>Promotional Coupons & Discounts</span>
                  </span>
                  <span className="text-red-400 font-bold">
                    -₹{report.summary.totalPromotionalDiscounts.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="pt-4 flex justify-between items-center text-sm font-sans font-bold">
                  <span className="text-white">Net Realized Bottom Line</span>
                  <span className="text-emerald-400 font-mono text-base">
                    ₹{report.summary.netOperatingProfit.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Category COGS & Margin Matrix (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <PieChart className="h-4 w-4 text-emerald-400" />
              <span>Category COGS & Gross Margin Matrix</span>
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
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3">Gross Revenue</th>
                      <th className="py-3 px-3">COGS</th>
                      <th className="py-3 px-3 text-right">Gross Margin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {report.categoryProfitability.map((c, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-3 font-bold text-white font-sans">
                          {c.categoryName}
                        </td>
                        <td className="py-3.5 px-3 text-emerald-400 font-bold">
                          ₹{c.grossRevenue.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3.5 px-3 text-slate-300">
                          ₹{c.cogsAmount.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3.5 px-3 text-right text-amber-400 font-bold">
                          ₹{c.grossMarginAmount.toLocaleString("en-IN")} ({c.grossMarginPercentage}
                          %)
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
