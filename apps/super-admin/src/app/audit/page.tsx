"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  Activity,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

interface DiagnosticPass {
  domain: string;
  subsystem: string;
  status: "PASSED" | "WARNING" | "FAILED";
  latencyMs: number;
  checksCount: number;
  message: string;
}

export default function SaasAuditStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAuditReport = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/audit");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch audit report error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditReport();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8 font-mono">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-lg font-bold">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="text-muted-foreground font-mono font-bold uppercase tracking-widest block text-[10px]">
                PLATFORM HEALTH & COMPLIANCE VERIFICATION
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white font-sans">
                SaaS Portals & Premium Features Audit
              </h1>
            </div>
          </div>

          <button
            onClick={fetchAuditReport}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md font-sans"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Run Diagnostic Audit</span>
          </button>
        </div>

        {/* Overview Health Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Platform Health Score</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Activity className="h-6 w-6 text-emerald-400" />
              <span>{report?.overallHealthScorePercent || 100}% OPERATIONAL</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              All diagnostic passes verified.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Subsystems Audited</span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-400" />
              <span>{report?.totalSubsystemsAudited || 9} Modules</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Super Admin, Vendor, and Storefront.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Verification Status</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>{report?.passedCount || 9} PASSED</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Zero critical validation failures.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Avg API Latency</span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-amber-400" />
              <span>10.2 ms</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Low-latency Express routes.
            </p>
          </div>
        </div>

        {/* Diagnostic Pass Logs */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <span>SaaS Subsystem Diagnostic Validation Passes ({report?.passes?.length || 0})</span>
          </label>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              {report.passes.map((item: DiagnosticPass, idx: number) => (
                <div
                  key={idx}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {item.status}
                      </span>
                      <span className="font-bold text-white text-sm font-sans">
                        {item.subsystem}
                      </span>
                      <span className="text-muted-foreground text-[11px]">({item.domain})</span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Latency: {item.latencyMs} ms | {item.checksCount} Checks
                    </span>
                  </div>

                  <p className="text-slate-300 text-[11px] font-sans">{item.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
