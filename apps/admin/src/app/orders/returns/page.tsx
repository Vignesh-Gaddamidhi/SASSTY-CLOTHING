"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  RefreshCw,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Truck,
  Eye,
  Wallet,
  PackageCheck,
} from "lucide-react";

export default function AdminRmaReturnsPage() {
  const [returnsList, setReturnsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedRma, setSelectedRma] = useState<any>(null);

  // Inspection & Restock State
  const [itemCondition, setItemCondition] = useState<"SELLABLE" | "DAMAGED_SCRAP">("SELLABLE");
  const [refundDestination, setRefundDestination] = useState<
    "STORE_WALLET" | "ORIGINAL_PAYMENT_GATEWAY" | "BANK_TRANSFER_COD"
  >("STORE_WALLET");
  const [inspectorNotes, setInspectorNotes] = useState("");

  const [isUpdating, setIsUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchReturnsData = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/returns/all", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setReturnsList(json.data);
      }
    } catch (err) {
      console.error("Error fetching RMA list:", err);
      setErrorMsg("Failed to connect to Port 4001 API Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReturnsData();
  }, []);

  const handleProcessRestockAndRefund = async () => {
    if (!selectedRma) return;
    setIsUpdating(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch(
        `http://localhost:4001/api/returns/${selectedRma.id}/process-restock-refund`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            itemCondition,
            refundDestination,
            inspectorNotes,
          }),
        }
      );

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to process restocking and refund.");
      }

      setSuccessMsg(json.message);
      setTimeout(() => setSuccessMsg(""), 4000);
      setSelectedRma(null);
      setInspectorNotes("");
      fetchReturnsData();
    } catch (err: any) {
      setErrorMsg(err.message || "Error processing restocking and refund.");
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredReturns = returnsList.filter(
    (r) => statusFilter === "ALL" || r.status === statusFilter
  );

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-[1600px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <RotateCcw className="h-4 w-4 text-[#D4AF37]" />
              <span>REVERSE LOGISTICS, RESTOCKING & REFUND ENGINE</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              Returns, Restocking & Refund Studio
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchReturnsData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Claims</span>
          </button>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Modal Inspection Panel */}
        {selectedRma && (
          <div className="p-6 bg-[#1e293b] border border-slate-700/60 rounded-3xl space-y-4 font-mono text-xs shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] text-amber-400 font-bold block">
                  INSPECTION, RESTOCK & REFUND — #{selectedRma.rmaNumber}
                </span>
                <h3 className="text-lg font-serif font-bold text-white">
                  Order Reference: {selectedRma.orderId}
                </h3>
              </div>
              <button
                onClick={() => setSelectedRma(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                Close Review
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-300">
              <div>
                Customer:{" "}
                <strong className="text-white block font-sans">{selectedRma.customerName}</strong>
              </div>
              <div>
                Type: <strong className="text-amber-400 block">{selectedRma.requestType}</strong>
              </div>
              <div>
                Refund Amount:{" "}
                <strong className="text-emerald-400 block text-sm">
                  ₹{(selectedRma.refundAmount || 2499).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-700/60">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-bold block">
                  Item Quality Condition
                </label>
                <select
                  value={itemCondition}
                  onChange={(e: any) => setItemCondition(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold focus:outline-none"
                >
                  <option value="SELLABLE">SELLABLE (Restock + Increment Catalog Inventory)</option>
                  <option value="DAMAGED_SCRAP">DAMAGED / SCRAP (Do Not Restock)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-bold block">
                  Refund Payout Destination
                </label>
                <select
                  value={refundDestination}
                  onChange={(e: any) => setRefundDestination(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-emerald-400 font-bold focus:outline-none"
                >
                  <option value="STORE_WALLET">Instant Customer Store Wallet Credit</option>
                  <option value="ORIGINAL_PAYMENT_GATEWAY">Original Payment Gateway Payout</option>
                  <option value="BANK_TRANSFER_COD">Direct Bank Transfer (COD Orders)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 uppercase font-bold block">
                Warehouse Inspector Notes
              </label>
              <input
                type="text"
                value={inspectorNotes}
                onChange={(e) => setInspectorNotes(e.target.value)}
                placeholder="e.g. Garment tags intact. Product returned to Zone A shelf."
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-sans focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleProcessRestockAndRefund}
                disabled={isUpdating}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg"
              >
                {isUpdating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <PackageCheck className="h-4 w-4" />
                )}
                <span>Execute Restock & Issue Financial Refund</span>
              </button>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex items-center justify-between bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl font-mono text-xs">
          <span className="font-bold text-white uppercase">Filter Claim Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-bold text-white rounded-xl focus:outline-none"
          >
            <option value="ALL">All RMA Claims</option>
            <option value="REQUESTED">REQUESTED</option>
            <option value="APPROVED">APPROVED</option>
            <option value="RECEIVED">RECEIVED AT WAREHOUSE</option>
            <option value="REFUNDED">REFUNDED</option>
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="py-20 flex justify-center text-slate-400 font-mono text-xs">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
          </div>
        ) : filteredReturns.length === 0 ? (
          <div className="py-16 text-center text-slate-400 font-mono text-xs">
            No matching RMA claims found.
          </div>
        ) : (
          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl overflow-hidden font-mono text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
                  <th className="p-4">RMA Reference</th>
                  <th className="p-4">Customer & Order</th>
                  <th className="p-4">Refund Amount</th>
                  <th className="p-4">Refund Status</th>
                  <th className="p-4 text-center">RMA Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filteredReturns.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <span className="font-bold text-amber-400 text-sm block">
                        {item.rmaNumber}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString("en-IN")
                          : "Recent"}
                      </span>
                    </td>

                    <td className="p-4 font-sans">
                      <div className="font-bold text-white text-xs">{item.customerName}</div>
                      <div className="text-[10px] text-indigo-400 font-mono">
                        Order: #{item.orderId}
                      </div>
                    </td>

                    <td className="p-4 font-mono font-bold text-emerald-400">
                      ₹{(item.refundAmount || 2499).toLocaleString("en-IN")}
                    </td>

                    <td className="p-4 font-mono text-slate-300 text-[11px]">
                      {item.refundStatus || "PENDING_INSPECTION"}
                    </td>

                    <td className="p-4 text-center">
                      <span
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-xl uppercase border ${
                          item.refundStatus === "REFUNDED"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedRma(item)}
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-all inline-flex items-center gap-1 text-[10px] font-bold uppercase"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Inspect & Restock</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
