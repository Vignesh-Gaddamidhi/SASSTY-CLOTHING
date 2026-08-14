"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Users,
  TrendingUp,
  Loader2,
  RefreshCw,
  BarChart2,
  CheckCircle2,
  Percent,
} from "lucide-react";

interface FeedItem {
  id: string;
  title: string;
  category: string;
  price: number;
  personalizationScore: number;
  affinityReason: string;
}

interface FeedData {
  primaryAffinityCategory: string;
  recommendedProducts: FeedItem[];
  modelConfidence: number;
  latencyMs: number;
}

export default function AIPersonalizedFeedStudio() {
  const [data, setData] = useState<FeedData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchFeedData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/ai/recommended-feed?limit=4");
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch feed studio error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="h-4 w-4" />
              <span>Personalization & Behavior Scoring Model</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Personalized "Recommended For You" Feed
            </h1>
          </div>

          <button
            onClick={fetchFeedData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Re-compute Scoring Model</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Model Precision</span>
              <Percent className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {data?.modelConfidence || 94.8}%
            </div>
            <div className="text-[11px] text-slate-400">Collaborative filtering accuracy</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Primary Affinity</span>
              <BarChart2 className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-lg font-bold text-white truncate">
              {data?.primaryAffinityCategory || "Oversized Tees"}
            </div>
            <div className="text-[11px] text-slate-400">Highest weighted category</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>CTR Lift</span>
              <TrendingUp className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">+24.6%</div>
            <div className="text-[11px] text-slate-400">Versus unpersonalized feeds</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Inference Speed</span>
              <Sparkles className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{data?.latencyMs || 18}ms</div>
            <div className="text-[11px] text-slate-400">Real-time vector calculation</div>
          </div>
        </div>

        {/* Live Feed Output */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Real-time Personalized Feed Output</span>
          </h2>

          {loading || !data ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.recommendedProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-3 font-mono text-xs"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-indigo-400 font-bold uppercase">
                      {p.category}
                    </span>
                    <span className="text-emerald-400 font-bold">
                      {p.personalizationScore}% Match
                    </span>
                  </div>

                  <div className="font-bold text-white font-sans text-sm truncate">{p.title}</div>
                  <div className="text-amber-400 font-bold">₹{p.price.toLocaleString("en-IN")}</div>

                  <p className="text-[10px] text-slate-400 font-sans leading-tight bg-slate-800/60 p-2 rounded-lg border border-slate-700/60">
                    "{p.affinityReason}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
