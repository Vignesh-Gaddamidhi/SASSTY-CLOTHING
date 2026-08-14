"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Barcode,
  Sparkles,
  Plus,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Search,
  Package,
} from "lucide-react";

export default function SkuBarcodeStudioPage() {
  const [skus, setSkus] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Form state
  const [brandCode, setBrandCode] = useState("SST");
  const [categoryCode, setCategoryCode] = useState("TEE");
  const [seasonCode, setSeasonCode] = useState("SS26");
  const [colorCode, setColorCode] = useState("BLK");
  const [sizeCode, setSizeCode] = useState("L");
  const [title, setTitle] = useState("320 GSM French Terry Drop Shoulder Tee");
  const [retailPriceInr, setRetailPriceInr] = useState(2499);
  const [unitCostInr, setUnitCostInr] = useState(850);
  const [stockOnHand, setStockOnHand] = useState(50);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchSkus = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/catalog/skus", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setSkus(json.data);
      }
    } catch (err: any) {
      console.error("Error fetching SKUs:", err);
      setErrorMsg("Failed to connect to Port 4001 API Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkus();
  }, []);

  const handleGenerateSku = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg("Garment Title is required.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/catalog/skus/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandCode,
          categoryCode,
          seasonCode,
          colorCode,
          sizeCode,
          title: title.trim(),
          retailPriceInr,
          unitCostInr,
          stockOnHand,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to generate SKU.");
      }

      setSuccessMsg(`Generated SKU ${json.data.variantSku} with EAN-13 ${json.data.barcodeNumber}`);
      setTimeout(() => setSuccessMsg(""), 4000);
      setSkus((prev) => [json.data, ...prev.filter((s) => s.id !== json.data.id)]);
      fetchSkus();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to generate SKU.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredSkus = skus.filter((s) => {
    const query = searchQuery.toLowerCase();
    return (
      (s.variantSku || "").toLowerCase().includes(query) ||
      (s.barcodeNumber || "").includes(query) ||
      (s.title || "").toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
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
              <Barcode className="h-4 w-4 text-[#D4AF37]" />
              <span>INVENTORY TAXONOMY & GS1 EAN-13 ENGINE</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              SKU & Barcode Engine
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchSkus}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Registry</span>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          {/* Builder Form */}
          <form
            onSubmit={handleGenerateSku}
            className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span>Generate Structured SKU & EAN-13</span>
            </h2>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">
                Garment Base Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white font-sans text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Brand</label>
                <select
                  value={brandCode}
                  onChange={(e) => setBrandCode(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none"
                >
                  <option value="SST">SST (SASSTY Street)</option>
                  <option value="ATL">ATL (Atelier)</option>
                  <option value="USP">USP (US Polo)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Category</label>
                <select
                  value={categoryCode}
                  onChange={(e) => setCategoryCode(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none"
                >
                  <option value="TEE">TEE (Tees)</option>
                  <option value="SHR">SHR (Shirts)</option>
                  <option value="CRG">CRG (Cargo)</option>
                  <option value="JCK">JCK (Jackets)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Season</label>
                <input
                  type="text"
                  value={seasonCode}
                  onChange={(e) => setSeasonCode(e.target.value.toUpperCase())}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold text-center uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Color Code</label>
                <input
                  type="text"
                  value={colorCode}
                  onChange={(e) => setColorCode(e.target.value.toUpperCase())}
                  placeholder="BLK"
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-amber-400 font-bold uppercase text-center"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Size Code</label>
                <select
                  value={sizeCode}
                  onChange={(e) => setSizeCode(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold text-center"
                >
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Cost (₹)</label>
                <input
                  type="number"
                  value={unitCostInr}
                  onChange={(e) => setUnitCostInr(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Retail (₹)</label>
                <input
                  type="number"
                  value={retailPriceInr}
                  onChange={(e) => setRetailPriceInr(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-emerald-400 font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Units</label>
                <input
                  type="number"
                  value={stockOnHand}
                  onChange={(e) => setStockOnHand(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Barcode className="h-4 w-4" />
                  <span>Generate SKU & Barcode</span>
                </>
              )}
            </button>
          </form>

          {/* Barcode Table */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-3 gap-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Package className="h-4 w-4 text-indigo-400" />
                <span>Active SKU & GS1 Registry ({skus.length})</span>
              </h2>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SKU or Barcode..."
                  className="bg-[#0f172a] border border-slate-700 pl-8 pr-3 py-1.5 rounded-xl text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
            ) : filteredSkus.length === 0 ? (
              <div className="py-16 text-center text-slate-400">No matching SKUs found.</div>
            ) : (
              <div className="space-y-3">
                {filteredSkus.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-amber-400 text-sm">{item.variantSku}</div>
                      <div className="text-white text-xs font-sans font-bold">{item.title}</div>
                      <div className="text-[10px] text-slate-400">
                        Stock: {item.stockOnHand} Units | Cost: ₹{item.unitCostInr} | Retail: ₹
                        {item.retailPriceInr}
                      </div>
                    </div>

                    <div className="bg-white text-slate-950 p-2.5 rounded-xl border border-slate-200 text-center font-mono space-y-1 min-w-[170px]">
                      <div className="flex justify-center space-x-0.5">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-8 ${i % 2 === 0 ? "w-0.5 bg-black" : "w-1 bg-black"}`}
                          />
                        ))}
                      </div>
                      <div className="text-[11px] font-bold tracking-widest">
                        {item.barcodeNumber}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
