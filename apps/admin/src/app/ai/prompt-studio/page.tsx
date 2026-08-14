"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Save,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Sparkles,
  Sliders,
  FileCode,
  Lock,
} from "lucide-react";

interface PromptConfig {
  feature: string;
  systemPrompt: string;
  brandVoiceRules: string[];
  prohibitedKeywords: string[];
  enablePiiRedaction: boolean;
  temperature: number;
  maxTokens: number;
}

export default function AIPromptStudio() {
  const [feature, setFeature] = useState<string>("CUSTOMER_SUPPORT_BOT");
  const [config, setConfig] = useState<PromptConfig>({
    feature: "CUSTOMER_SUPPORT_BOT",
    systemPrompt:
      "You are the AI Customer Care Representative for SASSTY Luxury Apparel. Provide friendly, clear, and concise support.",
    brandVoiceRules: [
      "Use luxury apparel terminology",
      "Keep tone polite and professional",
      "Prioritize order satisfaction",
    ],
    prohibitedKeywords: ["discount hack", "free bypass", "unauthorized"],
    enablePiiRedaction: true,
    temperature: 0.7,
    maxTokens: 800,
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<string>("");

  const [newRule, setNewRule] = useState<string>("");
  const [newKeyword, setNewKeyword] = useState<string>("");

  const fetchPromptConfig = async (selectedFeature: string) => {
    setLoading(true);
    setSaveStatus("");
    try {
      const res = await fetch(
        `http://localhost:4001/api/ai/prompt-config?feature=${selectedFeature}`
      );
      const json = await res.json();
      if (json.success && json.data) {
        setConfig({
          feature: json.data.feature,
          systemPrompt: json.data.systemPrompt,
          brandVoiceRules: json.data.brandVoiceRules || [],
          prohibitedKeywords: json.data.prohibitedKeywords || [],
          enablePiiRedaction:
            json.data.enablePiiRedaction !== undefined ? json.data.enablePiiRedaction : true,
          temperature: Number(json.data.temperature) || 0.7,
          maxTokens: Number(json.data.maxTokens) || 800,
        });
      }
    } catch (err) {
      console.error("Fetch prompt config error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveConfig = async () => {
    setSaving(true);
    setSaveStatus("");
    try {
      const res = await fetch("http://localhost:4001/api/ai/prompt-config/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          ...config,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSaveStatus("System prompts and safety guardrails saved successfully!");
      } else {
        alert(`Save Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddRule = () => {
    if (!newRule.trim()) return;
    setConfig({ ...config, brandVoiceRules: [...config.brandVoiceRules, newRule.trim()] });
    setNewRule("");
  };

  const handleAddKeyword = () => {
    if (!newKeyword.trim()) return;
    setConfig({ ...config, prohibitedKeywords: [...config.prohibitedKeywords, newKeyword.trim()] });
    setNewKeyword("");
  };

  useEffect(() => {
    fetchPromptConfig(feature);
  }, [feature]);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldAlert className="h-4 w-4" />
              <span>Enterprise AI Governance & Safety Control</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Prompt Management & Guardrails Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSaveConfig}
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save Guardrail Rules</span>
                </>
              )}
            </button>

            <button
              onClick={() => fetchPromptConfig(feature)}
              className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            </button>
          </div>
        </div>

        {saveStatus && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{saveStatus}</span>
          </div>
        )}

        {/* Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* System Prompt Config (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-5 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <FileCode className="h-4 w-4 text-indigo-400" />
              <span>System Prompt & Model Parameters</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Target AI Feature Module
                </label>
                <select
                  value={feature}
                  onChange={(e) => setFeature(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2 text-white font-mono"
                >
                  <option value="CUSTOMER_SUPPORT_BOT">Customer Support Representative</option>
                  <option value="CONVERSATIONAL_STYLIST">Conversational Styling Assistant</option>
                  <option value="COPY_GENERATOR">Product Copy & SEO Generator</option>
                  <option value="VISION_AUTO_TAGGER">Vision AI Auto-Tagger</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  System Context Prompt Instruction
                </label>
                <textarea
                  value={config.systemPrompt}
                  onChange={(e) => setConfig({ ...config, systemPrompt: e.target.value })}
                  rows={6}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3.5 text-white font-mono leading-relaxed focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Model Temperature & Max Tokens */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Creativity Temperature ({config.temperature})
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={config.temperature}
                    onChange={(e) =>
                      setConfig({ ...config, temperature: parseFloat(e.target.value) })
                    }
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Max Output Tokens Limit
                  </label>
                  <input
                    type="number"
                    value={config.maxTokens}
                    onChange={(e) => setConfig({ ...config, maxTokens: parseInt(e.target.value) })}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Safety Guardrails & Brand Rules (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-5 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-400" />
              <span>Safety Guardrails & Brand Guidelines</span>
            </h2>

            <div className="space-y-4 text-xs">
              {/* PII Redaction Toggle */}
              <div className="bg-[#0f172a] border border-slate-700/80 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="font-bold text-white font-sans">Automatic PII Redaction</div>
                  <div className="text-[10px] text-slate-400">
                    Masks emails & phone numbers in prompts
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={config.enablePiiRedaction}
                  onChange={(e) => setConfig({ ...config, enablePiiRedaction: e.target.checked })}
                  className="h-4 w-4 accent-indigo-500 cursor-pointer"
                />
              </div>

              {/* Brand Voice Rules */}
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Brand Voice Guidelines
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newRule}
                    onChange={(e) => setNewRule(e.target.value)}
                    placeholder="e.g. Always emphasize luxury craftsmanship"
                    className="flex-1 bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                  <button
                    onClick={handleAddRule}
                    className="bg-indigo-600 text-white px-3 py-2 rounded-xl font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {config.brandVoiceRules.map((r, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-lg text-[10px] font-mono"
                    >
                      • {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prohibited Keywords */}
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Prohibited Keywords Filter
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    placeholder="e.g. discount hack"
                    className="flex-1 bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                  <button
                    onClick={handleAddKeyword}
                    className="bg-amber-600 text-white px-3 py-2 rounded-xl font-bold"
                  >
                    Block
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {config.prohibitedKeywords.map((k, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-[10px] font-mono"
                    >
                      🚫 {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
