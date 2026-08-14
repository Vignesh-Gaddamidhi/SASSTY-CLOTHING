"use client";

import React, { useState } from "react";
import { PackageCheck, AlertTriangle, CheckCircle2, ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

interface InboundLineItem {
  sku: string;
  title: string;
  orderedQty: number;
  receivedQty: number;
  unitCost: number;
  batchNumber: string;
}

interface PendingPO {
  poNumber: string;
  supplierName: string;
  warehouseName: string;
  expectedDelivery: string;
  items: InboundLineItem[];
}

const SAMPLE_PENDING_POS: PendingPO[] = [
  {
    poNumber: "PO-849201",
    supplierName: "Vardhman Textiles Ltd",
    warehouseName: "Hyderabad Central Atelier Hub",
    expectedDelivery: "2026-08-08",
    items: [
      {
        sku: "SST-DBCO-M-OBS",
        title: "Double-Breasted Cashmere Overcoat (M / Obsidian)",
        orderedQty: 100,
        receivedQty: 98, // Discrepancy: -2
        unitCost: 12500,
        batchNumber: "BAT-2026-08A",
      },
      {
        sku: "SST-TEE-L-OFF",
        title: "Heavyweight 320 GSM Tee (L / Off White)",
        orderedQty: 50,
        receivedQty: 50, // Matching
        unitCost: 1800,
        batchNumber: "BAT-2026-08B",
      },
    ],
  },
  {
    poNumber: "PO-910244",
    supplierName: "Arvind Mills Luxury Weaves",
    warehouseName: "Gandhinagar Logistics Node",
    expectedDelivery: "2026-08-10",
    items: [
      {
        sku: "NOM-DEN-14OZ-2026",
        title: "Japanese 14oz Raw Selvedge Denim",
        orderedQty: 120,
        receivedQty: 120,
        unitCost: 6500,
        batchNumber: "BAT-2026-08C",
      },
    ],
  },
];

export default function GoodsReceivedNotePage() {
  const [selectedPoNumber, setSelectedPoNumber] = useState("PO-849201");
  const [activePo, setActivePo] = useState<PendingPO>(SAMPLE_PENDING_POS[0]);
  const [grnItems, setGrnItems] = useState<InboundLineItem[]>(SAMPLE_PENDING_POS[0].items);
  const [grnNotes, setGrnNotes] = useState("");
  const [isCommitting, setIsCommitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePoChange = (poNum: string) => {
    setSelectedPoNumber(poNum);
    const found = SAMPLE_PENDING_POS.find((p) => p.poNumber === poNum) || SAMPLE_PENDING_POS[0];
    setActivePo(found);
    setGrnItems(found.items);
  };

  const updateReceivedQty = (sku: string, qty: number) => {
    setGrnItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, receivedQty: Math.max(0, qty) } : item))
    );
  };

  const updateBatchNumber = (sku: string, batch: string) => {
    setGrnItems((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, batchNumber: batch } : item))
    );
  };

  const handleCommitGrn = () => {
    setIsCommitting(true);
    setTimeout(() => {
      setIsCommitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 4000);
    }, 1200);
  };

  const totalOrdered = grnItems.reduce((acc, i) => acc + i.orderedQty, 0);
  const totalReceived = grnItems.reduce((acc, i) => acc + i.receivedQty, 0);
  const hasDiscrepancy = grnItems.some((i) => i.receivedQty !== i.orderedQty);

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-6 gap-4">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
            INBOUND STOCK RECEIVING
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            GOODS RECEIVED NOTE (GRN) PROCESSING
          </h1>
        </div>

        <button
          onClick={handleCommitGrn}
          disabled={isCommitting}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Save className="h-4 w-4" />
          <span>{isCommitting ? "PROCESSING GRN..." : "COMMIT GRN & UPDATE STOCK"}</span>
        </button>
      </div>

      {isSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>
            GRN processed successfully! Stock quantities committed to tenant warehouse database.
          </span>
        </div>
      )}

      {/* PO Selector Header Card */}
      <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/60 pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
              INBOUND SHIPMENT RECEIVING
            </span>
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-white mt-0.5">
              PO #{activePo.poNumber} — {activePo.supplierName}
            </h2>
            <p className="text-slate-400 font-semibold mt-1">
              Destination: {activePo.warehouseName} • Expected: {activePo.expectedDelivery}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <label className="font-bold uppercase tracking-wider text-slate-400">
              Select Inbound PO:
            </label>
            <select
              value={selectedPoNumber}
              onChange={(e) => handlePoChange(e.target.value)}
              className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
            >
              {SAMPLE_PENDING_POS.map((po) => (
                <option key={po.poNumber} value={po.poNumber}>
                  {po.poNumber} ({po.supplierName})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Audit Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">
              TOTAL ORDERED
            </span>
            <p className="font-bold text-base text-white">{totalOrdered} Units</p>
          </div>

          <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">
              TOTAL DELIVERED
            </span>
            <p className="font-bold text-base text-white">{totalReceived} Units</p>
          </div>

          <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">
              RECEIVING AUDIT STATUS
            </span>
            {hasDiscrepancy ? (
              <span className="text-amber-400 font-bold uppercase flex items-center gap-1 mt-0.5">
                <AlertTriangle className="h-4 w-4" /> DISCREPANCY DETECTED
              </span>
            ) : (
              <span className="text-emerald-400 font-bold uppercase flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="h-4 w-4" /> 100% QUANTITY MATCH
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Inbound Items Verification Table */}
      <div className="space-y-4">
        <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-white">
          <PackageCheck className="h-5 w-5 text-indigo-400" />
          <span>INBOUND LINE-ITEM VERIFICATION</span>
        </h2>

        <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                <th className="p-4">Item & Variant SKU</th>
                <th className="p-4">Ordered Qty</th>
                <th className="p-4">Physically Received Qty</th>
                <th className="p-4">Discrepancy</th>
                <th className="p-4">Batch / Lot Number</th>
                <th className="p-4 text-center">Line Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {grnItems.map((item) => {
                const diff = item.receivedQty - item.orderedQty;

                return (
                  <tr key={item.sku} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <p className="font-bold uppercase text-white">{item.title}</p>
                      <p className="font-mono text-[11px] text-indigo-400">{item.sku}</p>
                    </td>

                    <td className="p-4 font-bold text-slate-400">{item.orderedQty} Units</td>

                    <td className="p-4">
                      <input
                        type="number"
                        value={item.receivedQty}
                        onChange={(e) => updateReceivedQty(item.sku, parseInt(e.target.value) || 0)}
                        className="bg-[#0f172a] border border-slate-700 px-3 py-1.5 font-bold text-xs w-28 text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                      />
                    </td>

                    <td className="p-4 font-bold">
                      {diff === 0 ? (
                        <span className="text-slate-400">0</span>
                      ) : diff < 0 ? (
                        <span className="text-red-400 font-bold">{diff} (SHORT)</span>
                      ) : (
                        <span className="text-emerald-400 font-bold">+{diff} (OVER)</span>
                      )}
                    </td>

                    <td className="p-4">
                      <input
                        type="text"
                        value={item.batchNumber}
                        onChange={(e) => updateBatchNumber(item.sku, e.target.value)}
                        className="bg-[#0f172a] border border-slate-700 px-3 py-1.5 font-mono text-xs w-36 text-white focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
                      />
                    </td>

                    <td className="p-4 text-center">
                      {diff === 0 ? (
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 font-bold text-[9px] uppercase rounded-full">
                          VERIFIED
                        </span>
                      ) : (
                        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-1 font-bold text-[9px] uppercase rounded-full">
                          UNMATCHED
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delivery Notes */}
      <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-2 shadow-md rounded-2xl text-xs">
        <label className="font-bold uppercase tracking-wider text-slate-400 block">
          Inbound Delivery Notes / Inspection Remarks
        </label>
        <textarea
          rows={3}
          value={grnNotes}
          onChange={(e) => setGrnNotes(e.target.value)}
          placeholder="Record any carton damage, seal numbers, or delivery exceptions..."
          className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg resize-none"
        />
      </div>
    </div>
  );
}
