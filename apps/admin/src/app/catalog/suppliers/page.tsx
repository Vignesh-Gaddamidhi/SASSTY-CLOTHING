"use client";

import React, { useState } from "react";
import { Truck, FileText, Plus, Check, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface SupplierRecord {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  gstin: string;
  totalOrders: number;
}

interface PurchaseOrderDraft {
  poNumber: string;
  supplierName: string;
  destinationWh: string;
  status: "DRAFT" | "ISSUED";
  variantSku: string;
  orderedQty: number;
  unitCost: number;
}

const INITIAL_SUPPLIERS: SupplierRecord[] = [
  {
    id: "sup-01",
    name: "Vardhman Textiles Ltd",
    contactName: "Rajesh Sharma",
    email: "rsharma@vardhman.com",
    phone: "+91 98765 43210",
    city: "Ludhiana",
    gstin: "03AABCV1234A1Z5",
    totalOrders: 14,
  },
  {
    id: "sup-02",
    name: "Arvind Mills Luxury Weaves",
    contactName: "Ananya Patel",
    email: "apatel@arvind.com",
    phone: "+91 98123 45678",
    city: "Ahmedabad",
    gstin: "24AAACA1234B1Z2",
    totalOrders: 22,
  },
];

const INITIAL_POS: PurchaseOrderDraft[] = [
  {
    poNumber: "PO-849201",
    supplierName: "Vardhman Textiles Ltd",
    destinationWh: "Hyderabad Central Atelier Hub",
    status: "DRAFT",
    variantSku: "SST-DBCO-M-OBS",
    orderedQty: 150,
    unitCost: 12500,
  },
];

export default function SupplierAndPoAdminPage() {
  const [suppliers, setSuppliers] = useState<SupplierRecord[]>(INITIAL_SUPPLIERS);
  const [poList, setPoList] = useState<PurchaseOrderDraft[]>(INITIAL_POS);
  const [activeTab, setActiveTab] = useState<"DIRECTORY" | "CREATE_PO">("DIRECTORY");
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // New Supplier Form State
  const [supName, setSupName] = useState("");
  const [supContact, setSupContact] = useState("");
  const [supEmail, setSupEmail] = useState("");
  const [supPhone, setSupPhone] = useState("");
  const [supCity, setSupCity] = useState("");
  const [supGstin, setSupGstin] = useState("");

  // New PO Form State
  const [selectedSupplierId, setSelectedSupplierId] = useState(INITIAL_SUPPLIERS[0].id);
  const [destWh, setDestWh] = useState("Hyderabad Central Atelier Hub");
  const [poSku, setPoSku] = useState("SST-TEE-L-OFF");
  const [poQty, setPoQty] = useState(200);
  const [poUnitCost, setPoUnitCost] = useState(1800);

  const handleCreateSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName) return;

    const newSup: SupplierRecord = {
      id: `sup-${Date.now()}`,
      name: supName,
      contactName: supContact,
      email: supEmail,
      phone: supPhone,
      city: supCity,
      gstin: supGstin,
      totalOrders: 0,
    };

    setSuppliers([...suppliers, newSup]);
    setShowSupplierModal(false);
    setSupName("");
    setSupContact("");
    setSupEmail("");
    setSupPhone("");
    setSupCity("");
    setSupGstin("");

    triggerAlert();
  };

  const handleCreatePo = (e: React.FormEvent) => {
    e.preventDefault();
    const targetSup = suppliers.find((s) => s.id === selectedSupplierId) || suppliers[0];

    const newPo: PurchaseOrderDraft = {
      poNumber: `PO-${Math.floor(100000 + Math.random() * 900000)}`,
      supplierName: targetSup.name,
      destinationWh: destWh,
      status: "DRAFT",
      variantSku: poSku,
      orderedQty: poQty,
      unitCost: poUnitCost,
    };

    setPoList([newPo, ...poList]);
    setActiveTab("DIRECTORY");
    triggerAlert();
  };

  const triggerAlert = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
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
            PROCUREMENT & MANUFACTURING
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            SUPPLIER DIRECTORY & PURCHASE ORDERS
          </h1>
        </div>

        <div className="flex items-center space-x-3 text-xs font-bold uppercase">
          <button
            onClick={() => setActiveTab("DIRECTORY")}
            className={`px-4 py-2.5 border rounded-lg transition-colors ${
              activeTab === "DIRECTORY"
                ? "bg-indigo-600/20 text-indigo-400 border-indigo-500/30"
                : "bg-[#1e293b] text-slate-400 border-slate-700 hover:bg-slate-800"
            }`}
          >
            Directory & Orders
          </button>
          <button
            onClick={() => setActiveTab("CREATE_PO")}
            className={`px-4 py-2.5 border rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === "CREATE_PO"
                ? "bg-indigo-600/20 text-indigo-400 border-indigo-500/30"
                : "bg-[#1e293b] text-slate-400 border-slate-700 hover:bg-slate-800"
            }`}
          >
            <Plus className="h-4 w-4" />
            <span>Draft Purchase Order</span>
          </button>
        </div>
      </div>

      {isSaved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>Supplier and Purchase Order details updated successfully!</span>
        </div>
      )}

      {/* Main Content Area */}
      {activeTab === "DIRECTORY" ? (
        <div className="space-y-8">
          {/* Section 1: Suppliers Directory */}
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 text-white">
                <Truck className="h-5 w-5 text-indigo-400" />
                <span>GARMENT MANUFACTURERS & TEXTILE SUPPLIERS ({suppliers.length})</span>
              </h2>

              <button
                onClick={() => setShowSupplierModal(true)}
                className="bg-[#1e293b] border border-slate-700 px-4 py-2 text-xs font-bold uppercase text-slate-200 hover:bg-slate-800 transition-colors flex items-center gap-1 rounded-lg"
              >
                <Plus className="h-3.5 w-3.5 text-indigo-400" />
                <span>Add Supplier</span>
              </button>
            </div>

            {/* Modal / Form for Supplier Addition */}
            {showSupplierModal && (
              <form
                onSubmit={handleCreateSupplier}
                className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl text-xs"
              >
                <h3 className="font-serif text-base font-bold uppercase text-white border-b border-slate-700/60 pb-2">
                  New Supplier Entry
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Supplier / Mill Name"
                    value={supName}
                    onChange={(e) => setSupName(e.target.value)}
                    required
                    className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Contact Person Name"
                    value={supContact}
                    onChange={(e) => setSupContact(e.target.value)}
                    className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={supEmail}
                    onChange={(e) => setSupEmail(e.target.value)}
                    className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={supPhone}
                    onChange={(e) => setSupPhone(e.target.value)}
                    className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="City / Hub"
                    value={supCity}
                    onChange={(e) => setSupCity(e.target.value)}
                    className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="GSTIN Code"
                    value={supGstin}
                    onChange={(e) => setSupGstin(e.target.value)}
                    className="bg-[#0f172a] border border-slate-700 p-2.5 font-mono text-white focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSupplierModal(false)}
                    className="border border-slate-700 px-4 py-2 text-xs font-bold uppercase text-slate-400 hover:text-white rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
                  >
                    Save Supplier Record
                  </button>
                </div>
              </form>
            )}

            {/* Suppliers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {suppliers.map((sup) => (
                <div
                  key={sup.id}
                  className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-3 shadow-md rounded-2xl"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-indigo-400 block">
                        {sup.city}
                      </span>
                      <h3 className="font-serif text-lg font-bold uppercase text-white">
                        {sup.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] bg-[#0f172a] border border-slate-700 text-slate-300 px-2.5 py-1 rounded-full">
                      GST: {sup.gstin || "N/A"}
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1">
                    <p>
                      <strong className="text-slate-200">Contact:</strong> {sup.contactName} (
                      {sup.phone})
                    </p>
                    <p>
                      <strong className="text-slate-200">Email:</strong> {sup.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Active Purchase Orders */}
          <div className="space-y-4">
            <h2 className="font-serif text-lg font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-700/60 pb-3 text-white">
              <FileText className="h-5 w-5 text-indigo-400" />
              <span>ACTIVE PURCHASE ORDERS ({poList.length})</span>
            </h2>

            <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                    <th className="p-3">PO Number</th>
                    <th className="p-3">Supplier</th>
                    <th className="p-3">Destination Warehouse</th>
                    <th className="p-3">Variant SKU</th>
                    <th className="p-3">Ordered Qty</th>
                    <th className="p-3">Unit Cost (₹)</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/60">
                  {poList.map((po) => (
                    <tr key={po.poNumber} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 font-mono font-bold text-amber-400">{po.poNumber}</td>
                      <td className="p-3 font-bold uppercase text-white">{po.supplierName}</td>
                      <td className="p-3 text-slate-300">{po.destinationWh}</td>
                      <td className="p-3 font-mono font-semibold text-indigo-400">
                        {po.variantSku}
                      </td>
                      <td className="p-3 font-bold text-white">{po.orderedQty} Units</td>
                      <td className="p-3 font-bold text-white">
                        ₹{po.unitCost.toLocaleString("en-IN")}
                      </td>
                      <td className="p-3 text-center">
                        <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-1 font-bold text-[9px] uppercase rounded-full">
                          {po.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Create PO Form */
        <form
          onSubmit={handleCreatePo}
          className="border border-slate-700/60 p-8 bg-[#1e293b] space-y-6 shadow-md rounded-2xl text-xs max-w-3xl"
        >
          <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
            Draft Purchase Order For Manufacturer
          </h2>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Select Manufacturer / Supplier
              </label>
              <select
                value={selectedSupplierId}
                onChange={(e) => setSelectedSupplierId(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
              >
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase tracking-wider text-slate-400">
                Destination Warehouse Hub
              </label>
              <select
                value={destWh}
                onChange={(e) => setDestWh(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
              >
                <option value="Hyderabad Central Atelier Hub">Hyderabad Central Atelier Hub</option>
                <option value="Gandhinagar Logistics Node">Gandhinagar Logistics Node</option>
                <option value="Bengaluru Flagship Store Vault">
                  Bengaluru Flagship Store Vault
                </option>
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Target Variant SKU
                </label>
                <input
                  type="text"
                  value={poSku}
                  onChange={(e) => setPoSku(e.target.value)}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-mono font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Order Quantity
                </label>
                <input
                  type="number"
                  value={poQty}
                  onChange={(e) => setPoQty(parseInt(e.target.value) || 0)}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-bold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Unit Cost (₹)
                </label>
                <input
                  type="number"
                  value={poUnitCost}
                  onChange={(e) => setPoUnitCost(parseFloat(e.target.value) || 0)}
                  required
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-bold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
          >
            <Save className="h-4 w-4" />
            <span>GENERATE DRAFT PURCHASE ORDER</span>
          </button>
        </form>
      )}
    </div>
  );
}
