"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  RefreshCw,
  Sparkles,
  Database,
  Scale,
  CreditCard,
} from "lucide-react";

interface AuditCheckItem {
  module: string;
  sourceValue: number;
  targetValue: number;
  discrepancyDelta: number;
  status: "PASSED" | "DISCREPANCY_DETECTED" | "WARNING";
  details: string;
}

interface BIAuditReport {
  timestamp: string;
  auditStatus: "HEALTHY" | "RECONCILIATION_REQUIRED" | "CRITICAL";
  totalAuditedOrdersCount: number;
  discrepancyCount: number;
  checks: AuditCheckItem[];
}

export default function AdminBIAuditStudio() {
  const [report, setReport] = useState<BIAuditReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const runAudit = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/bi-audit/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
        }),
      });

      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Audit run error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAudit();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="h-4 w-4" />
              <span>Data Integrity & Reconciliation Verification</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Business Intelligence Suite Audit
            </h1>
          </div>

          <button
            onClick={runAudit}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                <span>Run Integrity Diagnostic</span>
              </>
            )}
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Overall Audit Status</span>
                <ShieldCheck
                  className={`h-4 w-4 ${
                    report.auditStatus === "HEALTHY" ? "text-emerald-400" : "text-amber-400"
                  }`}
                />
              </div>
              <div
                className={`text-2xl font-bold font-sans ${
                  report.auditStatus === "HEALTHY" ? "text-emerald-400" : "text-amber-400"
                }`}
              >
                {report.auditStatus}
              </div>
              <div className="text-[11px] text-slate-400">Cross-database verification status</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Audited DB Orders</span>
                <Database className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {report.totalAuditedOrdersCount.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Raw order records verified</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Discrepancies Detected</span>
                <AlertTriangle
                  className={`h-4 w-4 ${
                    report.discrepancyCount === 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                />
              </div>
              <div
                className={`text-2xl font-bold font-mono ${
                  report.discrepancyCount === 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {report.discrepancyCount} Deltas
              </div>
              <div className="text-[11px] text-slate-400">Ledger vs aggregate variances</div>
            </div>
          </div>
        )}

        {/* Audit Verification Table Container */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Cross-Layer Verification Diagnostics</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Auditing Database Orders vs Gateway Logs vs BI Aggregates...
              </span>
            </div>
          ) : (
            <div className="space-y-4">
              {report.checks.map((chk, idx) => (
                <div
                  key={idx}
                  className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-5 space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-sans font-bold text-sm text-white">
                    <span>{chk.module}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold w-fit ${
                        chk.status === "PASSED"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                          : chk.status === "WARNING"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            : "bg-red-500/10 text-red-400 border border-red-500/30"
                      }`}
                    >
                      {chk.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-sans">{chk.details}</p>

                  <div className="pt-2 flex flex-wrap gap-6 text-xs font-mono text-slate-400">
                    <span>
                      Raw Source:{" "}
                      <strong className="text-white">
                        ₹{chk.sourceValue.toLocaleString("en-IN")}
                      </strong>
                    </span>
                    <span>
                      Target Sync:{" "}
                      <strong className="text-white">
                        ₹{chk.targetValue.toLocaleString("en-IN")}
                      </strong>
                    </span>
                    <span>
                      Delta Variance:{" "}
                      <strong
                        className={
                          chk.discrepancyDelta === 0 ? "text-emerald-400" : "text-amber-400"
                        }
                      >
                        ₹{chk.discrepancyDelta.toLocaleString("en-IN")}
                      </strong>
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
