"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Play,
  Loader2,
  Clock,
  Sparkles,
  Server,
  Zap,
} from "lucide-react";

interface AuditResultItem {
  module: string;
  status: "PASSED" | "FAILED" | "WARNING";
  latencyMs: number;
  details: string;
  metadata?: Record<string, any>;
}

interface AuditReport {
  timestamp: string;
  overallStatus: "HEALTHY" | "DEGRADED" | "CRITICAL";
  checksPassed: number;
  checksTotal: number;
  results: AuditResultItem[];
}

export default function AdminMarketingAuditStudio() {
  const [report, setReport] = useState<AuditReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const runAudit = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4001/api/marketing/audit/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
        }),
      });

      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      } else {
        alert(`Audit error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAudit();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-700/60 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="h-4 w-4" />
              <span>Promotional Engine Quality Assurance</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Marketing Engine Integration Audit
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Performs real-time diagnostic checks on coupon rules, flash sale locks, cart
              abandonment, gift cards, and push services.
            </p>
          </div>

          <button
            onClick={runAudit}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : (
              <>
                <Play className="h-4 w-4 fill-white" />
                <span>Run Diagnostic Test</span>
              </>
            )}
          </button>
        </div>

        {/* Audit Status Banner */}
        {report && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Overall System Health</span>
                <Server className="h-4 w-4 text-indigo-400" />
              </div>
              <div
                className={`text-2xl font-extrabold font-mono ${
                  report.overallStatus === "HEALTHY"
                    ? "text-emerald-400"
                    : report.overallStatus === "DEGRADED"
                      ? "text-amber-400"
                      : "text-red-400"
                }`}
              >
                {report.overallStatus}
              </div>
              <p className="text-[11px] text-slate-400">
                Last checked: {new Date(report.timestamp).toLocaleTimeString()}
              </p>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Checks Passed</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold font-mono text-white">
                {report.checksPassed} / {report.checksTotal}
              </div>
              <p className="text-[11px] text-slate-400">Subsystem integration tests completed.</p>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Average Engine Latency</span>
                <Zap className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-extrabold font-mono text-amber-400">
                {(
                  report.results.reduce((acc, r) => acc + r.latencyMs, 0) / report.results.length
                ).toFixed(1)}{" "}
                ms
              </div>
              <p className="text-[11px] text-slate-400">PostgreSQL response time.</p>
            </div>
          </div>
        )}

        {/* Detailed Results Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Subsystem Diagnostic Log</span>
          </h2>

          {loading || !report ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Executing Promotional Engine Integration Tests...
              </span>
            </div>
          ) : (
            <div className="divide-y divide-slate-700/40 text-xs font-mono">
              {report.results.map((r, i) => (
                <div
                  key={i}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 font-sans font-bold text-white text-sm">
                      {r.status === "PASSED" ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      ) : r.status === "WARNING" ? (
                        <AlertTriangle className="h-4 w-4 text-amber-400 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
                      )}
                      <span>{r.module}</span>
                    </div>
                    <p className="text-slate-400 font-sans text-xs">{r.details}</p>
                  </div>

                  <div className="flex items-center space-x-4 flex-shrink-0">
                    <div className="flex items-center space-x-1 text-slate-400 text-xs">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{r.latencyMs} ms</span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase ${
                        r.status === "PASSED"
                          ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                          : r.status === "WARNING"
                            ? "bg-amber-500/10 border border-amber-500/30 text-amber-400"
                            : "bg-red-500/10 border border-red-500/30 text-red-400"
                      }`}
                    >
                      {r.status}
                    </span>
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
