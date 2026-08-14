"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Zap,
  CheckCircle2,
  Copy,
  Globe,
  Tag,
  Loader2,
  FileText,
  Save,
} from "lucide-react";

interface GeneratedCopy {
  description: string;
  bulletPoints: string[];
  seoTitle: string;
  seoMetaDescription: string;
  suggestedSlug: string;
  providerUsed: string;
  modelName: string;
  tokensUsed: number;
}

export default function AICopyGeneratorStudio() {
  const [title, setTitle] = useState<string>("Oversized Vintage Acid-Wash Tee");
  const [category, setCategory] = useState<string>("T-Shirts");
  const [fabricDetails, setFabricDetails] = useState<string>("100% Heavyweight Cotton");
  const [fitType, setFitType] = useState<string>("Oversized Drop-Shoulder");
  const [gsmWeight, setGsmWeight] = useState<number>(240);
  const [toneOfVoice, setToneOfVoice] = useState<string>("LUXURY_ELEGANT");

  const [generating, setExecuting] = useState<boolean>(false);
  const [result, setResult] = useState<GeneratedCopy | null>(null);
  const [savedStatus, setSavedStatus] = useState<string>("");

  const handleGenerate = async () => {
    setExecuting(true);
    setResult(null);
    setSavedStatus("");

    try {
      const res = await fetch("http://localhost:4001/api/ai/copy-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          category,
          fabricDetails,
          fitType,
          gsmWeight,
          toneOfVoice,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResult(json.data);
      } else {
        alert(`Generation Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setExecuting(false);
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="h-4 w-4" />
              <span>Generative Copywriting & Search Optimization</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Product Copy & SEO Generator
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Controls (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Tag className="h-4 w-4 text-indigo-400" />
              <span>Product Attribute Inputs</span>
            </h2>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Product Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2 text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Fabric
                  </label>
                  <input
                    type="text"
                    value={fabricDetails}
                    onChange={(e) => setFabricDetails(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Fit Type
                  </label>
                  <input
                    type="text"
                    value={fitType}
                    onChange={(e) => setFitType(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    GSM Weight
                  </label>
                  <input
                    type="number"
                    value={gsmWeight}
                    onChange={(e) => setGsmWeight(Number(e.target.value))}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Brand Tone
                  </label>
                  <select
                    value={toneOfVoice}
                    onChange={(e) => setToneOfVoice(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  >
                    <option value="LUXURY_ELEGANT">Luxury & Elegant</option>
                    <option value="CASUAL_TRENDY">Casual & Trendy</option>
                    <option value="SPORTY_ACTIVE">Sporty & Active</option>
                    <option value="MINIMALIST">Minimalist</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all pt-2"
              >
                {generating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Generate Copy & SEO Tags</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Generated Copy Output Container (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-emerald-400" />
                <span>AI Generated Copy & SEO Package</span>
              </div>
              {result && (
                <span className="text-[10px] text-indigo-400 font-mono">
                  {result.providerUsed} ({result.tokensUsed} Tokens)
                </span>
              )}
            </h2>

            {!result ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <Sparkles className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Click 'Generate Copy' to synthesize product description & SEO tags
                </span>
              </div>
            ) : (
              <div className="space-y-6 font-sans text-xs">
                {/* Description */}
                <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2 relative">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase font-bold">
                    <span>Product Description</span>
                    <button
                      onClick={() => handleCopyToClipboard(result.description)}
                      className="hover:text-white flex items-center gap-1"
                    >
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </button>
                  </div>
                  <p className="text-slate-200 whitespace-pre-line leading-relaxed">
                    {result.description}
                  </p>
                </div>

                {/* Key Bullet Points */}
                <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">
                    Key Highlight Features
                  </span>
                  <ul className="space-y-1.5 text-slate-200">
                    {result.bulletPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* SEO Meta Tags */}
                <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-3">
                  <span className="text-[10px] text-amber-400 uppercase font-bold flex items-center gap-1">
                    <Globe className="h-3.5 w-3.5" />
                    <span>Search Engine Meta Package</span>
                  </span>

                  <div>
                    <div className="text-[10px] text-slate-400">Meta Title</div>
                    <div className="font-bold text-white font-mono">{result.seoTitle}</div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400">Meta Description</div>
                    <div className="text-slate-300 font-mono text-[11px]">
                      {result.seoMetaDescription}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400">Suggested Slug</div>
                    <div className="text-indigo-400 font-mono text-[11px]">
                      {result.suggestedSlug}
                    </div>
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
