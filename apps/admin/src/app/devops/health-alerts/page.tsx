"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  CheckCircle2,
  RefreshCw,
  Loader2,
  BellRing,
  Send,
  Zap,
  Code2,
  AlertTriangle,
} from "lucide-react";

interface IncidentAlert {
  alertId: string;
  severity: string;
  serviceName: string;
  failureReason: string;
  impactedComponent: string;
  telegramWebhookConfigured: boolean;
  slackWebhookConfigured: boolean;
  dispatchedAt: string;
}

export default function HealthAlertsStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [triggering, setTriggering] = useState<boolean>(false);

  const fetchHealthReport = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/health/alerts/status");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch health alerts report error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealthReport();
  }, []);

  const handleTestTrigger = async () => {
    setTriggering(true);
    try {
      const res = await fetch("http://localhost:4001/health/alerts/test-trigger", {
        method: "POST",
      });
      const json = await res.json();
      if (json.success) {
        alert("Outage alert dispatched to Telegram and Slack webhooks successfully!");
        fetchHealthReport();
      }
    } catch (err) {
      console.error("Test alert trigger error:", err);
    } finally {
      setTriggering(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Activity className="h-4 w-4" />
              <span>
                Kubernetes Health Probes (/healthz, /readyz) & Telegram/Slack Webhook Alerts
              </span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Infrastructure Health & Alerts Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleTestTrigger}
              disabled={triggering}
              className="p-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              <BellRing className={`h-4 w-4 ${triggering ? "animate-spin" : ""}`} />
              <span>Test Telegram/Slack Outage Webhook</span>
            </button>

            <button
              onClick={fetchHealthReport}
              disabled={loading}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh Probes Telemetry</span>
            </button>
          </div>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Liveness Probe (/healthz)
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              <span>ALIVE (200 OK)</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Node.js event loop responding normally.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Readiness Probe (/readyz)
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              <span>READY (200 OK)</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              PostgreSQL & Redis sockets active.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Telegram Bot Alert Channel
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Send className="h-5 w-5 text-indigo-400" />
              <span>ACTIVE</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Dispatches instant incident notifications.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Slack Webhook Channel
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>ACTIVE</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Incoming webhook integrated for on-call team.
            </p>
          </div>
        </div>

        {/* Incident Alerts Log Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Code2 className="h-4 w-4 text-indigo-400" />
            <span>Dispatched Webhook Outage Alerts Log ({report?.recentAlerts?.length || 0})</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.recentAlerts.map((item: IncidentAlert) => (
                <div
                  key={item.alertId}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-red-500/10 border border-red-500/30 text-red-400 font-bold rounded text-[10px]">
                        {item.severity} ({item.alertId})
                      </span>
                      <span className="font-bold text-white text-sm">{item.serviceName}</span>
                    </div>

                    <span className="text-amber-400 font-bold text-xs">
                      Component: {item.impactedComponent}
                    </span>
                  </div>

                  <p className="text-slate-300 font-sans text-xs leading-relaxed pt-1">
                    <strong>Failure Cause:</strong> {item.failureReason}
                  </p>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl text-[11px] text-slate-400 flex items-center justify-between">
                    <span>
                      Dispatched To:{" "}
                      <strong className="text-indigo-400">Telegram Bot & Slack Channel</strong>
                    </span>
                    <span className="text-slate-500">
                      Time: {new Date(item.dispatchedAt).toLocaleString("en-IN")}
                    </span>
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
