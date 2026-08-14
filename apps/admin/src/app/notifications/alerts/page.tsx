"use client";

import React, { useState } from "react";
import {
  BellRing,
  AlertTriangle,
  Boxes,
  RotateCcw,
  ShieldAlert,
  Send,
  Loader2,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

interface AlertResult {
  category: string;
  severity: string;
  targetDepartment: string;
  recipientsNotifiedCount: number;
  enqueuedJobsCount: number;
  jobIds: string[];
  alertTimestamp: string;
}

export default function SystemAlertsStudio() {
  const [category, setCategory] = useState<string>("LOW_STOCK_WARNING");
  const [severity, setSeverity] = useState<string>("CRITICAL");
  const [targetDepartment, setTargetDepartment] = useState<string>("WAREHOUSE");
  const [title, setTitle] = useState<string>(
    "Low Stock Warning: Heavyweight 320 GSM Drop-Shoulder Tee (Size L)"
  );
  const [message, setMessage] = useState<string>(
    "Current stock has dropped below 15 units at Primary Warehouse (WH-HYD-01). Immediate purchase order required to prevent stockout."
  );
  const [entityId, setEntityId] = useState<string>("SKU-320-L-BLK");

  const [triggering, setTriggering] = useState<boolean>(false);
  const [result, setResult] = useState<AlertResult | null>(null);

  const handleTriggerAlert = async () => {
    setTriggering(true);
    setResult(null);
    try {
      const res = await fetch("http://localhost:4001/api/notifications/alerts/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          category,
          severity,
          targetDepartment,
          entityId,
          title,
          message,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResult(json.data);
      }
    } catch (err: any) {
      alert(`Alert Error: ${err.message}`);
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
              <AlertTriangle className="h-4 w-4" />
              <span>Internal Operational Escalation Routing Engine</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              System & Employee Alert Workflows Studio
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Alert Configuration Panel (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <ShieldAlert className="h-4 w-4 text-indigo-400" />
              <span>Trigger Operational Alert</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Alert Category
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    {
                      id: "LOW_STOCK_WARNING",
                      label: "Low Stock Inventory Warning",
                      dept: "WAREHOUSE",
                      icon: Boxes,
                    },
                    {
                      id: "NEW_RMA_REQUEST",
                      label: "New RMA Return Request",
                      dept: "CUSTOMER_CARE",
                      icon: RotateCcw,
                    },
                    {
                      id: "HIGH_RISK_SECURITY",
                      label: "High-Risk Security Event",
                      dept: "SECURITY",
                      icon: ShieldCheck,
                    },
                  ].map((c) => {
                    const IconComp = c.icon;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setCategory(c.id);
                          setTargetDepartment(c.dept);
                          if (c.id === "LOW_STOCK_WARNING") {
                            setTitle("Low Stock Warning: Heavyweight 320 GSM Tee (Size L)");
                            setMessage(
                              "Current stock has dropped below 15 units at Primary Warehouse (WH-HYD-01)."
                            );
                            setEntityId("SKU-320-L-BLK");
                          } else if (c.id === "NEW_RMA_REQUEST") {
                            setTitle("New RMA Return Request Created (#RMA-7821)");
                            setMessage("Customer requested size exchange for Order #ORD-9281.");
                            setEntityId("RMA-7821");
                          } else {
                            setTitle("High-Risk Security Alert: Multiple Failed Login Attempts");
                            setMessage(
                              "Detected 10+ failed admin login attempts from IP 185.220.101.4."
                            );
                            setEntityId("SEC-LOG-992");
                          }
                        }}
                        className={`p-3 rounded-xl border text-left font-bold text-xs flex items-center justify-between transition-all ${
                          category === c.id
                            ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                            : "bg-[#0f172a] text-slate-400 border-slate-700/80 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <IconComp className="h-4 w-4" />
                          <span>{c.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Severity Level
                  </label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono text-[11px]"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Target Department
                  </label>
                  <input
                    type="text"
                    value={targetDepartment}
                    onChange={(e) => setTargetDepartment(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Alert Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Alert Message Details
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono leading-relaxed"
                />
              </div>

              <button
                onClick={handleTriggerAlert}
                disabled={triggering}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {triggering ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Dispatch Operational System Alert</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Alert Routing Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Employee Escalation Routing Output</span>
            </h2>

            {!result ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <AlertTriangle className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Select an alert category and click 'Dispatch Operational System Alert' to simulate
                  department notifications
                </span>
              </div>
            ) : (
              <div className="space-y-4 font-sans text-xs">
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-sm">
                      Category: {result.category}
                    </span>
                    <span className="px-2.5 py-0.5 bg-red-500/10 border border-red-500/30 text-red-400 font-bold rounded font-mono text-[10px]">
                      SEVERITY: {result.severity}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-slate-300 font-mono pt-1 text-[11px]">
                    <span>Target Dept: {result.targetDepartment}</span>
                    <span>â€¢</span>
                    <span>Recipients: {result.recipientsNotifiedCount} Employee(s)</span>
                  </div>

                  <div className="pt-2 font-mono text-[11px] text-slate-300 space-y-1">
                    <span className="text-slate-500 text-[10px] block">
                      ENQUEUED WORKER DISPATCHES:
                    </span>
                    {result.jobIds.map((id, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between p-2 bg-slate-800/60 rounded-lg"
                      >
                        <span className="font-bold text-emerald-400">DISPATCH JOB</span>
                        <span>{id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
