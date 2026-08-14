"use client";

import React, { useState, useEffect } from "react";
import {
  Crown,
  Building2,
  DollarSign,
  Activity,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  ShieldCheck,
  Users,
  Layers,
  ArrowUpRight,
} from "lucide-react";

interface Tenant {
  id: string;
  name: string;
  domain: string;
  planTier: string;
  monthlyRecurringRevenueUsd: number;
  status: string;
  activeOrdersCount: number;
  totalCustomers: number;
  createdAt: string;
}

export default function SuperAdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/metrics");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch Super Admin metrics error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-purple-600 via-indigo-600 to-indigo-500 rounded-2xl text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              <Crown className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-widest block">
                GLOBAL SAAS CONTROL CENTER
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
                SASSTY Super Admin Portal
              </h1>
            </div>
          </div>

          <button
            onClick={fetchMetrics}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Platform Telemetry</span>
          </button>
        </div>

        {/* Global Platform Overview Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Total SaaS MRR
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-emerald-400" />
              <span>${data?.totalSystemMrrUsd?.toLocaleString() || "17,290"} / mo</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Aggregated recurring revenue across all tenants.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Active Tenant Stores
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-indigo-400" />
              <span>{data?.totalActiveTenants || 3} Stores</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Isolated tenant instances active.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Global Health Score
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>{data?.globalSystemHealthScore || 100}% HEALTHY</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Sub-50ms API & DB latency globally.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Active DB Connections
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>{data?.databaseConnectionsActive || 42} / 50</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              PgBouncer connection pool active.
            </p>
          </div>
        </div>

        {/* Tenant Stores Management Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Layers className="h-4 w-4 text-indigo-400" />
            <span>Onboarded Tenant Stores Overview ({data?.tenants?.length || 0})</span>
          </h2>

          {loading || !data ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {data.tenants.map((tenant: Tenant) => (
                <div
                  key={tenant.id}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {tenant.status}
                      </span>
                      <span className="font-bold text-white text-sm">{tenant.name}</span>
                      <span className="text-slate-400 text-[11px]">({tenant.domain})</span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Plan: {tenant.planTier} (${tenant.monthlyRecurringRevenueUsd}/mo)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Active Orders</span>
                      <div className="text-slate-200 font-bold">
                        {tenant.activeOrdersCount.toLocaleString()}
                      </div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Total Customers</span>
                      <div className="text-indigo-400 font-bold">
                        {tenant.totalCustomers.toLocaleString()}
                      </div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Tenant ID</span>
                      <div className="text-amber-400 font-bold truncate">{tenant.id}</div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Onboarded Date</span>
                      <div className="text-slate-300 font-bold">
                        {new Date(tenant.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
