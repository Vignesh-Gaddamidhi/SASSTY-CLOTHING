"use client";

import React, { useState } from "react";
import {
  Boxes,
  Trash2,
  Calendar,
  AlertTriangle,
  Building2,
  CheckCircle2,
  ArrowLeft,
  Save,
  Check,
  ShieldCheck,
  PackageX,
} from "lucide-react";
import Link from "next/link";

interface BatchRecord {
  id: string;
  batchNumber: string;
  variantSku: string;
  productTitle: string;
  warehouseName: string;
  quantityRemaining: number;
  manufacturedDate: string;
  expiryDate: string;
  qualityGrade: string;
}

interface WriteOffLog {
  id: string;
  batchNumber: string;
  variantSku: string;
  writeOffQty: number;
  reason: string;
  notes: string;
  loggedAt: string;
}

const INITIAL_BATCHES: BatchRecord[] = [
  {
    id: "bat-01",
    batchNumber: "BAT-2026-08A",
    variantSku: "SST-DBCO-M-OBS",
    productTitle: "Double-Breasted Cashmere Overcoat",
    warehouseName: "Hyderabad Central Atelier Hub",
    quantityRemaining: 98,
    manufacturedDate: "2026-07-01",
    expiryDate: "2029-07-01",
    qualityGrade: "GRADE_A_LUXURY",
  },
  {
    id: "bat-02",
    batchNumber: "BAT-2026-08B",
    variantSku: "SST-TEE-L-OFF",
    productTitle: "Heavyweight 320 GSM Tee",
    warehouseName: "Gandhinagar Logistics Node",
    quantityRemaining: 150,
    manufacturedDate: "2026-06-15",
    expiryDate: "2028-06-15",
    qualityGrade: "GRADE_A_LUXURY",
  },
];

