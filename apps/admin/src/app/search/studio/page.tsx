"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Loader2,
  RefreshCw,
  Tag,
  Clock,
  Filter,
  CheckCircle2,
} from "lucide-react";

interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  basePrice: number;
  sku: string;
  relevanceScore: number;
  matchedSynonyms: string[];
  fabricDetails?: string;
  gsmWeight?: number;
}

interface SearchReport {
  totalMatches: number;
  query: string;
  latencyMs: number;
  facets: {
    categories: Record<string, number>;
    sizes: Record<string, number>;
    colors: Record<string, number>;
    priceRanges: Record<string, number>;
  };
  results: SearchResultItem[];
}

export default function SearchIndexStudioPage() {
  const [query, setQuery] = useState<string>("hoodi"); // Typo test for hoodie
  const [sortBy, setSortBy] = useState<string>("RELEVANCE");
  const [report, setReport] = useState<SearchReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const executeSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/search/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          query,
          sortBy,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Execute search error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeSearch();
  }, [sortBy]);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Search className="h-4 w-4" />
              <span>Full-Text Search, Typo Tolerance & Synonym Expansion Suite</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Search Indexing Engine Studio
            </h1>
          </div>
        </div>

        {/* Search Bar & Options */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && executeSearch()}
                placeholder="Search catalog (e.g. 'hoodi', 'tee', '320 gsm', 'denim')..."
                className="w-full bg-[#0f172a] border border-slate-700/80 rounded-2xl pl-11 pr-4 py-3 text-white text-xs font-mono"
              />
            </div>

            <button
              onClick={executeSearch}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span>Execute Search</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center space-x-4 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800">
            <span>Sort By:</span>
            {["RELEVANCE", "PRICE_ASC", "PRICE_DESC"].map((s) => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`px-3 py-1 rounded-lg border transition-all ${
                  sortBy === s
                    ? "bg-indigo-600/20 text-indigo-400 border-indigo-500 font-bold"
                    : "bg-[#0f172a] text-slate-400 border-slate-800 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Results Matrix & Facet Aggregations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Facets Sidebar (4 Cols) */}
          <div className="lg:col-span-4 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-6 shadow-xl font-sans text-xs">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Filter className="h-4 w-4 text-indigo-400" />
              <span>Faceted Aggregations</span>
            </h2>

            {/* Categories Facet */}
            <div className="space-y-2">
              <span className="font-bold text-slate-400 uppercase text-[10px] block">
                Categories
              </span>
              {Object.entries(report?.facets.categories || {}).map(([cat, count]) => (
                <div
                  key={cat}
                  className="flex justify-between p-2 bg-[#0f172a] rounded-xl font-mono text-[11px]"
                >
                  <span className="text-white">{cat}</span>
                  <span className="text-indigo-400 font-bold">({count})</span>
                </div>
              ))}
            </div>

            {/* Price Ranges Facet */}
            <div className="space-y-2">
              <span className="font-bold text-slate-400 uppercase text-[10px] block">
                Price Distribution
              </span>
              {Object.entries(report?.facets.priceRanges || {}).map(([range, count]) => (
                <div
                  key={range}
                  className="flex justify-between p-2 bg-[#0f172a] rounded-xl font-mono text-[11px]"
                >
                  <span className="text-white">{range}</span>
                  <span className="text-emerald-400 font-bold">({count})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Search Results Feed (8 Cols) */}
          <div className="lg:col-span-8 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3 font-mono text-xs">
              <span className="text-slate-300 font-bold uppercase flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>Search Matches ({report?.totalMatches || 0})</span>
              </span>
              <span className="text-slate-400">Latency: {report?.latencyMs || 0}ms</span>
            </div>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : report?.results.length === 0 ? (
              <div className="py-20 text-center text-slate-500 font-mono text-xs">
                No matching apparel items found for query '{query}'. Try searching for 'hoodie' or
                'tee'.
              </div>
            ) : (
              <div className="space-y-4">
                {report?.results.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2 font-sans text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <div className="space-y-0.5">
                        <span className="font-bold text-white text-sm">{item.title}</span>
                        <span className="text-indigo-400 text-[10px] block font-mono">
                          {item.category} • SKU: {item.sku}
                        </span>
                      </div>

                      <div className="text-right font-mono">
                        <span className="text-emerald-400 font-bold text-sm block">
                          ₹{item.basePrice.toLocaleString("en-IN")}
                        </span>
                        <span className="text-amber-400 text-[10px]">
                          Score: {item.relevanceScore}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      {item.fabricDetails} ({item.gsmWeight} GSM)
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
