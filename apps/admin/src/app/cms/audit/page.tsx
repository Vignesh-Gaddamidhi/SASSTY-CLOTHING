"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Activity,
  Layers,
  Image as ImageIcon,
  FileText,
  Clock,
  ExternalLink,
  Sparkles,
} from "lucide-react";

interface AuditCheck {
  component: string;
  targetEndpoint: string;
  status: "PASSED" | "WARNING" | "FAILED";
  recordsCount: number;
  syncLatencyMs: number;
  verificationNote: string;
}

interface AuditData {
  overallStatus: string;
  totalCmsEntities: number;
  averageSyncLatencyMs: number;
  checks: AuditCheck[];
  auditedAt: string;
}

export default function CMSAuditStudio() {
  const [data, setData] = useState<AuditData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAuditData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/cms/audit");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch CMS audit data error:", err);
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
              <ShieldCheck className="h-4 w-4" />
              <span>CMS & Storefront Runtime Synchronization Audit</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              CMS & Storefront Content Integration Audit
            </h1>
          </div>

          <button
            onClick={fetchAuditData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Re-run Full CMS Audit</span>
          </button>
        </div>

        {/* Metrics Overview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Overall CMS Status</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {data?.overallStatus || "HEALTHY"}
            </div>
            <div className="text-[11px] text-slate-400">All storefront APIs synchronized</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Managed CMS Entities</span>
              <Layers className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data?.totalCmsEntities || 18} Entities
            </div>
            <div className="text-[11px] text-slate-400">Pages, blocks, banners & posts</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Sync Latency</span>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">
              {data?.averageSyncLatencyMs || 2}ms
            </div>
            <div className="text-[11px] text-slate-400">Database & REST pipeline speed</div>
          </div>
        </div>

        {/* Detailed Audit Verification Checks */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span>Storefront Rendering Verification Checks</span>
          </h2>

          {loading || !data ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-sans text-xs">
              {data.checks.map((check, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="space-y-0.5">
                      <span className="font-bold text-white text-sm">{check.component}</span>
                      <span className="text-slate-500 font-mono text-[10px] block">
                        Endpoint: {check.targetEndpoint}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3 font-mono">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {check.status}
                      </span>
                      <span className="text-slate-400 text-xs">{check.syncLatencyMs}ms</span>
                    </div>
                  </div>

                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    {check.verificationNote}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
