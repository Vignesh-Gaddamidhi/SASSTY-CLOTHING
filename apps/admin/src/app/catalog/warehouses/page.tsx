"use client";

import React, { useState } from "react";
import { Building2, Plus, MapPin, ArrowLeft, Star, Check, Save } from "lucide-react";
import Link from "next/link";

interface WarehouseHub {
  id: string;
  name: string;
  code: string;
  city: string;
  country: string;
  isPrimary: boolean;
  binCapacity: string;
  totalVariants: number;
}

const INITIAL_WAREHOUSES: WarehouseHub[] = [
  {
    id: "wh-hyd",
    name: "Hyderabad Central Atelier Hub",
    code: "HYD-01",
    city: "Hyderabad",
    country: "India",
    isPrimary: true,
    binCapacity: "15,000 Units",
    totalVariants: 420,
  },
  {
    id: "wh-gdn",
    name: "Gandhinagar Logistics Node",
    code: "GDN-01",
    city: "Gandhinagar",
    country: "India",
    isPrimary: false,
    binCapacity: "8,000 Units",
    totalVariants: 185,
  },
  {
    id: "wh-blr",
    name: "Bengaluru Flagship Store Vault",
    code: "BLR-01",
    city: "Bengaluru",
    country: "India",
    isPrimary: false,
    binCapacity: "5,000 Units",
    totalVariants: 95,
  },
];

export default function MultiWarehouseManagementPage() {
  const [warehouses, setWarehouses] = useState<WarehouseHub[]>(INITIAL_WAREHOUSES);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newCapacity, setNewCapacity] = useState("10,000 Units");
  const [isPrimary, setIsPrimary] = useState(false);

  const handleCreateWarehouse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newCode || !newCity) return;

    const newHub: WarehouseHub = {
      id: `wh-${newCode.toLowerCase()}`,
      name: newName,
      code: newCode.toUpperCase(),
      city: newCity,
      country: "India",
      isPrimary,
      binCapacity: newCapacity,
      totalVariants: 0,
    };

    let updated = [...warehouses];
    if (isPrimary) {
      updated = updated.map((w) => ({ ...w, isPrimary: false }));
    }
    updated.push(newHub);

    setWarehouses(updated);
    setShowAddForm(false);
    setNewName("");
    setNewCode("");
    setNewCity("");
    setIsPrimary(false);

    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const setPrimaryHub = (id: string) => {
    setWarehouses(
      warehouses.map((w) => ({
        ...w,
        isPrimary: w.id === id,
      }))
    );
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
            LOCATION ARCHITECTURE
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            MULTI-WAREHOUSE & RETAIL HUB MANAGEMENT
          </h1>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Plus className="h-4 w-4" />
          <span>{showAddForm ? "CANCEL" : "ADD WAREHOUSE HUB"}</span>
        </button>
      </div>

      {isSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>Warehouse location created and integrated into stock allocation engine!</span>
        </div>
      )}

      {/* Modal / Add Warehouse Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateWarehouse}
          className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl"
        >
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
            Register New Physical Store or Central Warehouse
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Location Name
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Mumbai Flagship Vault"
                required
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Warehouse Code
              </label>
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="e.g. BOM-01"
                required
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-mono font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                City / Region
              </label>
              <input
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="e.g. Mumbai"
                required
                className="w-full bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs pt-2">
            <label className="flex items-center space-x-2 font-bold cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={isPrimary}
                onChange={(e) => setIsPrimary(e.target.checked)}
                className="accent-indigo-500 h-4 w-4 rounded"
              />
              <span>Set as Primary Central Fulfillment Hub</span>
            </label>
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
          >
            <Save className="h-4 w-4" />
            <span>SAVE LOCATION</span>
          </button>
        </form>
      )}

      {/* Warehouse Hub Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh) => (
          <div
            key={wh.id}
            className={`border p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl flex flex-col justify-between transition-colors ${
              wh.isPrimary
                ? "border-indigo-500/80 bg-gradient-to-b from-[#1e293b] to-[#172033]"
                : "border-slate-700/60"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-2.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400">
                  <Building2 className="h-6 w-6" />
                </div>
                {wh.isPrimary ? (
                  <span className="bg-indigo-600 text-white text-[9px] font-bold px-2.5 py-1 uppercase tracking-widest flex items-center gap-1 rounded-full shadow-sm">
                    <Star className="h-3 w-3 fill-white" /> PRIMARY HUB
                  </span>
                ) : (
                  <button
                    onClick={() => setPrimaryHub(wh.id)}
                    className="text-[9px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
                  >
                    Set as Primary
                  </button>
                )}
              </div>

              <div>
                <span className="font-mono text-[10px] font-bold text-indigo-400 tracking-wider block">
                  {wh.code}
                </span>
                <h2 className="font-serif text-lg font-bold uppercase tracking-tight text-white mt-0.5">
                  {wh.name}
                </h2>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>
                    {wh.city}, {wh.country}
                  </span>
                </p>
              </div>
            </div>

            <div className="border-t border-slate-700/60 pt-3 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  BIN CAPACITY
                </span>
                <p className="font-bold text-white">{wh.binCapacity}</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  ACTIVE SKUS
                </span>
                <p className="font-bold text-white">{wh.totalVariants} Variants</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
