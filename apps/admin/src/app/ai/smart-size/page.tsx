"use client";

import React, { useState } from "react";
import { Ruler, Sparkles, Zap, Loader2, ShieldCheck, Shirt, Tag } from "lucide-react";

interface SizeResult {
  recommendedSize: string;
  confidenceScore: number;
  fitAnalysisText: string;
  chestFitNote: string;
  lengthFitNote: string;
  historicalReturnMitigation: string;
}

export default function AISmartSizeStudio() {
  const [heightCm, setHeightCm] = useState<number>(180);
  const [weightKg, setWeightKg] = useState<number>(76);
  const [fitPreference, setFitPreference] = useState<string>("OVERSIZED");
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<SizeResult | null>(null);

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("http://localhost:4001/api/ai/size-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          heightCm,
          weightKg,
          fitPreference,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResult(json.data);
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Ruler className="h-4 w-4" />
              <span>Predictive Fit & RMA Return Reduction Model</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Smart Size Recommendation Engine
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Tag className="h-4 w-4 text-indigo-400" />
              <span>Customer Anthropometric Inputs</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Height ({heightCm} cm)
                </label>
                <input
                  type="range"
                  min="150"
                  max="210"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Weight ({weightKg} kg)
                </label>
                <input
                  type="range"
                  min="40"
                  max="120"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Fit Preference
                </label>
                <select
                  value={fitPreference}
                  onChange={(e) => setFitPreference(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                >
                  <option value="SLIM_FIT">Slim Fit</option>
                  <option value="REGULAR_FIT">Regular Fit</option>
                  <option value="OVERSIZED">Oversized</option>
                </select>
              </div>

              <button
                onClick={handlePredict}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Run Size Recommendation Model</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Predictive Fit Analysis Package</span>
            </h2>

            {!result ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <Shirt className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Adjust customer metrics and click 'Run Size Recommendation Model'
                </span>
              </div>
            ) : (
              <div className="space-y-5 font-sans text-xs">
                <div className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Optimal Recommended Size
                    </span>
                    <span className="text-3xl font-bold text-amber-400 font-mono">
                      {result.recommendedSize}
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold font-mono rounded-lg">
                    {result.confidenceScore}% Confidence
                  </span>
                </div>

                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2 leading-relaxed text-slate-200">
                  {result.fitAnalysisText}
                </div>

                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-1 font-mono text-slate-400">
                  <div>• {result.chestFitNote}</div>
                  <div>• {result.lengthFitNote}</div>
                </div>

                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 flex-shrink-0" />
                  <span>{result.historicalReturnMitigation}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
