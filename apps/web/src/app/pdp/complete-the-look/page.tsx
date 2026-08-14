"use client";

import React from "react";
import CompleteTheLookWidget from "../../../components/recommendations/CompleteTheLookWidget";
import { ShoppingBag, Star, ShieldCheck, Truck } from "lucide-react";

export default function CompleteTheLookPdpPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Product Detail Hero */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border border-[#D4AF37]/30 rounded-3xl p-8 shadow-sm">
          {/* Main Product Image Placeholder */}
          <div className="h-[420px] bg-slate-100 rounded-2xl flex flex-col items-center justify-center space-y-3 border border-slate-200">
            <ShoppingBag className="h-16 w-16 text-[#D4AF37]" />
            <span className="text-xs font-mono text-[#D4AF37] font-bold">
              KANJEEVARAM GOLD SILK SAREE
            </span>
          </div>

          {/* Product Detail Actions */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] font-mono font-bold text-xs rounded-xl inline-block">
                LUXURY COUTURE
              </span>
              <h1 className="text-3xl font-bold font-serif text-slate-900">
                Kanjeevaram Gold Zari Silk Saree
              </h1>
              <div className="flex items-center space-x-2 text-xs font-mono">
                <div className="flex text-[#D4AF37]">{"★".repeat(5)}</div>
                <span className="text-slate-600 font-bold">(4.9 Rating • 128 Reviews)</span>
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-600 pt-2">₹24,999 INR</div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans pt-2">
                Handcrafted South Indian pure mulberry silk saree featuring genuine 24K gold zari
                woven borders and intricate peacock pallu motifs.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center space-x-2 text-slate-700">
                <Truck className="h-4 w-4 text-[#D4AF37]" />
                <span>Complimentary Express Delivery Across India & Overseas</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                <span>Silk Mark Certified 100% Pure Silk</span>
              </div>
            </div>
          </div>
        </div>

        {/* Complete the Look PDP Widget */}
        <CompleteTheLookWidget productId="prod-kanjeevaram-gold" />
      </div>
    </div>
  );
}
