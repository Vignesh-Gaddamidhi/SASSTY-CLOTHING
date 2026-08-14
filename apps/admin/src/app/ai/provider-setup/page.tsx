"use client";

import React, { useState, useEffect } from "react";
import {
  Cpu,
  Zap,
  DollarSign,
  ShieldCheck,
  RefreshCw,
  Loader2,
  Sparkles,
  Server,
  Layers,
} from "lucide-react";

interface UsageItem {
  id: string;
  feature: string;
  provider: string;
  modelName: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  estimatedCostUsd: number;
  latencyMs: number;
  isFallback: boolean;
  createdAt: string;
}

interface LedgerReport {
  summary: {
    totalRequests: number;
    totalTokens: number;
    totalCostUsd: number;
    totalCostInr: number;
    fallbackCount: number;
  };
  recentUsages: UsageItem[];
}

export default function AIProviderSetupStudio() {
  const [ledger, setLedger] = useState<LedgerReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [promptText, setPromptText] = useState<string>(
    "Generate modern product title and tags for a linen summer shirt"
  );
  const [preferredProvider, setPreferredProvider] = useState<string>("OPENAI");
  const [executing, setExecuting] = useState<boolean>(false);
  const [aiOutput, setAiOutput] = useState<string>("");

  const fetchCostLedger = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/ai/cost-ledger");
      const json = await res.json();
      if (json.success) {
        setLedger(json.data);
      }
    } catch (err) {
      console.error("Fetch ledger error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleTestPrompt = async () => {
    setExecuting(true);
    setAiOutput("");
    try {
      const res = await fetch("http://localhost:4001/api/ai/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          feature: "PROVIDER_TEST",
          userPrompt: promptText,
          preferredProvider,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setAiOutput(json.data.content);
        await fetchCostLedger();
      } else {
        alert(`AI Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setExecuting(false);
    }
  };

  useEffect(() => {
    fetchCostLedger();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Cpu className="h-4 w-4" />
              <span>Generative AI Infrastructure Core</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI SDK & Provider Setup
            </h1>
          </div>

          <button
            onClick={fetchCostLedger}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Token Ledger</span>
          </button>
        </div>

        {ledger && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Total Token Volume</span>
                <Zap className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                {ledger.summary.totalTokens.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Prompt + completion tokens</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Estimated AI Spend</span>
                <DollarSign className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400">
                ₹{ledger.summary.totalCostInr} (${ledger.summary.totalCostUsd})
              </div>
              <div className="text-[11px] text-slate-400">Multi-provider token cost</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Executed Requests</span>
                <Server className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {ledger.summary.totalRequests}
              </div>
              <div className="text-[11px] text-slate-400">Logged prompt dispatches</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Fallback Handlers Triggered</span>
                <ShieldCheck className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-400">
                {ledger.summary.fallbackCount} Events
              </div>
              <div className="text-[11px] text-slate-400">Automatic provider failovers</div>
            </div>
          </div>
        )}

        {/* Prompt Tester & Cost Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* AI Execution Playground (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Multi-Provider Prompt Playground</span>
            </h2>

            <div className="space-y-3 text-xs">
              <label className="block text-slate-400 font-bold uppercase text-[10px]">
                Preferred Provider
              </label>
              <select
                value={preferredProvider}
                onChange={(e) => setPreferredProvider(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
              >
                <option value="OPENAI">OpenAI (GPT-4o Mini)</option>
                <option value="ANTHROPIC">Anthropic (Claude 3.5 Sonnet)</option>
                <option value="GEMINI">Google Gemini (Gemini 1.5 Flash)</option>
              </select>

              <label className="block text-slate-400 font-bold uppercase text-[10px]">
                Test Prompt
              </label>
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                rows={3}
                className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono focus:outline-none focus:border-indigo-500"
              />

              <button
                onClick={handleTestPrompt}
                disabled={executing}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {executing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Execute Prompt & Log Tokens</span>
                  </>
                )}
              </button>

              {aiOutput && (
                <div className="pt-2">
                  <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                    AI Execution Output
                  </div>
                  <div className="p-3 bg-[#0f172a] border border-slate-700/80 rounded-xl text-slate-200 font-mono text-xs">
                    {aiOutput}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Token Usage Ledger Table (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Layers className="h-4 w-4 text-emerald-400" />
              <span>Real-Time Token Usage & Cost Ledger</span>
            </h2>

            {loading || !ledger ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : ledger.recentUsages.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono py-8 text-center">
                No AI executions logged yet. Execute a prompt on the playground to generate token
                ledger logs.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                      <th className="py-3 px-3">Feature / Provider</th>
                      <th className="py-3 px-3">Model</th>
                      <th className="py-3 px-3">Tokens</th>
                      <th className="py-3 px-3">Cost ($)</th>
                      <th className="py-3 px-3 text-right">Latency</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/40 font-mono">
                    {ledger.recentUsages.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-3 font-bold text-white font-sans">
                          {u.feature}
                          <span className="block text-[10px] text-indigo-400">{u.provider}</span>
                        </td>
                        <td className="py-3.5 px-3 text-slate-300">{u.modelName}</td>
                        <td className="py-3.5 px-3 text-emerald-400 font-bold">{u.totalTokens}</td>
                        <td className="py-3.5 px-3 text-amber-400">${u.estimatedCostUsd}</td>
                        <td className="py-3.5 px-3 text-right text-slate-400">{u.latencyMs}ms</td>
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
