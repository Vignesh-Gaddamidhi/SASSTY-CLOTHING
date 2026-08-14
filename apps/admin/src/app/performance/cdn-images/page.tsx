"use client";

import React, { useState, useEffect } from "react";
import {
  ImageIcon,
  Sparkles,
  RefreshCw,
  Loader2,
  Zap,
  Gauge,
  CheckCircle2,
  Globe,
  Sliders,
} from "lucide-react";

export default function CdnImageOptimizationStudioPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchBenchmark = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/media/optimize-benchmark");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch image benchmark error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBenchmark();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ImageIcon className="h-4 w-4" />
              <span>Next.js Edge Image Loader & AVIF/WebP Compression</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              CDN Image Optimization Studio
            </h1>
          </div>

          <button
            onClick={fetchBenchmark}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Re-Benchmark Compression</span>
          </button>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Payload Compression Savings
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Zap className="h-6 w-6" />
              <span>{data?.savingsPercent || 92.5}% SAVED</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              2.45 MB JPEG converted to{" "}
              {data ? (data.compressedSizeBytes / 1024).toFixed(0) : "184"} KB AVIF.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Primary Image Format
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400">AVIF / WebP</div>
            <p className="text-[11px] text-slate-400 font-sans">
              Next-gen formats with 60-day immutable edge caching.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Responsive Device Sizes
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400">7 Breakpoints</div>
            <p className="text-[11px] text-slate-400 font-sans">
              640px to 2048px srcset viewport matching.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Placeholder Strategy
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400">LQIP Data URI</div>
            <p className="text-[11px] text-slate-400 font-sans">
              Progressive blur-up transition eliminates layout shift.
            </p>
          </div>
        </div>

        {/* Live Transformation Test Grid */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Globe className="h-4 w-4 text-indigo-400" />
            <span>Edge CDN Image Loader Benchmark Details</span>
          </h2>

          {loading || !data ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 bg-[#0f172a] border border-slate-800 rounded-2xl space-y-2">
                <span className="text-[10px] text-slate-500 block uppercase">
                  Original Source Image
                </span>
                <div className="text-slate-300 break-all">{data.originalUrl}</div>
              </div>

              <div className="p-4 bg-[#0f172a] border border-slate-800 rounded-2xl space-y-2">
                <span className="text-[10px] text-indigo-400 block uppercase font-bold">
                  Edge CDN Optimized URL
                </span>
                <div className="text-emerald-400 font-bold break-all">{data.cdnUrl}</div>
              </div>

              <div className="p-4 bg-[#0f172a] border border-slate-800 rounded-2xl space-y-2">
                <span className="text-[10px] text-amber-400 block uppercase font-bold">
                  LQIP Blur Data URI Placeholder
                </span>
                <div className="text-slate-400 text-[10px] break-all line-clamp-2">
                  {data.blurDataUrl}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
