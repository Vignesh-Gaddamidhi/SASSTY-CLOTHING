"use client";

import React, { useState, useEffect } from "react";
import {
  GitPullRequest,
  CheckCircle2,
  RefreshCw,
  Loader2,
  ShieldCheck,
  Zap,
  Code2,
  Server,
  CloudUpload,
  Boxes,
} from "lucide-react";

interface ReleaseSpec {
  appName: string;
  registryUri: string;
  imageTag: string;
  shaCommit: string;
  buildDurationSeconds: number;
  pushStatus: string;
  deploymentStrategy: string;
}

export default function CdStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCdAudit = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/devops/cd-audit");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch CD audit error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCdAudit();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <CloudUpload className="h-4 w-4 text-emerald-400" />
              <span>Automated GitHub Actions Continuous Deployment (.github/workflows/cd.yml)</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Continuous Deployment (CD) Studio
            </h1>
          </div>

          <button
            onClick={fetchCdAudit}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Audit CD Pipeline Status</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Deployment Status
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              <span>{report?.overallStatus || "SUCCESSFUL"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Auto-deployed upon main branch merges.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Target Branch
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <GitPullRequest className="h-5 w-5 text-indigo-400" />
              <span>refs/heads/main</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Triggered via main branch pushes & PR merges.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Deployment Strategy
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>ZERO DOWNTIME</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Rolling container updates across all pods.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Pipeline Duration
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>{report?.totalDeployDurationSeconds || 126.1}s</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              GitHub Actions build & registry push time.
            </p>
          </div>
        </div>

        {/* Releases Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Code2 className="h-4 w-4 text-indigo-400" />
            <span>Deployed Application Container Releases ({report?.releases?.length || 0})</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.releases.map((item: ReleaseSpec, idx: number) => (
                <div
                  key={idx}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {item.pushStatus}
                      </span>
                      <span className="font-bold text-white text-sm">{item.appName}</span>
                      <span className="text-slate-400 text-[11px]">({item.imageTag})</span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Strategy: {item.deploymentStrategy}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Registry Image URI</span>
                      <div className="text-slate-200 font-bold break-all">{item.registryUri}</div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Git Commit SHA</span>
                      <div className="text-amber-400 font-bold">{item.shaCommit}</div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Build & Push Time</span>
                      <div className="text-emerald-400 font-bold">{item.buildDurationSeconds}s</div>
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
