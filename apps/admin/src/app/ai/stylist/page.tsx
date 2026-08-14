"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Send,
  Loader2,
  ShoppingBag,
  Shirt,
  CheckCircle2,
  Zap,
  MessageSquare,
  Compass,
} from "lucide-react";

interface RecommendedGarment {
  id: string;
  title: string;
  sku: string;
  price: number;
  category: string;
  imageUrl: string;
  stylingReason: string;
}

interface StylistResponse {
  stylistAdvice: string;
  occasionDetected: string;
  recommendedOutfit: RecommendedGarment[];
  totalOutfitPrice: number;
  providerUsed: string;
  tokensUsed: number;
}

export default function AIConversationalStylistStudio() {
  const [prompt, setPrompt] = useState<string>(
    "What should I wear to a summer rooftop cocktail party in Mumbai?"
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<StylistResponse | null>(null);
  const [cartAdded, setCartAdded] = useState<boolean>(false);

  const samplePrompts = [
    "What should I wear to a summer rooftop cocktail party in Mumbai?",
    "Need an outfit for an eco-resort weekend getaway in Goa",
    "Casual tech founder attire for a product launch keynote",
    "Minimalist black-tie dress code for an art gallery opening",
  ];

  const handleAskStylist = async (queryText?: string) => {
    const textToSubmit = queryText || prompt;
    if (!textToSubmit) return;

    setLoading(true);
    setResponse(null);
    setCartAdded(false);

    try {
      const res = await fetch("http://localhost:4001/api/ai/styling-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          userPrompt: textToSubmit,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResponse(json.data);
      } else {
        alert(`Stylist Error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddOutfitToCart = () => {
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="h-4 w-4" />
              <span>Personalized Conversational Shopping Assistant</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              AI Conversational Styling Assistant
            </h1>
          </div>
        </div>

        {/* Search & Prompt Suggestions Grid */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-indigo-400" />
            <span>Ask Your AI Personal Stylist</span>
          </h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. What should I wear to a beach wedding?"
              className="flex-1 bg-[#0f172a] border border-slate-700/80 rounded-2xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => handleAskStylist()}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Get Outfit Recommendation</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Preset Pills */}
          <div className="space-y-2 pt-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">
              Suggested Styling Queries
            </span>
            <div className="flex flex-wrap gap-2">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(p);
                    handleAskStylist(p);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs transition-colors flex items-center gap-1.5"
                >
                  <Compass className="h-3 w-3 text-indigo-400" />
                  <span>{p}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Outfit Recommendation Output Container */}
        {response && (
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-3">
              <div>
                <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider block">
                  Detected Vibe: {response.occasionDetected}
                </span>
                <h2 className="text-base font-bold text-white font-sans mt-0.5">
                  Curated Stylist Look & Fashion Advice
                </h2>
              </div>

              <button
                onClick={handleAddOutfitToCart}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {cartAdded
                    ? "Complete Outfit Added!"
                    : `Add Complete Look (₹${response.totalOutfitPrice.toLocaleString("en-IN")})`}
                </span>
              </button>
            </div>

            {/* Advice Box */}
            <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-5 space-y-2 text-xs">
              <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase block">
                Stylist Consultation Notes ({response.providerUsed})
              </span>
              <p className="text-slate-200 leading-relaxed font-sans">{response.stylistAdvice}</p>
            </div>

            {/* Garments Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {response.recommendedOutfit.map((garment) => (
                <div
                  key={garment.id}
                  className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-3 flex flex-col justify-between hover:border-indigo-500/50 transition-all"
                >
                  <div className="space-y-3">
                    <div className="aspect-square bg-slate-800 rounded-xl overflow-hidden border border-slate-700 relative">
                      <img
                        src={garment.imageUrl}
                        alt={garment.title}
                        className="object-cover w-full h-full"
                      />
                      <span className="absolute top-2 left-2 bg-indigo-600 px-2.5 py-0.5 rounded text-[10px] text-white font-bold uppercase">
                        {garment.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-white text-sm font-sans">{garment.title}</h3>
                      <div className="text-emerald-400 font-mono font-bold text-sm mt-1">
                        ₹{garment.price.toLocaleString("en-IN")}
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 font-sans leading-normal border-t border-slate-800 pt-2">
                      <strong className="text-slate-300">Why it works:</strong>{" "}
                      {garment.stylingReason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
