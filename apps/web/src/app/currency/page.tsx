"use client";

import React, { useState, useEffect } from "react";
import { Globe, RefreshCw, Loader2, CheckCircle2, Zap, ShoppingBag } from "lucide-react";

interface CurrencyMeta {
  code: string;
  symbol: string;
  name: string;
  exchangeRateToInr: number;
}

interface ProductPriceDemo {
  id: string;
  title: string;
  basePriceInr: number;
}

const demoProducts: ProductPriceDemo[] = [
  {
    id: "prod-1",
    title: "Kanjeevaram Gold Zari Silk Saree",
    basePriceInr: 24999,
  },
  {
    id: "prod-2",
    title: "Handwoven Banarasi Silk Dupatta",
    basePriceInr: 8499,
  },
  {
    id: "prod-3",
    title: "Luxury Embroidered Royal Blazer",
    basePriceInr: 32999,
  },
];

export default function CurrencyStudioPage() {
  const [forexStatus, setForexStatus] = useState<any>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<string>("INR");
  const [convertedPrices, setConvertedPrices] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [simulatingGeo, setSimulatingGeo] = useState<boolean>(false);

  const fetchForexStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/currency/status");
      const json = await res.json();
      if (json.success && json.data) {
        setForexStatus(json.data);
      }
    } catch (err) {
      console.error("Fetch forex status error:", err);
    } finally {
      setLoading(false);
    }
  };

  const convertProductPrices = async (currency: string, autoGeo = false) => {
    const results: Record<string, any> = {};
    for (const prod of demoProducts) {
      try {
        const res = await fetch("http://localhost:4001/api/currency/convert", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(autoGeo ? { "x-user-country": "US" } : {}),
          },
          body: JSON.stringify({
            amountInr: prod.basePriceInr,
            targetCurrency: currency,
            autoDetectGeo: autoGeo,
          }),
        });
        const json = await res.json();
        if (json.success) {
          results[prod.id] = json.data;
        }
      } catch (err) {
        console.error("Price conversion error:", err);
      }
    }
    setConvertedPrices(results);
  };

  useEffect(() => {
    fetchForexStatus();
    convertProductPrices(selectedCurrency);
  }, []);

  const handleCurrencyChange = (code: string) => {
    setSelectedCurrency(code);
    convertProductPrices(code);
  };

  const handleSimulateGeoIp = () => {
    setSimulatingGeo(true);
    setSelectedCurrency("USD");
    convertProductPrices("USD", true).finally(() => setSimulatingGeo(false));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/30 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-500 via-[#D4AF37] to-amber-200 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <Globe className="h-6 w-6 font-bold" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest block text-[#D4AF37]">
                MULTI-CURRENCY LOCALIZATION
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-serif">
                Localized Pricing & Real-Time Forex Engine
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3 font-sans">
            <button
              onClick={handleSimulateGeoIp}
              disabled={simulatingGeo}
              className="p-2.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              {simulatingGeo ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              <span>Simulate GeoIP Header (US -&gt; USD)</span>
            </button>

            <button
              onClick={fetchForexStatus}
              disabled={loading}
              className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Sync Forex Rates</span>
            </button>
          </div>
        </div>

        {/* Currency Selector */}
        <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] font-mono">
              Select Target Currency
            </span>
            <span className="text-emerald-600 text-[10px] font-mono font-bold">
              REDIS CACHED EXCHANGES
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {forexStatus?.supportedCurrencies?.map((curr: CurrencyMeta) => (
              <button
                key={curr.code}
                onClick={() => handleCurrencyChange(curr.code)}
                className={`p-4 rounded-2xl border text-left transition-all space-y-1 ${
                  selectedCurrency === curr.code
                    ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37] shadow-md font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">
                    {curr.symbol} {curr.code}
                  </span>
                  {selectedCurrency === curr.code && (
                    <CheckCircle2 className="h-4 w-4 text-slate-950" />
                  )}
                </div>
                <div className="text-[10px] opacity-80 truncate">{curr.name}</div>
                <div className="text-[10px] font-mono pt-1">
                  1 INR = {curr.exchangeRateToInr} {curr.code}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Localized Price Previews */}
        <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 flex items-center gap-2 font-serif">
              <ShoppingBag className="h-4 w-4 text-[#D4AF37]" />
              <span>Real-Time Localized Product Price Previews</span>
            </span>
            <span className="text-[#D4AF37] text-[10px] font-mono font-bold">
              Active Currency: {selectedCurrency} (1.5% FX Buffer)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {demoProducts.map((prod) => {
              const result = convertedPrices[prod.id];
              return (
                <div
                  key={prod.id}
                  className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 shadow-sm"
                >
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] font-bold rounded text-[10px] font-mono">
                      {selectedCurrency} DISPLAY
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 font-serif pt-1">
                      {prod.title}
                    </h3>
                  </div>

                  <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
                    <div className="text-slate-500 text-[10px] font-mono">
                      Base Catalog: ₹{prod.basePriceInr.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xl font-bold font-mono text-emerald-600">
                      {result ? (
                        result.formattedPrice
                      ) : (
                        <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
                      )}
                    </div>
                    {result?.isGeoDetected && (
                      <div className="text-[10px] text-[#D4AF37] font-bold flex items-center gap-1 font-mono">
                        <Zap className="h-3 w-3" />
                        <span>Auto-Localized via GeoIP Header</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
