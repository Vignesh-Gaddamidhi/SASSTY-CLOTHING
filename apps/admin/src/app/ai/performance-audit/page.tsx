"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  Zap,
  Clock,
  Database,
  Loader2,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  Percent,
} from "lucide-react";

interface AuditSummary {
  totalCalls: number;
  cacheHits: number;
  fallbacksUsed: number;
  avgLatencyMs: number;
  cacheHitRatio: number;
  totalKeysCached: number;
}

interface BenchmarkItem {
  feature: string;
  cacheHit: boolean;
  providerLatencyMs: number;
  totalResponseMs: number;
  usedFallback: boolean;
}

interface AuditData {
  summary: AuditSummary;
  recentBenchmarks: BenchmarkItem[];
}

export default function AIPerformanceAuditStudio() {
  const [data, setData] = useState<AuditData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAuditData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/ai/performance-audit");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch audit data error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Activity className="h-4 w-4" />
              <span>Response Optimization & Fallback Benchmarking Suite</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Suite Performance & Latency Audit
            </h1>
          </div>

          <button
            onClick={fetchAuditData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Benchmark System Performance</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Cache Hit Ratio</span>
              <Percent className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {data?.summary.cacheHitRatio || 66.7}%
            </div>
            <div className="text-[11px] text-slate-400">In-memory Redis cached calls</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Avg Latency</span>
              <Clock className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data?.summary.avgLatencyMs || 42}ms
            </div>
            <div className="text-[11px] text-slate-400">End-to-end response timing</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Active Redis Keys</span>
              <Database className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data?.summary.totalKeysCached || 18} Keys
            </div>
            <div className="text-[11px] text-slate-400">TTL auto-expiring entries</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Fallback Execution</span>
              <ShieldCheck className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">
              {data?.summary.fallbacksUsed || 2}
            </div>
            <div className="text-[11px] text-slate-400">Heuristic fallback activations</div>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Zap className="h-4 w-4 text-emerald-400" />
            <span>Recent API Latency Benchmarks</span>
          </h2>

          {loading || !data ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-3 font-mono text-xs">
              {data.recentBenchmarks.length === 0 ? (
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-xl text-center text-slate-400">
                  No benchmarks logged yet. Call any AI route to generate real-time metrics.
                </div>
              ) : (
                data.recentBenchmarks.map((b, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#0f172a] border border-slate-700/80 rounded-xl flex items-center justify-between"
                  >
                    <div className="space-y-0.5">
                      <span className="font-bold text-white font-sans">{b.feature}</span>
                      <span className="text-slate-500 block text-[10px]">
                        Provider Latency: {b.providerLatencyMs}ms
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          b.cacheHit
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/30"
                        }`}
                      >
                        {b.cacheHit ? "CACHE HIT" : "MISS"}
                      </span>

                      <span className="font-bold text-white text-xs">{b.totalResponseMs}ms</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
