"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Play,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Layers,
  Sparkles,
} from "lucide-react";

export default function OrderPipelineAuditPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [auditOutcome, setAuditOutcome] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRunAudit = async () => {
    setIsRunning(true);
    setErrorMsg("");
    setAuditOutcome(null);

    try {
      const res = await fetch("http://localhost:4001/api/testing/audit-pipeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Audit runner failed.");
      }

      setAuditOutcome(json.data);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to execute pipeline audit.");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              <span>PHASE 6 INTEGRATION TESTING & AUDIT RUNNER</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              End-to-End Order Pipeline Audit
            </h1>
          </div>

          <button
            type="button"
            onClick={handleRunAudit}
            disabled={isRunning}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all shadow-lg font-mono"
          >
            {isRunning ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            <span>{isRunning ? "AUDITING..." : "Execute 6-Stage Audit"}</span>
          </button>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Audit Progress & Outcomes */}
        {auditOutcome ? (
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 sm:p-8 space-y-6 font-mono text-xs shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-2">
              <div>
                <span className="text-[10px] text-amber-400 font-bold uppercase block">
                  AUDIT RUN REFERENCE #{auditOutcome.auditRef}
                </span>
                <h2 className="text-xl font-serif font-bold text-white">
                  {auditOutcome.allPassed
                    ? "PASSED ALL INTEGRATION STAGES"
                    : "AUDIT FAILED WITH ERRORS"}
                </h2>
              </div>

              <div className="flex items-center space-x-2">
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full uppercase border ${
                    auditOutcome.allPassed
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-red-500/10 text-red-400 border-red-500/30"
                  }`}
                >
                  {auditOutcome.passedSteps} / {auditOutcome.totalSteps} STAGES PASSED
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {auditOutcome.results?.map((res: any) => (
                <div
                  key={res.step}
                  className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs font-serif flex items-center gap-2">
                      {res.passed ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-400" />
                      )}
                      <span>
                        Stage {res.step}: {res.name}
                      </span>
                    </span>
                    <span
                      className={
                        res.passed
                          ? "text-emerald-400 font-bold text-[10px]"
                          : "text-red-400 font-bold text-[10px]"
                      }
                    >
                      {res.passed ? "PASSED" : "FAILED"}
                    </span>
                  </div>

                  <p className="text-slate-300 font-sans text-xs font-medium pl-6">{res.details}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-20 text-center text-slate-400 font-mono text-xs bg-[#1e293b] border border-slate-700/60 rounded-3xl p-8 space-y-3">
            <Sparkles className="h-8 w-8 text-[#D4AF37] mx-auto" />
            <p>Click "Execute 6-Stage Audit" to run full pipeline integration tests.</p>
            <p className="text-[10px] text-slate-500">
              Tests: Checkout $\rightarrow$ Payment $\rightarrow$ Fulfillment $\rightarrow$ 3PL
              Dispatch $\rightarrow$ GST PDF Invoice $\rightarrow$ RMA Restock & Wallet Refund.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
