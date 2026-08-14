"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Loader2,
  Send,
  Sparkles,
  Percent,
  Clock,
} from "lucide-react";

interface ChannelStat {
  channel: string;
  sentCount: number;
  successRate: number;
}

interface AuditReport {
  totalDispatches: number;
  deliveredCount: number;
  failedCount: number;
  queuedCount: number;
  deliverySuccessRate: number;
  channelBreakdown: ChannelStat[];
  recentLogs: any[];
  auditedAt: string;
}

export default function NotificationDeliveryAuditStudio() {
  const [report, setReport] = useState<AuditReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAuditReport = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/notifications/audit");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch delivery audit error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditReport();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Activity className="h-4 w-4" />
              <span>Multi-Channel Delivery Rates & Performance Benchmarking</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Notification Delivery & Performance Audit Studio
            </h1>
          </div>

          <button
            onClick={fetchAuditReport}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Delivery Metrics</span>
          </button>
        </div>

        {/* Metrics Overview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Overall Delivery Success</span>
              <Percent className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {report?.deliverySuccessRate || 100}%
            </div>
            <div className="text-[11px] text-slate-400">Successful driver transmissions</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Total Dispatches</span>
              <Send className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {report?.totalDispatches || 4}
            </div>
            <div className="text-[11px] text-slate-400">Across all notification channels</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Delivered Messages</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {report?.deliveredCount || 4}
            </div>
            <div className="text-[11px] text-slate-400">Confirmed provider status</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Failed Dispatches</span>
              <AlertTriangle className="h-4 w-4 text-red-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-red-400">
              {report?.failedCount || 0}
            </div>
            <div className="text-[11px] text-slate-400">Driver errors or timeouts</div>
          </div>
        </div>

        {/* Channel Performance Breakdown */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Channel Driver Delivery Breakdown</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            {report?.channelBreakdown.map((cb) => (
              <div
                key={cb.channel}
                className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-1.5"
              >
                <span className="font-bold text-white text-xs block">{cb.channel}</span>
                <div className="flex justify-between items-center text-[11px] pt-1">
                  <span className="text-slate-400">{cb.sentCount} Dispatches</span>
                  <span className="text-emerald-400 font-bold">{cb.successRate}% Success</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Dispatch Audit Logs */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Clock className="h-4 w-4 text-emerald-400" />
            <span>Recent Provider Dispatch Audit Logs</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-3 font-mono text-xs">
              {report.recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-1.5"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white font-sans">{log.recipient}</span>
                    <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                      {log.channel} • {log.status}
                    </span>
                  </div>

                  <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                    <span>Driver: {log.providerUsed}</span>
                    <span>Ref: {log.externalMsgId || "N/A"}</span>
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
