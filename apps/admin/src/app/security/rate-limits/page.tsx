"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  RefreshCw,
  Loader2,
  Activity,
  Key,
  Globe,
  Gauge,
  Lock,
} from "lucide-react";

interface RateLimitMetric {
  tier: string;
  ipAddress: string;
  requestsCount: number;
  resetInSeconds: number;
}

export default function RateLimitsStudioPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [csrfToken, setCsrfToken] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/security/rate-limit-metrics");
      const json = await res.json();
      if (json.success && json.data) {
        setMetrics(json.data);
      }
    } catch (err) {
      console.error("Fetch rate limit metrics error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCsrfToken = async () => {
    try {
      const res = await fetch("http://localhost:4001/api/security/csrf-token");
      const json = await res.json();
      if (json.success) {
        setCsrfToken(json.csrfToken);
      }
    } catch (err) {
      console.error("CSRF token fetch error:", err);
    }
  };

  useEffect(() => {
    fetchMetrics();
    fetchCsrfToken();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Gauge className="h-4 w-4" />
              <span>DDoS & Cross-Site Request Forgery (CSRF) Hardening</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Rate-Limiting Buckets & CSRF Studio
            </h1>
          </div>

          <button
            onClick={fetchMetrics}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Buckets</span>
          </button>
        </div>

        {/* CSRF Token Verification Banner */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase text-slate-300">
              <Key className="h-4 w-4 text-emerald-400" />
              <span>Active Signed Double-Submit CSRF Token</span>
            </div>
            <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>SAME-SITE STRICT COOKIE ACTIVE</span>
            </span>
          </div>

          <div className="p-3 bg-[#0f172a] border border-slate-800 rounded-2xl font-mono text-xs text-amber-400 break-all">
            {csrfToken || "Fetching CSRF token..."}
          </div>
        </div>

        {/* Rate Limiting Bucket Metrics Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Activity className="h-4 w-4 text-indigo-400" />
            <span>Monitored IP Sliding Windows ({metrics?.activeBucketsCount || 0})</span>
          </h2>

          {loading || !metrics ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-mono text-xs">
              <div className="p-5 bg-[#0f172a] border border-slate-700 rounded-2xl space-y-2">
                <span className="text-[10px] text-slate-500 block uppercase">AUTH_TIER Bucket</span>
                <div className="text-xl font-bold text-white">5 req / 15 min</div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Blocks brute-force credential stuffing and OTP spam.
                </p>
              </div>

              <div className="p-5 bg-[#0f172a] border border-slate-700 rounded-2xl space-y-2">
                <span className="text-[10px] text-slate-500 block uppercase">
                  CHECKOUT_TIER Bucket
                </span>
                <div className="text-xl font-bold text-emerald-400">10 req / 1 min</div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Prevents automated card testing and checkout botting.
                </p>
              </div>

              <div className="p-5 bg-[#0f172a] border border-slate-700 rounded-2xl space-y-2">
                <span className="text-[10px] text-slate-500 block uppercase">
                  SEARCH_TIER Bucket
                </span>
                <div className="text-xl font-bold text-amber-400">30 req / 1 min</div>
                <p className="text-[11px] text-slate-400 font-sans">
                  Throttles aggressive catalog scraping and search DDoS.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
