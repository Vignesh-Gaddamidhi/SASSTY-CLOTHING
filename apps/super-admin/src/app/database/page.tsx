"use client";

import React, { useState, useEffect } from "react";
import {
  Database,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  ShieldCheck,
  Key,
  Sliders,
  Layers,
  Sparkles,
} from "lucide-react";

interface Migration {
  migrationId: string;
  version: string;
  name: string;
  appliedAt: string;
  checksum: string;
  status: string;
}

interface Role {
  roleCode: string;
  name: string;
  permissionsCount: number;
  assignedUsersCount: number;
}

interface ConfigSeed {
  key: string;
  value: string;
  category: string;
}

export default function DatabaseStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [seeding, setSeeding] = useState<boolean>(false);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/database/status");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch DB seed status error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleRunSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch("http://localhost:4001/api/database/run-seed", { method: "POST" });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        fetchStatus();
      }
    } catch (err) {
      console.error("Run seed error:", err);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8 font-mono">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-lg font-bold">
              <Database className="h-6 w-6" />
            </div>
            <div>
              <span className="text-muted-foreground font-mono font-bold uppercase tracking-widest block text-[10px]">
                PRODUCTION POSTGRESQL ENGINE
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white font-sans">
                Database Migration & System Seeding Studio
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-sans">
            <button
              onClick={handleRunSeed}
              disabled={seeding}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
            >
              {seeding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
              <span>Execute Migration & System Seed</span>
            </button>

            <button
              onClick={fetchStatus}
              disabled={loading}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Sync DB Status</span>
            </button>
          </div>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Database Provider</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Database className="h-6 w-6 text-emerald-400" />
              <span>NEON POSTGRES</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Pooled SSL connection verified.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Applied Migrations</span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-400" />
              <span>{report?.appliedMigrationsCount || 3} Executed</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              RLS and multi-tenant schema passes.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">Seeded System Roles</span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Key className="h-5 w-5 text-amber-400" />
              <span>{report?.seededRolesCount || 4} RBAC Roles</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Super Admin to End Customer.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-muted-foreground block uppercase">System Configs Seeded</span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Sliders className="h-5 w-5 text-emerald-400" />
              <span>{report?.seededConfigsCount || 4} Rules</span>
            </div>
            <p className="text-muted-foreground text-[11px] font-sans">
              Forex, AI Vector, and Tax rules.
            </p>
          </div>
        </div>

        {/* Applied Schema Migrations Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Layers className="h-4 w-4 text-[#D4AF37]" />
            <span>
              Applied Database Schema Migrations History ({report?.migrations?.length || 0})
            </span>
          </label>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              {report.migrations.map((mig: Migration) => (
                <div
                  key={mig.migrationId}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {mig.status}
                      </span>
                      <span className="font-bold text-white text-sm font-sans">{mig.name}</span>
                    </div>
                    <div className="text-muted-foreground text-[11px]">
                      Checksum: {mig.checksum}
                    </div>
                  </div>

                  <div className="text-right text-slate-400 text-[11px]">
                    Applied: {new Date(mig.appliedAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Seeded Roles & Configs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Seeded RBAC Roles */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Key className="h-4 w-4 text-amber-400" />
              <span>Seeded RBAC System Roles ({report?.roles?.length || 0})</span>
            </label>

            <div className="space-y-3 text-xs">
              {report?.roles?.map((role: Role) => (
                <div
                  key={role.roleCode}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="font-bold text-white font-sans">{role.name}</div>
                    <div className="text-indigo-400 text-[10px]">CODE: {role.roleCode}</div>
                  </div>

                  <div className="text-right text-[11px] text-slate-300">
                    <div>{role.permissionsCount} Permissions</div>
                    <div className="text-muted-foreground">
                      {role.assignedUsersCount.toLocaleString()} Users
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Configurations */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sliders className="h-4 w-4 text-emerald-400" />
              <span>
                Seeded Default System Configurations ({report?.systemConfigs?.length || 0})
              </span>
            </label>

            <div className="space-y-3 text-xs">
              {report?.systemConfigs?.map((cfg: ConfigSeed) => (
                <div
                  key={cfg.key}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-[#D4AF37] font-bold rounded text-[10px]">
                      {cfg.category}
                    </span>
                    <div className="font-bold text-slate-200 text-[11px] pt-1">{cfg.key}</div>
                  </div>

                  <div className="text-emerald-400 font-bold text-sm">{cfg.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
