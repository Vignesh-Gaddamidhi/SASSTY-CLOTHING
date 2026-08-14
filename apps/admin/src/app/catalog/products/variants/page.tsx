"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Grid,
  Sparkles,
  Save,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
  Barcode,
} from "lucide-react";

const SIZES = ["S", "M", "L", "XL", "XXL"];
const COLORS = [
  { name: "Obsidian Black", hex: "#111111", code: "BLK" },
  { name: "Off White", hex: "#F5F5F0", code: "WHT" },
  { name: "Camel Tan", hex: "#C19A6B", code: "TAN" },
  { name: "Charcoal Slate", hex: "#36454F", code: "SLT" },
];

export default function VariantMatrixGeneratorPage() {
  const [masterSku, setMasterSku] = useState("SST-TEE-2026");
  const [baseTitle, setBaseTitle] = useState("320 GSM Heavyweight Drop Shoulder Tee");
  const [basePrice, setBasePrice] = useState(2499);
  const [baseStock, setBaseStock] = useState(30);

  const [selectedSizes, setSelectedSizes] = useState<string[]>(["S", "M", "L", "XL"]);
  const [selectedColors, setSelectedColors] = useState<any[]>([COLORS[0], COLORS[1]]);

  const [generatedMatrix, setGeneratedMatrix] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (col: any) => {
    setSelectedColors((prev) =>
      prev.some((c) => c.code === col.code)
        ? prev.filter((c) => c.code !== col.code)
        : [...prev, col]
    );
  };

  const handleGenerateMatrix = async () => {
    if (selectedSizes.length === 0 || selectedColors.length === 0) {
      setErrorMsg("Select at least one Size and one Color swatch.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/catalog/variants/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          masterSku,
          baseTitle,
          basePrice,
          baseStock,
          sizes: selectedSizes,
          colors: selectedColors,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to generate matrix.");
      }

      setGeneratedMatrix(json.data.variants);
      setSuccessMsg(`Generated ${json.data.count} SKU variant combinations!`);
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || "Error building variant matrix.");
    } finally {
      setLoading(false);
    }
  };

  const handleCellChange = (index: number, field: string, value: any) => {
    setGeneratedMatrix((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSaveOverrides = async () => {
    setSaving(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/catalog/variants/bulk-update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variants: generatedMatrix }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to save overrides.");
      }

      setSuccessMsg("Variant prices, stock overrides, and barcodes saved!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to save variant changes.");
    } finally {
      setSaving(false);
    }
  };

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
              <Grid className="h-4 w-4" />
              <span>MATRIX BUILDER & SKU OVERRIDES</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              Variant Matrix Generator
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleGenerateMatrix}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all shadow-md"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              <span>Generate Matrix</span>
            </button>
          </div>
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

        {/* Builder Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3">
              1. Master SKU & Base Defaults
            </h2>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Master SKU *</label>
              <input
                type="text"
                value={masterSku}
                onChange={(e) => setMasterSku(e.target.value.toUpperCase())}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-amber-400 font-bold focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Base Product Title</label>
              <input
                type="text"
                value={baseTitle}
                onChange={(e) => setBaseTitle(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white font-sans text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Base Price (₹)</label>
                <input
                  type="number"
                  value={basePrice}
                  onChange={(e) => setBasePrice(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-emerald-400 font-bold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Default Stock</label>
                <input
                  type="number"
                  value={baseStock}
                  onChange={(e) => setBaseStock(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white font-bold focus:outline-none"
                />
              </div>
            </div>

            {/* Size Selectors */}
            <div className="space-y-2 pt-2 border-t border-slate-700/60">
              <label className="font-bold uppercase text-slate-400 block">Active Sizes</label>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => {
                  const active = selectedSizes.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSize(s)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                        active
                          ? "bg-indigo-600/20 border-indigo-500 text-indigo-400"
                          : "bg-[#0f172a] border-slate-700 text-slate-400"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Selectors */}
            <div className="space-y-2 pt-2 border-t border-slate-700/60">
              <label className="font-bold uppercase text-slate-400 block">
                Active Color Swatches
              </label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((col) => {
                  const active = selectedColors.some((c) => c.code === col.code);
                  return (
                    <button
                      key={col.code}
                      type="button"
                      onClick={() => toggleColor(col)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                        active
                          ? "bg-indigo-600/20 border-indigo-500 text-white"
                          : "bg-[#0f172a] border-slate-700 text-slate-400"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-slate-600"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Matrix Overrides Grid Table */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-indigo-400" />
                <span>Generated Combination Grid ({generatedMatrix.length})</span>
              </h2>

              {generatedMatrix.length > 0 && (
                <button
                  type="button"
                  onClick={handleSaveOverrides}
                  disabled={saving}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center space-x-1.5 transition-all shadow-md"
                >
                  {saving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Save className="h-3.5 w-3.5" />
                  )}
                  <span>Save Overrides</span>
                </button>
              )}
            </div>

            {generatedMatrix.length === 0 ? (
              <div className="py-16 text-center text-slate-400 space-y-2">
                <p>No matrix generated yet.</p>
                <p className="text-[10px] text-slate-500">
                  Configure parameters on the left and click "Generate Matrix".
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase text-[10px] font-bold">
                      <th className="py-2.5 px-2">Generated SKU</th>
                      <th className="py-2.5 px-2">Variant Title</th>
                      <th className="py-2.5 px-2">Price (₹)</th>
                      <th className="py-2.5 px-2">Stock</th>
                      <th className="py-2.5 px-2">EAN-13 Barcode</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 text-xs">
                    {generatedMatrix.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-2.5 px-2 font-bold text-amber-400">{item.variantSku}</td>
                        <td className="py-2.5 px-2 text-white font-sans font-bold text-[11px]">
                          {item.title}
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="number"
                            value={item.price}
                            onChange={(e) => handleCellChange(idx, "price", Number(e.target.value))}
                            className="w-20 bg-[#0f172a] border border-slate-700 p-1.5 rounded-lg text-emerald-400 font-bold focus:outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="number"
                            value={item.stock}
                            onChange={(e) => handleCellChange(idx, "stock", Number(e.target.value))}
                            className="w-16 bg-[#0f172a] border border-slate-700 p-1.5 rounded-lg text-white font-bold focus:outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-[10px] text-slate-400 flex items-center gap-1 py-3">
                          <Barcode className="h-3.5 w-3.5 text-indigo-400 flex-shrink-0" />
                          <span>{item.barcode}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
