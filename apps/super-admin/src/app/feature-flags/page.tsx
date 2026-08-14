"use client";

import React, { useState, useEffect } from "react";
import {
  SlidersHorizontal,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Layers,
  Cpu,
} from "lucide-react";

interface FlagItem {
  flagKey: string;
  moduleName: string;
  category: string;
  globalEnabled: boolean;
  tierEntitlements: {
    STARTER: boolean;
    GROWTH_PLUS: boolean;
    ENTERPRISE_PRO: boolean;
  };
  tenantOverridesCount: number;
}

export default function FeatureFlagsStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  const fetchFlags = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/feature-flags");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch feature flags error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlags();
  }, []);

  const handleToggleGlobal = async (flagKey: string, currentStatus: boolean) => {
    setUpdatingKey(flagKey);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/feature-flags/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flagKey,
          globalEnabled: !currentStatus,
        }),
      });
      const json = await res.json();
      if (json.success) {
        fetchFlags();
      }
    } catch (err) {
      console.error("Toggle flag error:", err);
    } finally {
      setUpdatingKey(null);
    }
  };

  const handleToggleTier = async (
    flagKey: string,
    tier: "STARTER" | "GROWTH_PLUS" | "ENTERPRISE_PRO",
    currentVal: boolean
  ) => {
    setUpdatingKey(`${flagKey}-${tier}`);
    try {
      const res = await fetch("http://localhost:4001/api/superadmin/feature-flags/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flagKey,
          tierEntitlements: {
            [tier]: !currentVal,
          },
        }),
      });
      const json = await res.json();
      if (json.success) {
        fetchFlags();
      }
    } catch (err) {
      console.error("Toggle tier entitlement error:", err);
    } finally {
      setUpdatingKey(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-lg font-bold">
              <SlidersHorizontal className="h-6 w-6" />
            </div>
            <div>
              <span className="text-muted-foreground font-mono font-bold uppercase tracking-widest block text-[10px]">
                TIER ENTITLEMENTS & MODULE CONTROLS
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
                Global Feature Flags Engine Studio
              </h1>
            </div>
          </div>

          <button
            onClick={fetchFlags}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Feature Flags</span>
          </button>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Total Managed Flags
            </label>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <SlidersHorizontal className="h-6 w-6 text-emerald-400" />
              <span>{report?.totalFlags || 5} Flags</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Module entitlement controls active.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Globally Active Modules
            </label>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-indigo-400" />
              <span>{report?.activeFlagsCount || 5} Active</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Global feature flags enabled platform-wide.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Subscription Tiers Enforced
            </label>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>3 TIERS (Starter / Growth / Pro)</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Granular plan tier access rules.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <label className="text-xs font-bold uppercase block font-mono">
              Runtime Evaluation Latency
            </label>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-amber-400" />
              <span>&lt;0.4 ms</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Redis memory-cached flag lookups.
            </p>
          </div>
        </div>

        {/* Feature Flags & Tier Entitlements List */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Layers className="h-4 w-4 text-indigo-400" />
            <span>
              Platform Module Feature Flags & Subscription Tier Entitlements (
              {report?.flags?.length || 0})
            </span>
          </label>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.flags.map((flag: FlagItem) => (
                <div
                  key={flag.flagKey}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-3">
                        <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-[#D4AF37] font-bold rounded text-[10px]">
                          {flag.category}
                        </span>
                        <span className="font-bold text-white text-sm">{flag.moduleName}</span>
                      </div>
                      <div className="text-muted-foreground text-[11px]">
                        Flag Key: {flag.flagKey}
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleGlobal(flag.flagKey, flag.globalEnabled)}
                      disabled={updatingKey === flag.flagKey}
                      className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center space-x-2 text-xs ${
                        flag.globalEnabled
                          ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                          : "bg-red-500/10 border border-red-500/30 text-red-400"
                      }`}
                    >
                      {flag.globalEnabled ? (
                        <ToggleRight className="h-5 w-5" />
                      ) : (
                        <ToggleLeft className="h-5 w-5" />
                      )}
                      <span>{flag.globalEnabled ? "GLOBAL ENABLED" : "GLOBAL DISABLED"}</span>
                    </button>
                  </div>

                  {/* Tier Entitlements Row */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase block text-slate-400">
                      Subscription Plan Tier Access Rules
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                      {/* STARTER */}
                      <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl flex items-center justify-between">
                        <span className="text-slate-300 font-bold">Starter Plan</span>
                        <button
                          onClick={() =>
                            handleToggleTier(flag.flagKey, "STARTER", flag.tierEntitlements.STARTER)
                          }
                          disabled={updatingKey === `${flag.flagKey}-STARTER`}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                            flag.tierEntitlements.STARTER
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {flag.tierEntitlements.STARTER ? "ALLOWED" : "LOCKED"}
                        </button>
                      </div>

                      {/* GROWTH_PLUS */}
                      <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl flex items-center justify-between">
                        <span className="text-slate-300 font-bold">Growth Plus</span>
                        <button
                          onClick={() =>
                            handleToggleTier(
                              flag.flagKey,
                              "GROWTH_PLUS",
                              flag.tierEntitlements.GROWTH_PLUS
                            )
                          }
                          disabled={updatingKey === `${flag.flagKey}-GROWTH_PLUS`}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                            flag.tierEntitlements.GROWTH_PLUS
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {flag.tierEntitlements.GROWTH_PLUS ? "ALLOWED" : "LOCKED"}
                        </button>
                      </div>

                      {/* ENTERPRISE_PRO */}
                      <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl flex items-center justify-between">
                        <span className="text-slate-300 font-bold">Enterprise Pro</span>
                        <button
                          onClick={() =>
                            handleToggleTier(
                              flag.flagKey,
                              "ENTERPRISE_PRO",
                              flag.tierEntitlements.ENTERPRISE_PRO
                            )
                          }
                          disabled={updatingKey === `${flag.flagKey}-ENTERPRISE_PRO`}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                            flag.tierEntitlements.ENTERPRISE_PRO
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {flag.tierEntitlements.ENTERPRISE_PRO ? "ALLOWED" : "LOCKED"}
                        </button>
                      </div>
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
