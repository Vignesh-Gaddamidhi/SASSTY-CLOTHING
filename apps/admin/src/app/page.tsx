"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Percent,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  RefreshCw,
  PackageCheck,
  RotateCcw,
  Truck,
  CheckCircle2,
  Clock,
  ChevronRight,
  ShieldCheck,
  Building2,
  Megaphone,
} from "lucide-react";

interface KPIScorecard {
  value: number;
  formattedValue: string;
  changePercentage: number;
  trend: "UP" | "DOWN" | "NEUTRAL";
}

interface ExecutiveOverview {
  scorecards: {
    grossRevenue: KPIScorecard;
    netProfit: KPIScorecard;
    totalOrders: KPIScorecard;
    aov: KPIScorecard;
    conversionRate: KPIScorecard;
  };
  orderDistribution: {
    pending: number;
    confirmed: number;
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
    returned: number;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    grandTotal: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
  }>;
}

export default function ExecutiveCommandCenterHomepage() {
  const [data, setData] = useState<ExecutiveOverview | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchCommandCenterData = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4001/api/analytics/command-center");
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to load command center data.");
      }

      setData(json.data);
    } catch (err: any) {
      setError(err.message || "Error connecting to SASSTY API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommandCenterData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>SASSTY Enterprise Command Center</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Executive Overview
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Real-time enterprise scorecards, order lifecycle distribution, and revenue streams.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchCommandCenterData}
              className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
              <span>Sync KPIs</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl">
            {error}
          </div>
        )}

        {loading || !data ? (
          <div className="py-24 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Materializing Live Executive KPIs...
            </span>
          </div>
        ) : (
          <div className="space-y-8">
            {/* 5 KPI Scorecards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {/* Gross Revenue */}
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-3 shadow-xl">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase text-slate-400">
                  <span>Gross Revenue</span>
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-xl font-extrabold font-mono text-emerald-400">
                  {data.scorecards.grossRevenue.formattedValue}
                </div>
                <div className="flex items-center space-x-1 text-[10px] font-bold">
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">
                    +{data.scorecards.grossRevenue.changePercentage}%
                  </span>
                  <span className="text-slate-500 font-normal">vs last month</span>
                </div>
              </div>

              {/* Net Profit */}
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-3 shadow-xl">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase text-slate-400">
                  <span>Net Profit</span>
                  <TrendingUp className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-xl font-extrabold font-mono text-indigo-400">
                  {data.scorecards.netProfit.formattedValue}
                </div>
                <div className="flex items-center space-x-1 text-[10px] font-bold">
                  <ArrowUpRight className="h-3.5 w-3.5 text-indigo-400" />
                  <span className="text-indigo-400">
                    +{data.scorecards.netProfit.changePercentage}%
                  </span>
                  <span className="text-slate-500 font-normal">65% est margin</span>
                </div>
              </div>

              {/* Total Orders */}
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-3 shadow-xl">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase text-slate-400">
                  <span>Total Orders</span>
                  <ShoppingBag className="h-4 w-4 text-white" />
                </div>
                <div className="text-xl font-extrabold font-mono text-white">
                  {data.scorecards.totalOrders.formattedValue}
                </div>
                <div className="flex items-center space-x-1 text-[10px] font-bold">
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">
                    +{data.scorecards.totalOrders.changePercentage}%
                  </span>
                  <span className="text-slate-500 font-normal">checkout volume</span>
                </div>
              </div>

              {/* Average Order Value (AOV) */}
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-3 shadow-xl">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase text-slate-400">
                  <span>AOV (Avg Basket)</span>
                  <Percent className="h-4 w-4 text-amber-400" />
                </div>
                <div className="text-xl font-extrabold font-mono text-amber-400">
                  {data.scorecards.aov.formattedValue}
                </div>
                <div className="flex items-center space-x-1 text-[10px] font-bold">
                  <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" />
                  <span className="text-amber-400">+{data.scorecards.aov.changePercentage}%</span>
                  <span className="text-slate-500 font-normal">per order</span>
                </div>
              </div>

              {/* Conversion Rate */}
              <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-3 shadow-xl">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase text-slate-400">
                  <span>Conversion Rate</span>
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-xl font-extrabold font-mono text-emerald-400">
                  {data.scorecards.conversionRate.formattedValue}
                </div>
                <div className="flex items-center space-x-1 text-[10px] font-bold">
                  <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">
                    +{data.scorecards.conversionRate.changePercentage}%
                  </span>
                  <span className="text-slate-500 font-normal">session conversion</span>
                </div>
              </div>
            </div>

            {/* Middle Section: Order Lifecycle Distribution */}
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-indigo-400" />
                  <span>Order Lifecycle Pipeline</span>
                </h2>
                <Link
                  href="/orders/fulfillment"
                  className="text-xs text-indigo-400 font-bold hover:underline flex items-center gap-1"
                >
                  <span>Open Fulfillment Studio</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 text-center font-mono text-xs">
                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Pending</div>
                  <div className="text-lg font-bold text-amber-400">
                    {data.orderDistribution.pending}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Confirmed</div>
                  <div className="text-lg font-bold text-indigo-400">
                    {data.orderDistribution.confirmed}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Processing</div>
                  <div className="text-lg font-bold text-indigo-300">
                    {data.orderDistribution.processing}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Shipped</div>
                  <div className="text-lg font-bold text-blue-400">
                    {data.orderDistribution.shipped}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Delivered</div>
                  <div className="text-lg font-bold text-emerald-400">
                    {data.orderDistribution.delivered}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Cancelled</div>
                  <div className="text-lg font-bold text-slate-400">
                    {data.orderDistribution.cancelled}
                  </div>
                </div>

                <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-700/80 space-y-1">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Returned</div>
                  <div className="text-lg font-bold text-red-400">
                    {data.orderDistribution.returned}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Grid: Recent Orders Activity Stream */}
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4 text-indigo-400" />
                  <span>Real-Time Recent Checkout Stream</span>
                </h2>
              </div>

              {data.recentOrders.length === 0 ? (
                <p className="text-xs text-slate-500 font-mono py-8 text-center">
                  No orders recorded yet. Place checkouts to see real-time order activity here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                        <th className="py-3 px-3">Order #</th>
                        <th className="py-3 px-3">Customer</th>
                        <th className="py-3 px-3">Grand Total</th>
                        <th className="py-3 px-3">Fulfillment Status</th>
                        <th className="py-3 px-3">Payment</th>
                        <th className="py-3 px-3 text-right">Placed At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/40 font-mono">
                      {data.recentOrders.map((o) => (
                        <tr key={o.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3.5 px-3 font-bold text-white font-sans">
                            {o.orderNumber}
                          </td>
                          <td className="py-3.5 px-3 text-slate-300">{o.customerName}</td>
                          <td className="py-3.5 px-3 text-emerald-400 font-bold">
                            ₹{o.grandTotal.toLocaleString("en-IN")}
                          </td>
                          <td className="py-3.5 px-3">
                            <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase">
                              {o.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                o.paymentStatus === "PAID"
                                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                                  : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                              }`}
                            >
                              {o.paymentStatus}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-right text-slate-400 text-[11px]">
                            {new Date(o.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
