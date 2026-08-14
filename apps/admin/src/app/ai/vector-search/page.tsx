"use client";

import React, { useState } from "react";
import {
  Search,
  Zap,
  Loader2,
  RefreshCw,
  Sparkles,
  Database,
  Layers,
  CheckCircle2,
  BarChart2,
} from "lucide-react";

interface VectorSearchResult {
  productId: string;
  title: string;
  sku: string;
  category: string;
  basePrice: number;
  similarityScore: number;
  matchPercentage: number;
  matchedText: string;
}

interface VectorSearchReport {
  query: string;
  queryDimensions: number;
  totalCatalogIndexed: number;
  results: VectorSearchResult[];
  latencyMs: number;
}

export default function AIVectorSearchStudio() {
  const [query, setQuery] = useState<string>("cozy winter hoodie");
  const [searching, setSearching] = useState<boolean>(false);
  const [indexing, setIndexing] = useState<boolean>(false);
  const [report, setReport] = useState<VectorSearchReport | null>(null);
  const [indexStatus, setIndexStatus] = useState<string>("");

  const quickQueries = [
    "cozy winter hoodie",
    "pure linen summer resort shirt",
    "vintage acid wash streetwear tee",
    "heavyweight drop shoulder sweatshirt",
  ];

  const handleSearch = async (searchTerm?: string) => {
    const searchQuery = searchTerm || query;
    if (!searchQuery) return;

    setSearching(true);
    setReport(null);
    setIndexStatus("");

    try {
      const res = await fetch("http://localhost:4001/api/ai/vector-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          query: searchQuery,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      } else {
        alert(`Search Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setSearching(false);
    }
  };

  const handleBuildIndex = async () => {
    setIndexing(true);
    setIndexStatus("");
    try {
      const res = await fetch("http://localhost:4001/api/ai/vector-index/build", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
        }),
      });

      const json = await res.json();
      if (json.success) {
        setIndexStatus(
          `Successfully indexed ${json.data.indexedCount} products with 128-dim vectors.`
        );
      }
    } catch (err: any) {
      alert(`Indexing Error: ${err.message}`);
    } finally {
      setIndexing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Layers className="h-4 w-4" />
              <span>High-Dimensional Semantic Search Core</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Vector Search & Embeddings Engine
            </h1>
          </div>

          <button
            onClick={handleBuildIndex}
            disabled={indexing}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            {indexing ? (
              <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
            ) : (
              <RefreshCw className="h-4 w-4 text-indigo-400" />
            )}
            <span>Re-Index Catalog Embeddings</span>
          </button>
        </div>

        {indexStatus && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{indexStatus}</span>
          </div>
        )}

        {/* Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Query Controls (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-5 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Search className="h-4 w-4 text-indigo-400" />
              <span>Semantic Natural Query Input</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1.5">
                  Search Query
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="e.g. cozy winter hoodie"
                    className="flex-1 bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                  />
                  <button
                    onClick={() => handleSearch()}
                    disabled={searching}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 rounded-xl font-bold transition-all"
                  >
                    {searching ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Zap className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                  Test Semantic Prompts:
                </span>
                {quickQueries.map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setQuery(q);
                      handleSearch(q);
                    }}
                    className="w-full text-left bg-[#0f172a] hover:bg-slate-800 border border-slate-700/80 p-2.5 rounded-xl text-xs text-indigo-300 transition-all font-mono"
                  >
                    "{q}"
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>Cosine Similarity Match Rankings</span>
              </h2>

              {report && (
                <span className="text-[10px] text-indigo-400 font-mono">
                  {report.queryDimensions} Dims | {report.latencyMs}ms
                </span>
              )}
            </div>

            {!report ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <BarChart2 className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Enter a natural query to compute vector embeddings & cosine matches
                </span>
              </div>
            ) : (
              <div className="space-y-3 font-sans text-xs">
                {report.results.map((r, idx) => (
                  <div
                    key={r.productId}
                    className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <div className="font-bold text-white text-sm font-sans">{r.title}</div>
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold font-mono rounded text-[11px]">
                        {r.matchPercentage}% Match
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-[11px] font-mono text-slate-400">
                      <span>SKU: {r.sku}</span>
                      <span>Category: {r.category}</span>
                      <span className="text-amber-400 font-bold">
                        ₹{r.basePrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 font-mono leading-tight bg-slate-800/60 p-2 rounded-lg border border-slate-700/60">
                      Indexed Attributes: "{r.matchedText}"
                    </p>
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
