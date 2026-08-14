"use client";

import React, { useState } from "react";
import {
  Bell,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Mail,
  Building2,
  ArrowLeft,
  ShieldAlert,
  Check,
  Zap,
} from "lucide-react";
import Link from "next/link";

interface StockAlertItem {
  id: string;
  variantSku: string;
  productTitle: string;
  warehouseName: string;
  currentStock: number;
  threshold: number;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
  isResolved: boolean;
  notifiedAdmins: string[];
  createdAt: string;
}

const INITIAL_ALERTS: StockAlertItem[] = [
  {
    id: "alt-01",
    variantSku: "SST-TUX-SILK-M-BLK",
    productTitle: "Structured Silk Tuxedo Blazer",
    warehouseName: "Hyderabad Central Atelier Hub",
    currentStock: 3,
    threshold: 10,
    severity: "CRITICAL",
    isResolved: false,
    notifiedAdmins: ["admin@sassty.com", "inventory@sassty.com"],
    createdAt: "2026-08-05 10:15",
  },
  {
    id: "alt-02",
    variantSku: "VAL-BOT-BOOT-42-BLK",
    productTitle: "Italian Calfskin Leather Chelsea Boots",
    warehouseName: "Bengaluru Flagship Store Vault",
    currentStock: 6,
    threshold: 15,
    severity: "HIGH",
    isResolved: false,
    notifiedAdmins: ["admin@sassty.com"],
    createdAt: "2026-08-05 09:30",
  },
  {
    id: "alt-03",
    variantSku: "NOM-DEN-14OZ-32-RAW",
    productTitle: "Japanese 14oz Raw Selvedge Denim",
    warehouseName: "Gandhinagar Logistics Node",
    currentStock: 8,
    threshold: 12,
    severity: "MEDIUM",
    isResolved: false,
    notifiedAdmins: ["inventory@sassty.com"],
    createdAt: "2026-08-04 18:45",
  },
];

export default function AutomatedStockAlertsPage() {
  const [alerts, setAlerts] = useState<StockAlertItem[]>(INITIAL_ALERTS);
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState("");

  const handleRunBackgroundCheck = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanMessage(
        "Automated scanner executed cleanly. Checked 420 active SKUs across 3 warehouse hubs. Email notifications sent to designated admins!"
      );
      setTimeout(() => setScanMessage(""), 4500);
    }, 1200);
  };

  const handleResolveAlert = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, isResolved: true } : a)));
  };

  const activeAlerts = alerts.filter((a) => !a.isResolved);
  const resolvedAlerts = alerts.filter((a) => a.isResolved);

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-6 gap-4">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            AUTOMATED LOW-STOCK ALERTS & NOTIFICATIONS
          </h1>
        </div>

        <button
          onClick={handleRunBackgroundCheck}
          disabled={isScanning}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest flex items-center space-x-2 shadow-md rounded-lg transition-colors"
        >
          <RefreshCw className={`h-4 w-4 ${isScanning ? "animate-spin" : ""}`} />
          <span>{isScanning ? "SCANNING WAREHOUSES..." : "TRIGGER BACKGROUND AUDIT"}</span>
        </button>
      </div>

      {scanMessage && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>{scanMessage}</span>
        </div>
      )}

      {/* Low-Stock Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-1 shadow-md rounded-2xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            ACTIVE LOW-STOCK VIOLATIONS
          </span>
          <p className="font-serif text-2xl font-bold text-red-400">
            {activeAlerts.length} Active Alerts
          </p>
          <p className="text-xs text-slate-400">Requires inventory re-order or PO dispatch.</p>
        </div>

        <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-1 shadow-md rounded-2xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            CRITICAL THRESHOLD BREACHES
          </span>
          <p className="font-serif text-2xl font-bold text-amber-400">
            {activeAlerts.filter((a) => a.severity === "CRITICAL").length} Critical SKUs
          </p>
          <p className="text-xs text-slate-400">Stock is below 5 units in primary warehouse.</p>
        </div>

        <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-1 shadow-md rounded-2xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            AUTOMATED NOTIFICATION STATUS
          </span>
          <p className="font-serif text-2xl font-bold text-emerald-400 flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-400" /> ACTIVE (EVERY 15M)
          </p>
          <p className="text-xs text-slate-400">
            Background worker active via SMTP & In-App webhooks.
          </p>
        </div>
      </div>

      {/* Active Alerts Table */}
      <div className="space-y-4">
        <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-white">
          <ShieldAlert className="h-5 w-5 text-amber-400" />
          <span>UNRESOLVED STOCK ALERTS ({activeAlerts.length})</span>
        </h2>

        <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                <th className="p-4">Item & Variant SKU</th>
                <th className="p-4">Warehouse Location</th>
                <th className="p-4">Current Stock / Threshold</th>
                <th className="p-4">Severity</th>
                <th className="p-4">Notified Recipients</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {activeAlerts.map((alt) => (
                <tr key={alt.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold uppercase text-white">{alt.productTitle}</p>
                    <p className="font-mono text-[11px] text-indigo-400">{alt.variantSku}</p>
                  </td>

                  <td className="p-4 font-semibold text-slate-300 flex items-center gap-1.5 pt-6">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                    <span>{alt.warehouseName}</span>
                  </td>

                  <td className="p-4">
                    <span className="font-bold text-red-400 text-sm">
                      {alt.currentStock} Units{" "}
                    </span>
                    <span className="text-slate-400 font-semibold">
                      (Min Safety: {alt.threshold})
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest border rounded-full ${
                        alt.severity === "CRITICAL"
                          ? "bg-red-500/10 text-red-400 border-red-500/30"
                          : alt.severity === "HIGH"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                      }`}
                    >
                      {alt.severity}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center space-x-1 text-[11px] font-mono text-slate-400">
                      <Mail className="h-3 w-3 text-amber-400" />
                      <span>{alt.notifiedAdmins.join(", ")}</span>
                    </div>
                  </td>

                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleResolveAlert(alt.id)}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1 font-bold text-[10px] uppercase text-white rounded-lg transition-colors"
                    >
                      Mark Resolved
                    </button>
                  </td>
                </tr>
              ))}

              {activeAlerts.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 font-bold uppercase">
                    All inventory levels are optimal! Zero low-stock violations detected.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Resolved Alerts Log */}
      {resolvedAlerts.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-slate-400">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span>RECENTLY RESOLVED ALERTS ({resolvedAlerts.length})</span>
          </h2>

          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs opacity-75">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                  <th className="p-3">Variant SKU</th>
                  <th className="p-3">Warehouse</th>
                  <th className="p-3 text-center">Resolution Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {resolvedAlerts.map((alt) => (
                  <tr key={alt.id}>
                    <td className="p-3 font-mono font-bold text-white">{alt.variantSku}</td>
                    <td className="p-3 text-slate-300">{alt.warehouseName}</td>
                    <td className="p-3 text-center">
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-bold uppercase rounded-full">
                        RESOLVED & RESTOCKED
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
