"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  Code2,
  GitPullRequest,
  Check,
  Globe,
} from "lucide-react";

interface CiJobStep {
  jobName: string;
  runnerOs: string;
  durationMs: number;
  status: "PASSED" | "FAILED";
  summary: string;
}

export default function CiPipelineStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const executeCiSimulation = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/testing/ci-pipeline/run", {
        method: "POST",
      });
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Execute CI pipeline simulation error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeCiSimulation();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <GitPullRequest className="h-4 w-4" />
              <span>GitHub Actions Workflows (.github/workflows/ci.yml)</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Continuous Integration (CI) Pipeline Studio
            </h1>
          </div>

          <button
            onClick={executeCiSimulation}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Simulate CI Pipeline Pass</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              CI Workflow Status
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6" />
              <span>{report?.overallStatus || "SUCCESS"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Pull Request checks passing before main branch merge.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Jobs Executed
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Code2 className="h-5 w-5 text-indigo-400" />
              <span>2 Jobs (Vitest + Playwright)</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Parallel execution on ubuntu-latest runners.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Trigger Event
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <GitPullRequest className="h-5 w-5 text-amber-400" />
              <span>pull_request</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">Target branch: main / develop.</p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Total Pipeline Latency
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-emerald-400" />
              <span>{(report?.totalDurationMs / 1000).toFixed(1) || "2.9"} s</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              pnpm workspace & Playwright binary cache active.
            </p>
          </div>
        </div>

        {/* Step-by-Step CI Job Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Globe className="h-4 w-4 text-indigo-400" />
            <span>GitHub Actions Runner Job Breakdown ({report?.jobs?.length || 0})</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.jobs.map((job: CiJobStep, idx: number) => (
                <div
                  key={idx}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {job.status}
                      </span>
                      <span className="font-bold text-white text-sm">{job.jobName}</span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Runner: {job.runnerOs} ({job.durationMs}ms)
                    </span>
                  </div>

                  <p className="text-slate-300 font-sans text-xs leading-relaxed pt-1">
                    {job.summary}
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
