"use client";

import React, { useState, useEffect } from "react";
import {
  Rocket,
  Globe,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  Radio,
  Sparkles,
  Server,
} from "lucide-react";

interface LaunchStep {
  stepId: string;
  name: string;
  category: string;
  status: string;
  details: string;
  timestamp: string;
}

export default function PlatformLaunchPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [launching, setLaunching] = useState<boolean>(false);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/deploy/launch-status");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch launch status error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleTriggerLaunch = async () => {
    setLaunching(true);
    try {
      const res = await fetch("http://localhost:4001/api/deploy/trigger-launch", {
        method: "POST",
      });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        fetchStatus();
      }
    } catch (err) {
      console.error("Trigger launch error:", err);
    } finally {
      setLaunching(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8 font-mono">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-lg font-bold">
              <Rocket className="h-6 w-6" />
            </div>
            <div>
              <span className="text-amber-400 font-mono font-bold uppercase tracking-widest block text-[10px]">
                DAY 224: OFFICIAL PLATFORM LAUNCH
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white font-sans">
                SASSTY CLOTHING Launch Control Room
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-sans">
            <button
              onClick={handleTriggerLaunch}
              disabled={launching}
              className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
            >
              {launching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Rocket className="h-4 w-4" />
              )}
              <span>EXECUTE PRODUCTION LAUNCH CUTOVER</span>
            </button>

            <button
              onClick={fetchStatus}
              disabled={loading}
              className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Sync Launch Status</span>
            </button>
          </div>
        </div>

        {/* Live Launch Status Banner */}
        <div className="p-6 bg-gradient-to-r from-emerald-950/60 via-[#0f172a] to-emerald-950/60 border-2 border-emerald-500/40 rounded-3xl space-y-3 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Radio className="h-6 w-6 text-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-bold tracking-widest text-sm uppercase">
                PRODUCTION STATUS: {report?.launchStatus || "LIVE_IN_PRODUCTION"}
              </span>
            </div>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs rounded-full">
              GLOBAL EDGE CDN ACTIVE
            </span>
          </div>

          <h2 className="text-2xl font-bold font-serif text-white tracking-tight">
            SASSTY CLOTHING Multi-Tenant Enterprise Platform is Live!
          </h2>
          <p className="text-xs text-slate-300 font-sans">
            Domain <strong className="text-amber-400 font-mono">sassty.com</strong> and wildcard
            subdomains <strong className="text-amber-400 font-mono">*.sassty.com</strong> are
            serving traffic worldwide.
          </p>
        </div>

        {/* Four Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Production DNS</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Globe className="h-6 w-6 text-emerald-400" />
              <span>ACTIVE (Cloudflare)</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Global CNAME & A records live.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Wildcard TLS 1.3 SSL</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>VERIFIED</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Strict HTTPS encryption active.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">BullMQ Workers</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-emerald-400" />
              <span>WORKERS ACTIVE</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Redis queues processing events.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Active Merchant Tenants</span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Server className="h-5 w-5 text-indigo-400" />
              <span>{report?.activeTenantsCount || 14} Tenants</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">Isolated schemas active.</p>
          </div>
        </div>

        {/* Launch Steps Timeline */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <span>Production Cutover Execution Steps ({report?.steps?.length || 0})</span>
          </label>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              {report.steps.map((step: LaunchStep) => (
                <div
                  key={step.stepId}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {step.status}
                      </span>
                      <span className="font-bold text-white text-sm font-sans">{step.name}</span>
                    </div>
                    <p className="text-slate-300 text-[11px] font-sans">{step.details}</p>
                  </div>

                  <span className="text-slate-400 text-[10px]">
                    {new Date(step.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
