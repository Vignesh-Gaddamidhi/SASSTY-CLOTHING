"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  Receipt,
  Scale,
  Calendar,
  Loader2,
  RefreshCw,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

interface RevenueGSTReport {
  grossRevenue: number;
  netRevenue: number;
  taxCollected: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  shippingRevenue: number;
  totalOrdersCount: number;
}

export default function RevenueGSTAnalyticsStudio() {
  const [report, setReport] = useState<RevenueGSTReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchRevenueData = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4001/api/analytics/daily-history?days=30");
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to load revenue analytics.");
      }

      // Calculate aggregated totals from daily aggregates
      const history = json.data || [];
      const gross = history.reduce(
        (acc: number, item: any) => acc + Number(item.grossRevenue ?? 0),
        0
      );
      const net = history.reduce((acc: number, item: any) => acc + Number(item.netRevenue ?? 0), 0);
      const tax = history.reduce((acc: number, item: any) => acc + Number(item.totalTax ?? 0), 0);
      const orders = history.reduce(
        (acc: number, item: any) => acc + Number(item.totalOrders ?? 0),
        0
      );

      setReport({
        grossRevenue: gross,
        netRevenue: net,
        taxCollected: tax,
        cgstAmount: tax / 2,
        sgstAmount: tax / 2,
        igstAmount: 0,
        shippingRevenue: 0,
        totalOrdersCount: orders,
      });
    } catch (err: any) {
      setError(err.message || "Error fetching analytics data.");
      // Set safe default state to prevent render crashes
      setReport({
        grossRevenue: 0,
        netRevenue: 0,
        taxCollected: 0,
        cgstAmount: 0,
        sgstAmount: 0,
        igstAmount: 0,
        shippingRevenue: 0,
        totalOrdersCount: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRevenueData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <TrendingUp className="h-4 w-4" />
              <span>Financial Ledger & GST Accounting</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Revenue & GST Taxes Studio
            </h1>
          </div>

          <button
            onClick={fetchRevenueData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Financial Ledger</span>
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl">
            {error}
          </div>
        )}

        {loading || !report ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Computing Gross Revenue & Output GST Liability...
            </span>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Gross Sales Volume</span>
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  ₹{(report.grossRevenue ?? 0).toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400">Includes taxes & shipping fees</div>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Net Revenue Realized</span>
                  <TrendingUp className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white">
                  ₹{(report.netRevenue ?? 0).toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400">Net of promotional discounts</div>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>GST Output Tax Liability</span>
                  <Receipt className="h-4 w-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-amber-400">
                  ₹{(report.taxCollected ?? 0).toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400">18% GST output liability</div>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
                <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                  <span>Total Settled Orders</span>
                  <Scale className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white">
                  {(report.totalOrdersCount ?? 0).toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400">Paid & delivered checkouts</div>
              </div>
            </div>

            {/* GST Breakdown Section */}
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                <span>GST Tax Split Breakdown (CGST / SGST / IGST)</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs pt-2">
                <div className="bg-[#0f172a] p-4 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 uppercase font-bold text-[10px]">
                    CGST (Central Tax 9%)
                  </div>
                  <div className="text-lg font-bold text-white">
                    ₹{(report.cgstAmount ?? 0).toLocaleString("en-IN")}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-4 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 uppercase font-bold text-[10px]">
                    SGST (State Tax 9%)
                  </div>
                  <div className="text-lg font-bold text-white">
                    ₹{(report.sgstAmount ?? 0).toLocaleString("en-IN")}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-4 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 uppercase font-bold text-[10px]">
                    IGST (Interstate Tax 18%)
                  </div>
                  <div className="text-lg font-bold text-white">
                    ₹{(report.igstAmount ?? 0).toLocaleString("en-IN")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
