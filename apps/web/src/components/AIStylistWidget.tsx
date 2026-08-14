"use client";

import React, { useState } from "react";
import {
  Sparkles,
  MessageSquare,
  X,
  Send,
  Loader2,
  ShoppingBag,
  Zap,
  ArrowRight,
} from "lucide-react";

interface RecommendedGarment {
  id: string;
  title: string;
  slug: string;
  price: number;
  imageUrl: string;
  matchReason: string;
  categoryName: string;
}

interface StylistResponse {
  adviceText: string;
  outfitTheme: string;
  recommendedGarments: RecommendedGarment[];
}

export default function AIStylistWidget() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [prompt, setPrompt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<StylistResponse | null>(null);

  const quickPrompts = [
    "Summer rooftop party outfit",
    "Casual weekend date in Mumbai",
    "Minimalist airport transit style",
  ];

  const handleAskStylist = async (queryText?: string) => {
    const targetQuery = queryText || prompt;
    if (!targetQuery) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("http://localhost:4001/api/ai/stylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          userPrompt: targetQuery,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResponse(json.data);
      } else {
        alert(`Stylist error: ${json.error}`);
      }
    } catch (err: any) {
      console.error("Stylist widget network error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Stylist Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 rounded-full shadow-2xl flex items-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all transform hover:scale-105"
      >
        <Sparkles className="h-4 w-4 animate-pulse" />
        <span>Ask AI Stylist</span>
      </button>

      {/* Stylist Drawer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#0b1120] text-slate-100 h-full shadow-2xl border-l border-slate-800 flex flex-col justify-between p-6 space-y-6 overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2 text-indigo-400">
                <Sparkles className="h-5 w-5" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">
                  SASSTY AI Personal Stylist
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 space-y-4">
              {!response && !loading && (
                <div className="space-y-4">
                  <div className="bg-[#1e293b] border border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
                    <p className="text-slate-200 leading-relaxed font-sans">
                      👋 Hi! I am your personal AI stylist. Tell me where you are going or what
                      aesthetic you want, and I'll curate an outfit for you!
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                      Quick Ideas:
                    </span>
                    {quickPrompts.map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          setPrompt(q);
                          handleAskStylist(q);
                        }}
                        className="w-full text-left bg-slate-800/60 hover:bg-indigo-600/20 border border-slate-700/80 p-2.5 rounded-xl text-xs text-indigo-300 transition-all font-sans"
                      >
                        "{q}"
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {loading && (
                <div className="py-16 flex flex-col items-center justify-center space-y-3 text-slate-400">
                  <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Curating Your Outfit...
                  </span>
                </div>
              )}

              {response && (
                <div className="space-y-4 text-xs font-sans">
                  {/* Outfit Theme */}
                  <div className="bg-indigo-600/10 border border-indigo-500/30 p-3 rounded-xl text-indigo-300 font-bold uppercase text-[10px] flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" />
                    <span>Theme: {response.outfitTheme}</span>
                  </div>

                  {/* Stylist Advice */}
                  <div className="bg-[#1e293b] border border-slate-800 p-4 rounded-2xl text-slate-200 leading-relaxed">
                    {response.adviceText}
                  </div>

                  {/* Garment Cards */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                      Recommended Outfit Items:
                    </span>
                    {response.recommendedGarments.map((g) => (
                      <div
                        key={g.id}
                        className="bg-[#1e293b] border border-slate-800 rounded-2xl p-3 flex gap-3 items-center hover:border-indigo-500/50 transition-all"
                      >
                        <img
                          src={g.imageUrl}
                          alt={g.title}
                          className="h-16 w-16 object-cover rounded-xl border border-slate-700 flex-shrink-0"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="font-bold text-white text-xs truncate">{g.title}</div>
                          <div className="text-[10px] text-indigo-400 font-bold font-mono">
                            ₹{g.price.toLocaleString("en-IN")}
                          </div>
                          <p className="text-[10px] text-slate-400 leading-tight">
                            {g.matchReason}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Drawer Bar */}
            <div className="border-t border-slate-800 pt-3 space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. Outfit for a sunset beach party..."
                  onKeyDown={(e) => e.key === "Enter" && handleAskStylist()}
                  className="flex-1 bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-sans"
                />
                <button
                  onClick={() => handleAskStylist()}
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition-all"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