export default function BatchAndWriteOffPage() {
  const [batches, setBatches] = useState<BatchRecord[]>(INITIAL_BATCHES);
  const [writeOffLogs, setWriteOffLogs] = useState<WriteOffLog[]>([]);
  const [showWriteOffModal, setShowWriteOffModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState("");

  // Write Off Form State
  const [targetBatch, setTargetBatch] = useState(INITIAL_BATCHES[0].batchNumber);
  const [writeOffQty, setWriteOffQty] = useState(2);
  const [reason, setReason] = useState("DAMAGED_IN_TRANSIT");
  const [notes, setNotes] = useState("");

  const handleExecuteWriteOff = (e: React.FormEvent) => {
    e.preventDefault();
    const batchObj = batches.find((b) => b.batchNumber === targetBatch) || batches[0];

    if (writeOffQty > batchObj.quantityRemaining) {
      alert("Write-off quantity cannot exceed remaining batch stock!");
      return;
    }

    // Deduct stock from batch
    setBatches((prev) =>
      prev.map((b) =>
        b.batchNumber === targetBatch
          ? { ...b, quantityRemaining: b.quantityRemaining - writeOffQty }
          : b
      )
    );

    // Create Write-off Audit Log
    const newLog: WriteOffLog = {
      id: `WO-${Date.now()}`,
      batchNumber: targetBatch,
      variantSku: batchObj.variantSku,
      writeOffQty,
      reason,
      notes,
      loggedAt: new Date().toISOString().replace("T", " ").slice(0, 16),
    };

    setWriteOffLogs([newLog, ...writeOffLogs]);
    setShowWriteOffModal(false);
    setNotes("");

    setIsSuccess(`Logged write-off of ${writeOffQty} units from batch ${targetBatch}.`);
    setTimeout(() => setIsSuccess(""), 4000);
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto text-slate-100">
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
            BATCH TRACKING & DAMAGED GOODS HANDLING
          </h1>
        </div>

        <button
          onClick={() => setShowWriteOffModal(!showWriteOffModal)}
          className="bg-red-600 hover:bg-red-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest flex items-center space-x-2 shadow-md rounded-lg"
        >
          <PackageX className="h-4 w-4" />
          <span>{showWriteOffModal ? "CANCEL" : "LOG DAMAGED WRITE-OFF"}</span>
        </button>
      </div>

      {isSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>{isSuccess}</span>
        </div>
      )}

      {/* Damaged Goods Write-off Form */}
      {showWriteOffModal && (
        <form
          onSubmit={handleExecuteWriteOff}
          className="border border-slate-700 bg-[#1e293b] p-6 rounded-2xl space-y-4 shadow-xl text-xs"
        >
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-red-400 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            <span>Process Stock Write-Off (Damaged / Expired Goods)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Select Manufacturing Batch
              </label>
              <select
                value={targetBatch}
                onChange={(e) => setTargetBatch(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none rounded-lg"
              >
                {batches.map((b) => (
                  <option key={b.id} value={b.batchNumber}>
                    {b.batchNumber} — {b.productTitle} ({b.quantityRemaining} Units)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Write-Off Quantity
              </label>
              <input
                type="number"
                min={1}
                value={writeOffQty}
                onChange={(e) => setWriteOffQty(parseInt(e.target.value, 10) || 1)}
                required
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-bold text-white focus:outline-none rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Write-Off Reason
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none rounded-lg"
              >
                <option value="DAMAGED_IN_TRANSIT">DAMAGED IN TRANSIT</option>
                <option value="FABRIC_DEFECT_QC">FABRIC DEFECT / QC FAIL</option>
                <option value="EXPIRED_STOCK">EXPIRED / SHELF AGEING</option>
                <option value="STORE_DISPLAY_WEAR">STORE DISPLAY WEAR</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold uppercase tracking-wider text-slate-400">
              Inspection / Incident Remarks
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Record carton damage, water exposure, or QC inspector notes..."
              className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="bg-red-600 hover:bg-red-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest flex items-center space-x-2 shadow-md rounded-lg"
          >
            <Trash2 className="h-4 w-4" />
            <span>COMMIT STOCK WRITE-OFF</span>
          </button>
        </form>
      )}

      {/* Active Batches Directory */}
      <div className="space-y-4">
        <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-white">
          <Boxes className="h-5 w-5 text-indigo-400" />
          <span>ACTIVE MANUFACTURING BATCHES ({batches.length})</span>
        </h2>

        <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                <th className="p-4">Batch Ref</th>
                <th className="p-4">Item & Variant SKU</th>
                <th className="p-4">Warehouse</th>
                <th className="p-4">Remaining Stock</th>
                <th className="p-4">Manufactured / Expiry</th>
                <th className="p-4 text-center">Quality Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {batches.map((b) => (
                <tr key={b.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-mono font-bold text-amber-400">{b.batchNumber}</td>

                  <td className="p-4">
                    <p className="font-bold uppercase text-white">{b.productTitle}</p>
                    <p className="font-mono text-[11px] text-indigo-400">{b.variantSku}</p>
                  </td>

                  <td className="p-4 font-semibold text-slate-300 flex items-center gap-1 pt-6">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                    <span>{b.warehouseName}</span>
                  </td>

                  <td className="p-4 font-bold text-white">{b.quantityRemaining} Units</td>

                  <td className="p-4 text-slate-400">
                    <p>
                      <strong className="text-slate-200">MFG:</strong> {b.manufacturedDate}
                    </p>
                    <p>
                      <strong className="text-slate-200">EXP:</strong> {b.expiryDate}
                    </p>
                  </td>

                  <td className="p-4 text-center">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-1 rounded-full">
                      <ShieldCheck className="h-3 w-3" /> {b.qualityGrade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Write-Off History Log */}
      {writeOffLogs.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-red-400">
            <Trash2 className="h-5 w-5" />
            <span>DAMAGED GOODS WRITE-OFF AUDIT LOG ({writeOffLogs.length})</span>
          </h2>

          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                  <th className="p-3">Audit Log ID</th>
                  <th className="p-3">Batch Number</th>
                  <th className="p-3">Deducted Qty</th>
                  <th className="p-3">Reason</th>
                  <th className="p-3">Logged At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {writeOffLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-red-400">{log.id}</td>
                    <td className="p-3 font-mono text-amber-400">{log.batchNumber}</td>
                    <td className="p-3 font-bold text-red-400">-{log.writeOffQty} Units</td>
                    <td className="p-3 font-bold uppercase text-slate-300">{log.reason}</td>
                    <td className="p-3 text-slate-400 font-mono">{log.loggedAt}</td>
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
