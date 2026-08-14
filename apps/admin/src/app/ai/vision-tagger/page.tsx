"use client";

import React, { useState, useEffect } from "react";
import {
  Tag,
  Palette,
  Sparkles,
  Zap,
  Loader2,
  CheckCircle2,
  Save,
  Shirt,
  RefreshCw,
} from "lucide-react";

interface ColorPaletteItem {
  hex: string;
  name: string;
  percentage: number;
}

interface ExtractedTags {
  colorPalette: ColorPaletteItem[];
  colorTemperature: string;
  styleTags: string[];
  fabricTags: string[];
  patternTags: string[];
  occasionTags: string[];
  recommendedCategory: string;
  providerUsed: string;
  latencyMs: number;
}

interface CatalogProduct {
  id: string;
  title: string;
  sku: string;
  basePrice: number;
}

export default function AIVisionTaggerStudio() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [extracting, setExecuting] = useState<boolean>(false);
  const [tags, setTags] = useState<ExtractedTags | null>(null);
  const [saved, setSaved] = useState<boolean>(false);

  const fetchCatalogProducts = async () => {
    setLoading(true);
    try {
      const dummyProducts: CatalogProduct[] = [
        {
          id: "p1",
          title: "Oversized Vintage Acid-Wash Tee",
          sku: "SKU-OVER-TEE",
          basePrice: 1899,
        },
        {
          id: "p2",
          title: "Pure French Linen Resort Shirt",
          sku: "SKU-LINEN-SHIRT",
          basePrice: 2899,
        },
        {
          id: "p3",
          title: "Heavyweight Selvedge Denim Jacket",
          sku: "SKU-DENIM-JKT",
          basePrice: 4599,
        },
      ];
      setProducts(dummyProducts);
      setSelectedProductId(dummyProducts[0].id);
    } catch (err) {
      console.error("Fetch products error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRunVisionTagging = async () => {
    if (!selectedProductId) return;
    setExecuting(true);
    setTags(null);
    setSaved(false);

    try {
      const res = await fetch("http://localhost:4001/api/ai/vision-tagger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          productId: selectedProductId,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setTags(json.data);
      } else {
        alert(`Vision AI Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setExecuting(false);
    }
  };

  const handleSaveToDatabase = async () => {
    if (!tags || !selectedProductId) return;
    try {
      const res = await fetch("http://localhost:4001/api/ai/save-tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          productId: selectedProductId,
          tags,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSaved(true);
      }
    } catch (err: any) {
      alert(`Save Error: ${err.message}`);
    }
  };

  useEffect(() => {
    fetchCatalogProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Palette className="h-4 w-4" />
              <span>Computer Vision Multimodal Catalog Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Automated Product Tagging Engine
            </h1>
          </div>

          <button
            onClick={fetchCatalogProducts}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Reload Products</span>
          </button>
        </div>

        {/* Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Shirt className="h-4 w-4 text-indigo-400" />
              <span>Catalog Target Selection</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1.5">
                  Select Product Item
                </label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.sku})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 bg-[#0f172a] rounded-2xl border border-slate-700/80 space-y-2">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Image Preview Target
                </div>
                <div className="aspect-video rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 font-mono text-[11px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518"
                    alt="Target Product"
                    className="object-cover w-full h-full opacity-80"
                  />
                  <span className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[10px] text-white">
                    Primary Image Asset
                  </span>
                </div>
              </div>

              <button
                onClick={handleRunVisionTagging}
                disabled={extracting}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {extracting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Extract Visual AI Tags</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>Vision AI Extracted Attributes</span>
              </h2>

              {tags && (
                <button
                  onClick={handleSaveToDatabase}
                  disabled={saved}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saved ? "Saved to Product" : "Save Tags to Product"}</span>
                </button>
              )}
            </div>

            {!tags ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <Palette className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Select a product and click 'Extract Visual AI Tags'
                </span>
              </div>
            ) : (
              <div className="space-y-6 font-sans text-xs">
                {/* Color Palette */}
                <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase font-bold">
                    <span>Extracted Color Palette</span>
                    <span className="text-indigo-400">{tags.colorTemperature} Temperature</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 font-mono">
                    {tags.colorPalette.map((col) => (
                      <div
                        key={col.hex}
                        className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 space-y-1.5"
                      >
                        <div
                          className="h-6 w-full rounded-md border border-white/10"
                          style={{ backgroundColor: col.hex }}
                        />
                        <div className="font-bold text-white text-[11px] truncate">{col.name}</div>
                        <div className="text-[10px] text-slate-400">
                          {col.hex} ({col.percentage}%)
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Style Aesthetics & Fabrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Style Aesthetic Tags
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tags.styleTags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-lg text-[10px] font-bold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Fabric & Texture Tags
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tags.fabricTags.map((f) => (
                        <span
                          key={f}
                          className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] font-bold"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Patterns & Occasions */}
                <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2">
                  <span className="text-[10px] text-amber-400 uppercase font-bold block">
                    Occasion & Seasonality
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tags.occasionTags.map((o) => (
                      <span
                        key={o}
                        className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-lg text-[10px] font-bold"
                      >
                        {o}
                      </span>
                    ))}
                    {tags.patternTags.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-[10px] font-bold"
                      >
                        Pattern: {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
