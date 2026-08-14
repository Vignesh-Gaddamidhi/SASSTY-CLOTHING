"use client";

import React, { useState } from "react";
import { Building2, Save, Check, AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface WarehouseStockItem {
  id: string;
  warehouseId: string;
  warehouseName: string;
  locationCode: string;
  quantityOnHand: number;
  reservedQuantity: number;
  lowStockThreshold: number;
}

interface VariantStockRecord {
  sku: string;
  productTitle: string;
  spec: string;
  warehouses: WarehouseStockItem[];
}

const INITIAL_VARIANT_RECORDS: VariantStockRecord[] = [
  {
    sku: "SST-DBCO-M-OBS",
    productTitle: "Double-Breasted Cashmere Overcoat",
    spec: "M / Obsidian Black",
    warehouses: [
      {
        id: "ws-101",
        warehouseId: "wh-hyd",
        warehouseName: "Hyderabad Central Atelier Hub",
        locationCode: "Aisle 4, Bay B",
        quantityOnHand: 42,
        reservedQuantity: 3,
        lowStockThreshold: 10,
      },
      {
        id: "ws-102",
        warehouseId: "wh-gdn",
        warehouseName: "Gandhinagar Logistics Node",
        locationCode: "Aisle 1, Bay D",
        quantityOnHand: 4, // Below Threshold
        reservedQuantity: 1,
        lowStockThreshold: 5,
      },
    ],
  },
  {
    sku: "SST-TEE-L-OFF",
    productTitle: "Heavyweight 320 GSM Drop-Shoulder Tee",
    spec: "L / Off White",
    warehouses: [
      {
        id: "ws-201",
        warehouseId: "wh-hyd",
        warehouseName: "Hyderabad Central Atelier Hub",
        locationCode: "Aisle 2, Bay C",
        quantityOnHand: 85,
        reservedQuantity: 8,
        lowStockThreshold: 15,
      },
      {
        id: "ws-202",
        warehouseId: "wh-gdn",
        warehouseName: "Gandhinagar Logistics Node",
        locationCode: "Aisle 3, Bay A",
        quantityOnHand: 22,
        reservedQuantity: 2,
        lowStockThreshold: 8,
      },
    ],
  },
];

export default function WarehouseStockLinkagePage() {
  const [records, setRecords] = useState<VariantStockRecord[]>(INITIAL_VARIANT_RECORDS);
  const [selectedSku, setSelectedSku] = useState("SST-DBCO-M-OBS");
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const activeRecord = records.find((r) => r.sku === selectedSku) || records[0];

  const updateQuantity = (
    warehouseId: string,
    field: "quantityOnHand" | "lowStockThreshold",
    val: number
  ) => {
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.sku === selectedSku) {
          return {
            ...rec,
            warehouses: rec.warehouses.map((wh) =>
              wh.warehouseId === warehouseId ? { ...wh, [field]: val } : wh
            ),
          };
        }
        return rec;
      })
    );
  };

  const handleSaveLinkage = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }, 1000);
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
            INVENTORY LINKAGE MANAGEMENT
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            MULTI-WAREHOUSE INVENTORY LINKAGE
          </h1>
        </div>

        <button
          onClick={handleSaveLinkage}
          disabled={isSaving}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? "SAVING..." : "SAVE STOCK LINKAGE"}</span>
        </button>
      </div>

      {isSaved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>Warehouse inventory linkages and stock thresholds updated successfully!</span>
        </div>
      )}

      {/* Variant Selector Card */}
      <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono text-indigo-400 block">TARGET VARIANT SKU</span>
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-white">
              {activeRecord.productTitle}
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">
              Spec: {activeRecord.spec} • SKU: {activeRecord.sku}
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <label className="font-bold uppercase tracking-wider text-slate-400">
              Select Variant SKU:
            </label>
            <select
              value={selectedSku}
              onChange={(e) => setSelectedSku(e.target.value)}
              className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
            >
              {records.map((r) => (
                <option key={r.sku} value={r.sku}>
                  {r.sku} ({r.spec})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Warehouse Stock Matrix Table */}
      <div className="border border-slate-700/60 bg-[#1e293b] shadow-md rounded-2xl overflow-x-auto text-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
              <th className="p-4">Tenant Warehouse Hub</th>
              <th className="p-4">Location Bin</th>
              <th className="p-4">On Hand Stock</th>
              <th className="p-4">Reserved (Orders)</th>
              <th className="p-4">Available</th>
              <th className="p-4">Low Stock Threshold</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/60">
            {activeRecord.warehouses.map((wh) => {
              const available = Math.max(0, wh.quantityOnHand - wh.reservedQuantity);
              const isLowStock = available <= wh.lowStockThreshold;

              return (
                <tr key={wh.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Building2 className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                      <div>
                        <p className="font-bold uppercase tracking-wider text-white">
                          {wh.warehouseName}
                        </p>
                        <p className="text-[10px] font-mono text-slate-400">ID: {wh.warehouseId}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 font-mono font-semibold text-slate-300">{wh.locationCode}</td>

                  <td className="p-4">
                    <input
                      type="number"
                      value={wh.quantityOnHand}
                      onChange={(e) =>
                        updateQuantity(
                          wh.warehouseId,
                          "quantityOnHand",
                          parseInt(e.target.value) || 0
                        )
                      }
                      className="bg-[#0f172a] border border-slate-700 px-3 py-1.5 font-bold text-xs w-24 text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </td>

                  <td className="p-4 font-bold text-slate-400">{wh.reservedQuantity} Units</td>

                  <td className="p-4 font-bold text-white">{available} Units</td>

                  <td className="p-4">
                    <input
                      type="number"
                      value={wh.lowStockThreshold}
                      onChange={(e) =>
                        updateQuantity(
                          wh.warehouseId,
                          "lowStockThreshold",
                          parseInt(e.target.value) || 0
                        )
                      }
                      className="bg-[#0f172a] border border-slate-700 px-3 py-1.5 font-bold text-xs w-20 text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </td>

                  <td className="p-4 text-center">
                    {isLowStock ? (
                      <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-1 rounded-full">
                        <AlertTriangle className="h-3 w-3" /> LOW STOCK
                      </span>
                    ) : (
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest rounded-full">
                        OPTIMAL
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
  );
}
