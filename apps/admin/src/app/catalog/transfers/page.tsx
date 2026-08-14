"use client";

import React, { useState } from "react";
import {
  ArrowRightLeft,
  Truck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  Save,
  Check,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

interface StockTransferOrder {
  id: string;
  transferNumber: string;
  sourceWhName: string;
  destWhName: string;
  status: "PENDING" | "IN_TRANSIT" | "COMPLETED";
  variantSku: string;
  quantity: number;
  notes: string;
  createdAt: string;
}

const INITIAL_TRANSFERS: StockTransferOrder[] = [
  {
    id: "tr-101",
    transferNumber: "TR-2026-8801",
    sourceWhName: "Hyderabad Central Atelier Hub",
    destWhName: "Bengaluru Flagship Store Vault",
    status: "IN_TRANSIT",
    variantSku: "SST-DBCO-M-OBS",
    quantity: 25,
    notes: "Replenishment for weekend flagship launch",
    createdAt: "2026-08-05",
  },
  {
    id: "tr-102",
    transferNumber: "TR-2026-8802",
    sourceWhName: "Gandhinagar Logistics Node",
    destWhName: "Hyderabad Central Atelier Hub",
    status: "COMPLETED",
    variantSku: "SST-TEE-L-OFF",
    quantity: 50,
    notes: "Routine consolidation transfer",
    createdAt: "2026-08-04",
  },
];

export default function StockTransfersPage() {
  const [transfers, setTransfers] = useState<StockTransferOrder[]>(INITIAL_TRANSFERS);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isAlert, setIsAlert] = useState("");

  // Create Form State
  const [sourceWh, setSourceWh] = useState("Hyderabad Central Atelier Hub");
  const [destWh, setDestWh] = useState("Bengaluru Flagship Store Vault");
  const [sku, setSku] = useState("SST-DBCO-M-OBS");
  const [qty, setQty] = useState(20);
  const [notes, setNotes] = useState("");

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();

    if (sourceWh === destWh) {
      alert("Source and Destination warehouses cannot be identical.");
      return;
    }

    const newTr: StockTransferOrder = {
      id: `tr-${Date.now()}`,
      transferNumber: `TR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      sourceWhName: sourceWh,
      destWhName: destWh,
      status: "PENDING",
      variantSku: sku,
      quantity: qty,
      notes,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setTransfers([newTr, ...transfers]);
    setShowCreateForm(false);
    setNotes("");
    triggerNotification(`Transfer ${newTr.transferNumber} initiated as PENDING.`);
  };

  const updateStatus = (id: string, newStatus: "IN_TRANSIT" | "COMPLETED") => {
    setTransfers((prev) => prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    triggerNotification(
      newStatus === "IN_TRANSIT"
        ? "Stock dispatched and status set to IN TRANSIT."
        : "Stock received at destination and inventory balance updated!"
    );
  };

  const triggerNotification = (msg: string) => {
    setIsAlert(msg);
    setTimeout(() => setIsAlert(""), 3500);
  };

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
            INTER-WAREHOUSE LOGISTICS
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            INTER-WAREHOUSE STOCK TRANSFERS
          </h1>
        </div>

        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Plus className="h-4 w-4" />
          <span>{showCreateForm ? "CANCEL" : "INITIATE TRANSFER"}</span>
        </button>
      </div>

      {isAlert && (
        <div className="bg-amber-500/10 border border-amber-500/30 p-4 text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>{isAlert}</span>
        </div>
      )}

      {/* Create Transfer Modal / Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateTransfer}
          className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl text-xs"
        >
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 flex items-center gap-2 text-white">
            <ArrowRightLeft className="h-5 w-5 text-indigo-400" />
            <span>Initiate New Inter-Warehouse Stock Movement</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Source Warehouse (Dispatch Hub)
              </label>
              <select
                value={sourceWh}
                onChange={(e) => setSourceWh(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
              >
                <option value="Hyderabad Central Atelier Hub">Hyderabad Central Atelier Hub</option>
                <option value="Gandhinagar Logistics Node">Gandhinagar Logistics Node</option>
                <option value="Bengaluru Flagship Store Vault">
                  Bengaluru Flagship Store Vault
                </option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Destination Warehouse (Receiving Hub)
              </label>
              <select
                value={destWh}
                onChange={(e) => setDestWh(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
              >
                <option value="Bengaluru Flagship Store Vault">
                  Bengaluru Flagship Store Vault
                </option>
                <option value="Hyderabad Central Atelier Hub">Hyderabad Central Atelier Hub</option>
                <option value="Gandhinagar Logistics Node">Gandhinagar Logistics Node</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Target Variant SKU
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                required
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-mono font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Transfer Quantity
              </label>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(parseInt(e.target.value, 10) || 0)}
                required
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-bold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold uppercase tracking-wider text-slate-400">
              Movement Reason / Dispatch Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Stock balancing for upcoming promotion..."
              className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
          >
            <Save className="h-4 w-4" />
            <span>SUBMIT TRANSFER ORDER</span>
          </button>
        </form>
      )}

      {/* Active Transfer Movements Table */}
      <div className="space-y-4">
        <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-white">
          <Truck className="h-5 w-5 text-indigo-400" />
          <span>STOCK TRANSFER AUDIT TRAIL ({transfers.length})</span>
        </h2>

        <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                <th className="p-4">Transfer Ref</th>
                <th className="p-4">Route (Source → Dest)</th>
                <th className="p-4">Variant SKU</th>
                <th className="p-4">Quantity</th>
                <th className="p-4 text-center">Transfer Status</th>
                <th className="p-4 text-center">Workflow Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {transfers.map((tr) => (
                <tr key={tr.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-mono font-bold text-amber-400">{tr.transferNumber}</td>

                  <td className="p-4">
                    <div className="flex items-center space-x-2 font-bold uppercase text-white">
                      <span>{tr.sourceWhName}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-indigo-400 flex-shrink-0" />
                      <span>{tr.destWhName}</span>
                    </div>
                    {tr.notes && (
                      <p className="text-[11px] text-slate-400 font-normal mt-0.5">{tr.notes}</p>
                    )}
                  </td>

                  <td className="p-4 font-mono font-semibold text-indigo-400">{tr.variantSku}</td>

                  <td className="p-4 font-bold text-white">{tr.quantity} Units</td>

                  <td className="p-4 text-center">
                    {tr.status === "PENDING" && (
                      <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-1 rounded-full">
                        <Clock className="h-3 w-3" /> PENDING DISPATCH
                      </span>
                    )}
                    {tr.status === "IN_TRANSIT" && (
                      <span className="bg-blue-500/10 text-blue-400 border border-blue-500/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-1 rounded-full">
                        <Truck className="h-3 w-3" /> IN TRANSIT
                      </span>
                    )}
                    {tr.status === "COMPLETED" && (
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-1 rounded-full">
                        <CheckCircle2 className="h-3 w-3" /> COMPLETED
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-center">
                    {tr.status === "PENDING" && (
                      <button
                        onClick={() => updateStatus(tr.id, "IN_TRANSIT")}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 font-bold text-[10px] uppercase rounded-lg transition-colors"
                      >
                        Confirm Dispatch
                      </button>
                    )}
                    {tr.status === "IN_TRANSIT" && (
                      <button
                        onClick={() => updateStatus(tr.id, "COMPLETED")}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 font-bold text-[10px] uppercase rounded-lg transition-colors"
                      >
                        Confirm Receipt
                      </button>
                    )}
                    {tr.status === "COMPLETED" && (
                      <span className="text-slate-400 font-bold text-[10px]">CLOSED</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
