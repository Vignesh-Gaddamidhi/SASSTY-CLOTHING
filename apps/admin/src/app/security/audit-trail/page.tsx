"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Loader2,
  Search,
  Filter,
  Lock,
  Globe,
  UserCheck,
  Clock,
  Code2,
  ShieldAlert,
} from "lucide-react";

interface AuditLogEntry {
  id: string;
  tenantId: string;
  userId?: string;
  actorEmail?: string;
  action: string;
  resource: string;
  severity: "INFO" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  ipAddress: string;
  userAgent: string;
  geoSignature?: string;
  payload?: any;
  statusCode: number;
  timestamp: string;
}

export default function SecurityAuditStudioPage() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [severityFilter, setSeverityFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const fetchAuditLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:4001/api/security/audit-trail?severity=${severityFilter}&actor=${encodeURIComponent(searchQuery)}`
      );
      const json = await res.json();
      if (json.success && json.data) {
        setLogs(json.data.logs || []);
      }
    } catch (err) {
      console.error("Fetch security audit trail error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
  }, [severityFilter]);

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "CRITICAL":
        return "bg-red-500/10 border-red-500/30 text-red-400";
      case "HIGH":
        return "bg-amber-500/10 border-amber-500/30 text-amber-400";
      case "MEDIUM":
        return "bg-indigo-500/10 border-indigo-500/30 text-indigo-400";
      default:
        return "bg-slate-500/10 border-slate-500/30 text-slate-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="h-4 w-4" />
              <span>Enterprise Immutable Audit Trail & Threat Prevention</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Security Audit Trail Studio
            </h1>
          </div>

          <button
            onClick={fetchAuditLogs}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Audit Logs</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <div className="flex items-center space-x-2 bg-[#0f172a] border border-slate-700 px-3 py-2 rounded-xl text-xs">
              <Filter className="h-4 w-4 text-indigo-400" />
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="bg-transparent text-white font-bold outline-none text-xs"
              >
                <option value="ALL">All Severity Levels</option>
                <option value="CRITICAL">CRITICAL</option>
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="INFO">INFO</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-[#0f172a] border border-slate-700 px-3 py-2 rounded-xl text-xs w-full sm:w-80">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchAuditLogs()}
              placeholder="Search actor email, IP or action..."
              className="bg-transparent text-white placeholder:text-slate-500 outline-none w-full"
            />
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <ShieldAlert className="h-4 w-4 text-indigo-400" />
            <span>Immutable Administrative Modification Logs ({logs.length})</span>
          </h2>

          {loading ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-3 font-sans text-xs">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span
                        className={`px-2.5 py-0.5 border font-mono font-bold text-[10px] rounded ${getSeverityBadge(log.severity)}`}
                      >
                        {log.severity}
                      </span>
                      <span className="font-bold text-white font-mono">{log.action}</span>
                      <span className="text-slate-400 text-[11px] font-mono">({log.resource})</span>
                    </div>

                    <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-indigo-400" />
                        {new Date(log.timestamp).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-400 pt-1 font-mono">
                    <div className="flex items-center gap-1">
                      <UserCheck className="h-3.5 w-3.5 text-indigo-400" />
                      <span>
                        Actor:{" "}
                        <strong className="text-slate-200">
                          {log.actorEmail || "System Admin"}
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Globe className="h-3.5 w-3.5 text-indigo-400" />
                      <span>
                        IP: <strong className="text-slate-200">{log.ipAddress}</strong> (
                        {log.geoSignature || "India"})
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Code2 className="h-3.5 w-3.5 text-indigo-400" />
                      <span>
                        Status Code: <strong className="text-emerald-400">{log.statusCode}</strong>
                      </span>
                    </div>
                  </div>

                  {log.payload && (
                    <div className="p-2.5 bg-[#0b1120] border border-slate-800 rounded-xl font-mono text-[10px] text-slate-300 overflow-x-auto">
                      {JSON.stringify(log.payload)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
