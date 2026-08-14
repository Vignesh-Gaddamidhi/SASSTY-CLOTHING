"use client";

import React, { useState, useEffect } from "react";
import {
  SlidersHorizontal,
  Filter,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Sparkles,
  Layers,
} from "lucide-react";

interface FacetItem {
  value: string;
  label: string;
  count: number;
  isSelected: boolean;
}

interface FacetReport {
  totalMatchingProducts: number;
  latencyMs: number;
  facets: {
    categories: FacetItem[];
    colors: FacetItem[];
    sizes: FacetItem[];
    fabrics: FacetItem[];
    fitTypes: FacetItem[];
    availability: FacetItem[];
    priceRanges: FacetItem[];
  };
}

export default function FacetedFilterStudioPage() {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [report, setReport] = useState<FacetReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchFacets = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/search/facets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          colors: selectedColors,
          sizes: selectedSizes,
          inStockOnly,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch facets error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacets();
  }, [selectedColors, selectedSizes, inStockOnly]);

  const toggleColor = (c: string) => {
    setSelectedColors((prev) =>
      prev.includes(c) ? prev.filter((item) => item !== c) : [...prev, c]
    );
  };

  const toggleSize = (s: string) => {
    setSelectedSizes((prev) =>
      prev.includes(s) ? prev.filter((item) => item !== s) : [...prev, s]
    );
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Real-Time Faceted Aggregation Pipeline</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Faceted Filter Aggregation Studio
            </h1>
          </div>

          <button
            onClick={fetchFacets}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Re-calculate Facets</span>
          </button>
        </div>

        {/* Studio Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Multi-Select Controls (4 Cols) */}
          <div className="lg:col-span-4 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-6 shadow-xl text-xs font-sans">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Filter className="h-4 w-4 text-indigo-400" />
              <span>Multi-Select Filter Criteria</span>
            </h2>

            {/* In Stock Only Checkbox */}
            <div className="p-3 bg-[#0f172a] rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="font-bold text-white">In-Stock Items Only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-indigo-500 h-4 w-4 cursor-pointer"
              />
            </div>

            {/* Colors Selector */}
            <div className="space-y-2">
              <span className="font-bold text-slate-400 uppercase text-[10px] block">Colors</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Obsidian Black",
                  "Sand Beige",
                  "Indigo Blue",
                  "Washed Charcoal",
                  "Vintage Off-White",
                ].map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleColor(c)}
                    className={`px-3 py-1.5 rounded-xl border font-mono text-[10px] transition-all ${
                      selectedColors.includes(c)
                        ? "bg-indigo-600 text-white border-indigo-500 font-bold"
                        : "bg-[#0f172a] text-slate-400 border-slate-800 hover:text-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes Selector */}
            <div className="space-y-2">
              <span className="font-bold text-slate-400 uppercase text-[10px] block">Sizes</span>
              <div className="flex flex-wrap gap-1.5">
                {["S", "M", "L", "XL", "30", "32", "34"].map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSize(s)}
                    className={`px-3.5 py-1.5 rounded-xl border font-mono text-[10px] transition-all ${
                      selectedSizes.includes(s)
                        ? "bg-indigo-600 text-white border-indigo-500 font-bold"
                        : "bg-[#0f172a] text-slate-400 border-slate-800 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Aggregated Facet Outputs (8 Cols) */}
          <div className="lg:col-span-8 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3 font-mono text-xs">
              <span className="text-slate-300 font-bold uppercase flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>Matching Products ({report?.totalMatchingProducts || 0})</span>
              </span>
              <span className="text-slate-400">Pipeline Speed: {report?.latencyMs || 0}ms</span>
            </div>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
                {/* Categories Breakdown */}
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2">
                  <span className="font-bold text-indigo-400 text-xs uppercase block">
                    Categories Facet
                  </span>
                  {report?.facets.categories.map((f) => (
                    <div
                      key={f.value}
                      className="flex justify-between font-mono text-[11px] text-slate-300"
                    >
                      <span>{f.label}</span>
                      <span className="text-emerald-400 font-bold">({f.count})</span>
                    </div>
                  ))}
                </div>

                {/* Fabrics Breakdown */}
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2">
                  <span className="font-bold text-indigo-400 text-xs uppercase block">
                    Fabrics & Weaves
                  </span>
                  {report?.facets.fabrics.map((f) => (
                    <div
                      key={f.value}
                      className="flex justify-between font-mono text-[11px] text-slate-300"
                    >
                      <span>{f.label}</span>
                      <span className="text-emerald-400 font-bold">({f.count})</span>
                    </div>
                  ))}
                </div>

                {/* Fits Breakdown */}
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2">
                  <span className="font-bold text-indigo-400 text-xs uppercase block">
                    Silhouettes & Fits
                  </span>
                  {report?.facets.fitTypes.map((f) => (
                    <div
                      key={f.value}
                      className="flex justify-between font-mono text-[11px] text-slate-300"
                    >
                      <span>{f.label}</span>
                      <span className="text-emerald-400 font-bold">({f.count})</span>
                    </div>
                  ))}
                </div>

                {/* Availability Breakdown */}
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2">
                  <span className="font-bold text-indigo-400 text-xs uppercase block">
                    Stock Availability
                  </span>
                  {report?.facets.availability.map((f) => (
                    <div
                      key={f.value}
                      className="flex justify-between font-mono text-[11px] text-slate-300"
                    >
                      <span>{f.label}</span>
                      <span className="text-emerald-400 font-bold">({f.count})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
