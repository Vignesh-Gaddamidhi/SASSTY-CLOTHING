"use client";

import React, { useState, useEffect } from "react";
import {
  Languages,
  Globe,
  RefreshCw,
  Loader2,
  CheckCircle2,
  Zap,
  ShoppingBag,
  ArrowRightLeft,
  Sparkles,
} from "lucide-react";

import enMessages from "../../../messages/en.json";
import hiMessages from "../../../messages/hi.json";
import frMessages from "../../../messages/fr.json";
import arMessages from "../../../messages/ar.json";

const messagesMap: Record<string, any> = {
  en: enMessages,
  hi: hiMessages,
  fr: frMessages,
  ar: arMessages,
};

interface LocaleMeta {
  code: string;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  translatedKeysCount: number;
}

export default function I18nStudioPage() {
  const [i18nStatus, setI18nStatus] = useState<any>(null);
  const [currentLocale, setCurrentLocale] = useState<string>("en");
  const [loading, setLoading] = useState<boolean>(true);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/localization/status");
      const json = await res.json();
      if (json.success && json.data) {
        setI18nStatus(json.data);
      }
    } catch (err) {
      console.error("Fetch i18n status error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const activeMessages = messagesMap[currentLocale] || enMessages;
  const isRtl = currentLocale === "ar";

  return (
    <div
      className={`min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8 ${
        isRtl ? "rtl" : "ltr"
      }`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/30 pb-5 gap-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="p-3 bg-gradient-to-tr from-amber-500 via-[#D4AF37] to-amber-200 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <Languages className="h-6 w-6 font-bold" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest block text-[#D4AF37]">
                NEXT-INTL LOCALIZATION ENGINE
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-serif">
                {activeMessages.navigation.i18nLocale}
              </h1>
            </div>
          </div>

          <button
            onClick={fetchStatus}
            disabled={loading}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all flex items-center space-x-2 space-x-reverse text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Sync Locale Dictionaries</span>
          </button>
        </div>

        {/* Locale Selector Cards */}
        <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3 font-mono">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {activeMessages.common.switchLocale}
            </span>
            <span className="text-emerald-600 text-[10px] font-bold">
              RTL / LTR MIRRORING READY
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {i18nStatus?.supportedLocales?.map((loc: LocaleMeta) => (
              <button
                key={loc.code}
                onClick={() => setCurrentLocale(loc.code)}
                className={`p-4 rounded-2xl border text-left transition-all space-y-1 ${
                  currentLocale === loc.code
                    ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37] shadow-md font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold">
                    {loc.nativeName} ({loc.code.toUpperCase()})
                  </span>
                  {currentLocale === loc.code && (
                    <CheckCircle2 className="h-4 w-4 text-slate-950" />
                  )}
                </div>
                <div className="text-[10px] opacity-80 font-sans">{loc.name}</div>
                <div className="text-[10px] font-mono pt-1 text-slate-700">
                  Dir: <strong className="uppercase">{loc.direction}</strong> |{" "}
                  {loc.translatedKeysCount} Keys
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Translated Preview Card */}
        <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3 font-mono">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 flex items-center gap-2 font-serif">
              <ShoppingBag className="h-4 w-4 text-[#D4AF37]" />
              <span>Live Storefront Localized Render Target ({currentLocale.toUpperCase()})</span>
            </span>
            <span className="text-[#D4AF37] text-[10px] font-bold">
              LAYOUT DIRECTION: {isRtl ? "RIGHT-TO-LEFT (RTL)" : "LEFT-TO-RIGHT (LTR)"}
            </span>
          </div>

          {/* Translated Product Card Showcase */}
          <div className="max-w-xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6 shadow-md text-center">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] font-bold rounded-xl text-xs font-mono inline-block">
                {activeMessages.common.brandName}
              </span>
              <h2 className="text-2xl font-bold font-serif text-slate-900 pt-2">
                {activeMessages.product.kanjeevaramSaree}
              </h2>
              <p className="text-xs text-slate-600 font-sans">{activeMessages.common.tagline}</p>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-1 font-mono">
              <div className="text-2xl font-bold text-emerald-600">
                {activeMessages.product.priceDisplay}
              </div>
              <div className="text-[11px] text-[#D4AF37] font-bold">
                ✓ {activeMessages.product.freeDelivery}
              </div>
            </div>

            <button className="w-full py-3 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md">
              {activeMessages.product.addToCart}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
