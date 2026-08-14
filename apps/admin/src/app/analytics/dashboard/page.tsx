"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  BarChart3,
  RefreshCw,
  Loader2,
  Sparkles,
  ArrowUpRight,
  Layers,
} from "lucide-react";

interface DailyAggregate {
  id: string;
  date: string;
  grossRevenue: number;
  netRevenue: number;
  totalDiscounts: number;
  totalOrders: number;
  completedOrders: number;
  newCustomers: number;
  averageOrderValue: number;
}

export default function AdminAnalyticsDashboardStudio() {
  const [aggregates, setAggregates] = useState<DailyAggregate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [recomputing, setRecomputing] = useState<boolean>(false);

  const fetchAnalyticsHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/daily-history?days=30");
      const json = await res.json();
      if (json.success) {
        setAggregates(json.data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleComputePipeline = async () => {
    setRecomputing(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/aggregate/compute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
        }),
      });

      if (res.ok) {
        await fetchAnalyticsHistory();
      }
    } catch (err: any) {
      alert(`Pipeline error: ${err.message}`);
    } finally {
      setRecomputing(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsHistory();
  }, []);

  const totalGrossRevenue = aggregates.reduce((acc, a) => acc + Number(a.grossRevenue), 0);
  const totalOrdersCount = aggregates.reduce((acc, a) => acc + a.totalOrders, 0);
  const totalNewCustomers = aggregates.reduce((acc, a) => acc + a.newCustomers, 0);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <BarChart3 className="h-4 w-4" />
              <span>Real-Time Business Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Executive Analytics Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleComputePipeline}
              disabled={recomputing}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              {recomputing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  <span>Run Aggregation Pipeline</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Gross Materialized Revenue</span>
              <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-emerald-400">
              ₹{totalGrossRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-emerald-400" />
              <span>30-Day Indexed Rollup</span>
            </div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Total Orders Aggregated</span>
              <ShoppingBag className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-white">{totalOrdersCount}</div>
            <div className="text-[11px] text-slate-400">Indexed from transactional stream.</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Acquired Customers</span>
              <Users className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-amber-400">
              {totalNewCustomers}
            </div>
            <div className="text-[11px] text-slate-400">New profiles registered in period.</div>
          </div>
        </div>

        {/* Aggregate Rollup Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Daily Materialized Rollup Records</span>
          </h2>

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Loading Daily Aggregate Index...
              </span>
            </div>
          ) : aggregates.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono py-8 text-center">
              No aggregate records found. Click 'Run Aggregation Pipeline' to materialize daily
              metrics.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                    <th className="py-3 px-3">Date</th>
                    <th className="py-3 px-3">Gross Revenue</th>
                    <th className="py-3 px-3">Net Revenue</th>
                    <th className="py-3 px-3">Orders</th>
                    <th className="py-3 px-3">New Users</th>
                    <th className="py-3 px-3 text-right">Avg Order Value (AOV)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40 font-mono">
                  {aggregates.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-white font-sans">
                        {new Date(a.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="py-3.5 px-3 text-emerald-400 font-bold">
                        ₹{Number(a.grossRevenue).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">
                        ₹{Number(a.netRevenue).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">{a.totalOrders}</td>
                      <td className="py-3.5 px-3 text-amber-400 font-bold">{a.newCustomers}</td>
                      <td className="py-3.5 px-3 text-right text-indigo-400 font-bold">
                        ₹{Number(a.averageOrderValue).toLocaleString()}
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
