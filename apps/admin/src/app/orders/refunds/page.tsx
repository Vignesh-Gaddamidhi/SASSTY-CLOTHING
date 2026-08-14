"use client";

import React, { useState } from "react";
import {
  RotateCcw,
  ShieldAlert,
  CheckCircle2,
  DollarSign,
  AlertCircle,
  Search,
  ArrowRight,
  Receipt,
  Building2,
  Clock,
  Loader2,
} from "lucide-react";

interface ReturnRequest {
  id: string;
  orderNumber: string;
  customerName: string;
  transactionId: string;
  originalAmount: number;
  provider: "RAZORPAY" | "STRIPE" | "MANUAL_POS";
  returnReason: string;
  requestedAt: string;
  status: "PENDING_AUDIT" | "REFUNDED" | "REJECTED";
}

const SAMPLE_RETURNS: ReturnRequest[] = [
  {
    id: "ret-101",
    orderNumber: "ORD-991823",
    customerName: "Aarav Sharma",
    transactionId: "11111111-2222-3333-4444-555555555555", // Target UUID for demo
    originalAmount: 4999.0,
    provider: "RAZORPAY",
    returnReason: "Size too large (Drop-shoulder tee fit)",
    requestedAt: "2026-08-06 14:32",
    status: "PENDING_AUDIT",
  },
  {
    id: "ret-102",
    orderNumber: "ORD-991804",
    customerName: "Ananya Patel",
    transactionId: "22222222-3333-4444-5555-666666666666",
    originalAmount: 8500.0,
    provider: "STRIPE",
    returnReason: "Color variation under retail lighting",
    requestedAt: "2026-08-05 18:10",
    status: "PENDING_AUDIT",
  },
];

export default function AdminGatewayRefundStudio() {
  const [returnRequests, setReturnRequests] = useState<ReturnRequest[]>(SAMPLE_RETURNS);
  const [selectedReturn, setSelectedReturn] = useState<ReturnRequest | null>(SAMPLE_RETURNS[0]);
  const [refundAmount, setRefundAmount] = useState<number>(SAMPLE_RETURNS[0].originalAmount);
  const [refundReason, setRefundReason] = useState<string>(
    "Customer Return Approved - Item Inspected"
  );

  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSelectReturn = (ret: ReturnRequest) => {
    setSelectedReturn(ret);
    setRefundAmount(ret.originalAmount);
    setExecutionResult(null);
    setErrorMessage("");
  };

  const handleTriggerOneClickRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReturn) return;

    setIsExecuting(true);
    setErrorMessage("");
    setExecutionResult(null);

    try {
      const res = await fetch("http://localhost:4001/api/payment/refund", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          transactionId: selectedReturn.transactionId,
          refundAmount,
          reason: refundReason,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gateway refund execution failed.");
      }

      setExecutionResult(data.data);

      // Update Local State
      setReturnRequests((prev) =>
        prev.map((r) => (r.id === selectedReturn.id ? { ...r, status: "REFUNDED" } : r))
      );
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred during refund processing.");
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <RotateCcw className="h-4 w-4" />
              <span>Financial Settlement Engine</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Automated Gateway Refund Studio
            </h1>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono bg-indigo-500/10 border border-indigo-500/30 px-3 py-1.5 rounded-xl text-indigo-300">
            <span>Razorpay & Stripe Live API Connected</span>
          </div>
        </div>

        {errorMessage && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Pending Returns Queue (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-400" />
              <span>Pending Customer Returns ({returnRequests.length})</span>
            </h2>

            <div className="space-y-3">
              {returnRequests.map((ret) => (
                <div
                  key={ret.id}
                  onClick={() => handleSelectReturn(ret)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedReturn?.id === ret.id
                      ? "bg-indigo-600/20 border-indigo-500 shadow-lg"
                      : "bg-[#1e293b] border-slate-700/60 hover:border-slate-500"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-bold text-white block">{ret.orderNumber}</span>
                      <span className="text-[11px] text-slate-400">{ret.customerName}</span>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg ${
                        ret.status === "REFUNDED"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {ret.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-slate-700/40 text-slate-300">
                    <span>{ret.provider}</span>
                    <span className="font-bold text-emerald-400">
                      ₹{ret.originalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Refund Execution Terminal (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {selectedReturn ? (
              <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl shadow-xl space-y-6">
                <div className="border-b border-slate-700/60 pb-4 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-mono text-indigo-400 uppercase font-bold block">
                      Target Transaction ID
                    </span>
                    <span className="text-xs font-mono text-white font-bold">
                      {selectedReturn.transactionId}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-amber-400 uppercase bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
                    {selectedReturn.provider}
                  </span>
                </div>

                <form onSubmit={handleTriggerOneClickRefund} className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold uppercase text-slate-400 block">
                        Original Paid Total
                      </label>
                      <input
                        type="text"
                        disabled
                        value={`₹${selectedReturn.originalAmount.toLocaleString("en-IN")}`}
                        className="w-full bg-[#0f172a] border border-slate-700 p-3 text-xs text-slate-400 rounded-xl font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold uppercase text-indigo-400 block">
                        Refund Amount (INR)
                      </label>
                      <input
                        type="number"
                        required
                        step="0.01"
                        value={refundAmount}
                        onChange={(e) => setRefundAmount(parseFloat(e.target.value) || 0)}
                        className="w-full bg-[#0f172a] border border-indigo-500 p-3 text-xs text-emerald-400 font-bold rounded-xl font-mono focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase text-slate-400 block">
                      Refund Audit Reason
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={refundReason}
                      onChange={(e) => setRefundReason(e.target.value)}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 text-xs text-white rounded-xl resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isExecuting || selectedReturn.status === "REFUNDED"}
                    className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-xl"
                  >
                    {isExecuting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Communicating with {selectedReturn.provider} API...</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="h-4 w-4" />
                        <span>Trigger One-Click Gateway Refund (₹{refundAmount})</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Refund Execution Result */}
                {executionResult && (
                  <div className="bg-[#0f172a] border border-emerald-500/40 p-5 rounded-2xl space-y-3 font-mono text-xs">
                    <div className="flex items-center space-x-2 text-emerald-400 font-bold uppercase">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{executionResult.message}</span>
                    </div>

                    <div className="space-y-1 text-slate-300 text-[11px] pt-2 border-t border-slate-700/60">
                      <div>
                        Refund Reference:{" "}
                        <span className="text-white font-bold">{executionResult.refundRef}</span>
                      </div>
                      <div>
                        Gateway Refund ID:{" "}
                        <span className="text-indigo-400 font-bold">
                          {executionResult.gatewayRefundId}
                        </span>
                      </div>
                      <div>
                        Amount Refunded:{" "}
                        <span className="text-emerald-400 font-bold">
                          ₹{executionResult.amountRefunded}
                        </span>
                      </div>
                      <div>
                        Financial Ledger:{" "}
                        <span className="text-amber-400">
                          REVENUE_SALES (DEBIT) & ACCOUNTS_RECEIVABLE (CREDIT) Posted
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400 text-xs uppercase font-bold">
                Select a return request to execute gateway refund.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
