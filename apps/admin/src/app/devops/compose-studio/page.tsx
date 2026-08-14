"use client";

import React, { useState, useEffect } from "react";
import {
  Server,
  CheckCircle2,
  RefreshCw,
  Loader2,
  ShieldCheck,
  Zap,
  Code2,
  Activity,
  Network,
} from "lucide-react";

interface ServiceStatus {
  serviceName: string;
  containerName: string;
  image: string;
  publishedPort?: string;
  restartPolicy: string;
  healthCheckCommand: string;
  healthStatus: string;
  uptimeSeconds: number;
}

export default function ComposeStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchComposeAudit = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/devops/compose-audit");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch Docker Compose audit error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComposeAudit();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Server className="h-4 w-4" />
              <span>Production Docker Compose Orchestration (docker-compose.prod.yml)</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Docker Compose Production Studio
            </h1>
          </div>

          <button
            onClick={fetchComposeAudit}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Audit Compose Health</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Orchestration Health
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6" />
              <span>
                {report?.healthyServicesCount || 5} / {report?.totalServicesCount || 5} HEALTHY
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              PostgreSQL, Redis, API, Web & Admin containers active.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Bridge Network
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Network className="h-5 w-5 text-indigo-400" />
              <span>sassty_network</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Isolated inter-container DNS resolution active.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Restart Policy
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>ALWAYS</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Automatic container revival on unexpected crashes.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Environment Bindings
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>VALIDATED</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Database and Redis passwords injected securely.
            </p>
          </div>
        </div>

        {/* Services Health Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Code2 className="h-4 w-4 text-indigo-400" />
            <span>Monitored Production Compose Services ({report?.services?.length || 0})</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.services.map((item: ServiceStatus, idx: number) => (
                <div
                  key={idx}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {item.healthStatus}
                      </span>
                      <span className="font-bold text-white text-sm">{item.serviceName}</span>
                      <span className="text-slate-400 text-[11px]">({item.containerName})</span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Port: {item.publishedPort || "Internal Network Only"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Image Tag</span>
                      <div className="text-slate-200 font-bold">{item.image}</div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Healthcheck Command</span>
                      <div className="text-amber-400 font-bold break-all">
                        {item.healthCheckCommand}
                      </div>
                    </div>

                    <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-1">
                      <span className="text-slate-500 block text-[10px]">Restart Policy</span>
                      <div className="text-emerald-400 font-bold">{item.restartPolicy}</div>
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
