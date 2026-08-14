"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function PromoBannerGrid() {
  return (
    <section className="py-16 bg-white text-slate-900 font-sans w-full">
      <div className="w-full px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Banner 1: Heavyweight Streetwear Drop */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white p-10 flex flex-col justify-between h-[360px] shadow-lg group">
            <img
              src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop"
              alt="Men's Heavyweight Streetwear"
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="relative z-10 space-y-3">
              <span className="px-3.5 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] font-mono text-xs font-bold rounded-full uppercase">
                LIMITED DROP
              </span>
              <h3 className="font-serif text-3xl font-bold uppercase tracking-tight">
                320 GSM HEAVYWEIGHT CAPSULE
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm font-sans leading-relaxed">
                Dense French terry hoodies and drop shoulder tees tailored for structured drape.
              </p>
            </div>

            <div className="relative z-10">
              <Link
                href="/collections/tees"
                className="inline-flex items-center space-x-2 px-7 py-3.5 bg-[#D4AF37] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 transition-all shadow-lg font-mono"
              >
                <span>Shop Capsule</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Banner 2: Raw Selvedge Denim & Trousers */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white p-10 flex flex-col justify-between h-[360px] shadow-lg group">
            <img
              src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"
              alt="Men's Raw Selvedge Denim"
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="relative z-10 space-y-3">
              <span className="px-3.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold rounded-full uppercase">
                SUSTAINABLE MENSWEAR
              </span>
              <h3 className="font-serif text-3xl font-bold uppercase tracking-tight">
                RAW SELVEDGE & BAGGIE CARGOS
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm font-sans leading-relaxed">
                Japanese 14oz shuttle-loomed denim and tactical multi-pocket trousers.
              </p>
            </div>

            <div className="relative z-10">
              <Link
                href="/collections/bottoms"
                className="inline-flex items-center space-x-2 px-7 py-3.5 bg-white text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-100 transition-all shadow-lg font-mono"
              >
                <span>Explore Denim & Cargos</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
