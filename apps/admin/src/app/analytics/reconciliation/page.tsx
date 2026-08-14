"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Wrench,
  DollarSign,
  Scale,
  FileCheck,
  Search,
  Loader2,
} from "lucide-react";

interface Discrepancy {
  orderId: string;
  orderNumber: string;
  transactionRef: string;
  gatewayTxId: string;
  orderGrandTotal: number;
  gatewayAmount: number;
  ledgerCreditTotal: number;
  ledgerDebitTotal: number;
  discrepancyType:
    "MISSING_LEDGER_ENTRY" | "AMOUNT_MISMATCH" | "UNVERIFIED_GATEWAY_WEBHOOK" | "BALANCED";
  status: "OK" | "AUDIT_FLAGGED";
  variance: number;
}

interface AuditSummary {
  reconciledCount: number;
  flaggedCount: number;
  totalAuditedAmount: number;
  totalVariance: number;
  discrepancies: Discrepancy[];
}

export default function FinanceAuditStudio() {
  const [audit, setAudit] = useState<AuditSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [repairingRef, setRepairingRef] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  const fetchAuditReport = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4001/api/payment/reconciliation/audit");
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to execute financial audit.");
      }

      setAudit(json.data);
    } catch (err: any) {
      setError(err.message || "An unexpected audit error occurred.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditReport();
  }, []);

  const handleRepairLedger = async (transactionRef: string) => {
    setRepairingRef(transactionRef);

    try {
      const res = await fetch("http://localhost:4001/api/payment/reconciliation/repair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          transactionRef,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to repair ledger record.");
      }

      // Re-run audit after repair
      await fetchAuditReport();
    } catch (err: any) {
      alert(`Repair failed: ${err.message}`);
    } finally {
      setRepairingRef(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="h-4 w-4" />
              <span>Automated Financial System Integrity</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Ledger Reconciliation & Audit Terminal
            </h1>
          </div>

          <button
            onClick={fetchAuditReport}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold uppercase tracking-wider"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-emerald-400" : ""}`} />
            <span>Run Real-Time Audit</span>
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Cross-Auditing Gateways, Ledgers, & Invoices...
            </span>
          </div>
        ) : audit ? (
          <div className="space-y-8">
            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#1e293b] border border-slate-700/60 p-5 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                  <span>Reconciled Transactions</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  {audit.reconciledCount}
                </div>
                <div className="text-[11px] text-slate-400">Fully balanced entries</div>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 p-5 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                  <span>Audit Flags / Discrepancies</span>
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-amber-400">
                  {audit.flaggedCount}
                </div>
                <div className="text-[11px] text-slate-400">Action required</div>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 p-5 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                  <span>Total Audited Volume</span>
                  <DollarSign className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-white">
                  ₹{audit.totalAuditedAmount.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400">Gross checked system volume</div>
              </div>

              <div className="bg-[#1e293b] border border-slate-700/60 p-5 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
                  <span>System Variance</span>
                  <Scale className="h-4 w-4 text-red-400" />
                </div>
                <div className="text-2xl font-bold font-mono text-red-400">
                  ₹{audit.totalVariance.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400">Total unhandled discrepancy</div>
              </div>
            </div>

            {/* Reconciliation Log Table */}
            <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">
                End-to-End System Reconciliation Log ({audit.discrepancies.length} Entries)
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                      <th className="py-3 px-3">Order / TxRef</th>
                      <th className="py-3 px-3">Gateway Ref</th>
                      <th className="py-3 px-3">Invoice Total</th>
                      <th className="py-3 px-3">Gateway Amount</th>
                      <th className="py-3 px-3">Ledger Cr / Dr</th>
                      <th className="py-3 px-3">Audit Status</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {audit.discrepancies.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-3">
                          <div className="font-bold text-white">{item.orderNumber}</div>
                          <div className="text-[10px] text-slate-400">{item.transactionRef}</div>
                        </td>
                        <td className="py-3 px-3 text-indigo-400">{item.gatewayTxId}</td>
                        <td className="py-3 px-3 text-slate-200">
                          ₹{item.orderGrandTotal.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-3 text-emerald-400">
                          ₹{item.gatewayAmount.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-3 text-slate-300">
                          <span className="text-emerald-400">Cr: ₹{item.ledgerCreditTotal}</span> /{" "}
                          <span className="text-indigo-400">Dr: ₹{item.ledgerDebitTotal}</span>
                        </td>
                        <td className="py-3 px-3">
                          {item.status === "OK" ? (
                            <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase">
                              <CheckCircle2 className="h-3 w-3" /> Reconciled
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase">
                              <AlertTriangle className="h-3 w-3" /> {item.discrepancyType}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right">
                          {item.status === "AUDIT_FLAGGED" ? (
                            <button
                              onClick={() => handleRepairLedger(item.transactionRef)}
                              disabled={repairingRef === item.transactionRef}
                              className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ml-auto transition-all shadow-md"
                            >
                              {repairingRef === item.transactionRef ? (
                                <Loader2 className="h-3 w-3 animate-spin" />
                              ) : (
                                <Wrench className="h-3 w-3" />
                              )}
                              <span>Auto-Repair Ledger</span>
                            </button>
                          ) : (
                            <span className="text-slate-500 text-[10px] uppercase font-bold">
                              In Sync
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
