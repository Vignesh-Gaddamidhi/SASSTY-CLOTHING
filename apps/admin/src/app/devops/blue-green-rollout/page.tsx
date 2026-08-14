"use client";

import React, { useState, useEffect } from "react";
import {
  RotateCcw,
  CheckCircle2,
  RefreshCw,
  Loader2,
  ShieldCheck,
  Zap,
  Code2,
  ArrowRightLeft,
  Server,
  Layers,
} from "lucide-react";

interface SlotStatus {
  slotColor: "BLUE" | "GREEN";
  versionTag: string;
  trafficWeightPercent: number;
  healthStatus: string;
  containerReplicas: number;
  activeSocketConnections: number;
  deployedAt: string;
}

export default function BlueGreenStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [switching, setSwitching] = useState<boolean>(false);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/devops/blue-green/status");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch Blue/Green status error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleTrafficSwitch = async (targetSlot: "BLUE" | "GREEN") => {
    setSwitching(true);
    try {
      const res = await fetch("http://localhost:4001/api/devops/blue-green/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetSlot }),
      });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        fetchStatus();
      }
    } catch (err) {
      console.error("Traffic switch error:", err);
    } finally {
      setSwitching(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ArrowRightLeft className="h-4 w-4 text-emerald-400" />
              <span>Zero-Downtime Blue/Green Rollout Strategy & Instant Rollback System</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Blue/Green Zero-Downtime Studio
            </h1>
          </div>

          <button
            onClick={fetchStatus}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Deployment Status</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Active Production Slot
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              <span>SLOT {report?.activeProductionSlot || "BLUE"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Currently serving 100% of live HTTP & WebSocket traffic.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Ingress Traffic Split
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-400" />
              <span>{report?.ingressTrafficWeight || "100% Blue / 0% Green"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Atomic Nginx / AWS ALB ingress weight switching.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Live Connection Retention
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>{report?.zeroDowntimeConnectionsRetainedPercent || 100}% ZERO DROPS</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              In-flight transactions complete without socket drops.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              1-Click Rollback Ready
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>INSTANT ROLLBACK</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Instant reversion to previous environment in &lt;1 second.
            </p>
          </div>
        </div>

        {/* Dual Slot Environments Cards */}
        {loading || !report ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* BLUE SLOT */}
            <div
              className={`p-6 lg:p-8 rounded-3xl border shadow-xl space-y-4 ${report.activeProductionSlot === "BLUE" ? "bg-[#0f172a] border-emerald-500/50 shadow-emerald-500/10" : "bg-[#1e293b] border-slate-700/60 opacity-80"}`}
            >
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="h-3 w-3 rounded-full bg-blue-500 animate-ping"></span>
                  <span className="text-base font-bold uppercase tracking-wider text-white">
                    BLUE ENVIRONMENT SLOT
                  </span>
                </div>
                <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/40 text-blue-300 font-mono font-bold text-xs rounded-lg">
                  {report.blueSlot.trafficWeightPercent}% TRAFFIC
                </span>
              </div>

              <div className="space-y-2 font-mono text-xs text-slate-300">
                <div>
                  Version Tag: <strong className="text-white">{report.blueSlot.versionTag}</strong>
                </div>
                <div>
                  Health:{" "}
                  <strong className="text-emerald-400">{report.blueSlot.healthStatus}</strong>
                </div>
                <div>
                  Replicas:{" "}
                  <strong className="text-indigo-400">
                    {report.blueSlot.containerReplicas} Pods
                  </strong>
                </div>
                <div>
                  Active Sockets:{" "}
                  <strong className="text-amber-400">
                    {report.blueSlot.activeSocketConnections} Connections
                  </strong>
                </div>
              </div>

              <button
                onClick={() => handleTrafficSwitch("BLUE")}
                disabled={switching || report.activeProductionSlot === "BLUE"}
                className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${report.activeProductionSlot === "BLUE" ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg"}`}
              >
                <ArrowRightLeft className="h-4 w-4" />
                <span>Switch 100% Traffic To Blue Slot</span>
              </button>
            </div>

            {/* GREEN SLOT */}
            <div
              className={`p-6 lg:p-8 rounded-3xl border shadow-xl space-y-4 ${report.activeProductionSlot === "GREEN" ? "bg-[#0f172a] border-emerald-500/50 shadow-emerald-500/10" : "bg-[#1e293b] border-slate-700/60 opacity-80"}`}
            >
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="h-3 w-3 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-base font-bold uppercase tracking-wider text-white">
                    GREEN ENVIRONMENT SLOT
                  </span>
                </div>
                <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono font-bold text-xs rounded-lg">
                  {report.greenSlot.trafficWeightPercent}% TRAFFIC
                </span>
              </div>

              <div className="space-y-2 font-mono text-xs text-slate-300">
                <div>
                  Version Tag: <strong className="text-white">{report.greenSlot.versionTag}</strong>
                </div>
                <div>
                  Health:{" "}
                  <strong className="text-emerald-400">{report.greenSlot.healthStatus}</strong>
                </div>
                <div>
                  Replicas:{" "}
                  <strong className="text-indigo-400">
                    {report.greenSlot.containerReplicas} Pods
                  </strong>
                </div>
                <div>
                  Active Sockets:{" "}
                  <strong className="text-amber-400">
                    {report.greenSlot.activeSocketConnections} Connections
                  </strong>
                </div>
              </div>

              <button
                onClick={() => handleTrafficSwitch("GREEN")}
                disabled={switching || report.activeProductionSlot === "GREEN"}
                className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${report.activeProductionSlot === "GREEN" ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg"}`}
              >
                <ArrowRightLeft className="h-4 w-4" />
                <span>Switch 100% Traffic To Green Slot</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
