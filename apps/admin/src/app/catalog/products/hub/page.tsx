"use client";

import React from "react";
import Link from "next/link";
import {
  Layers,
  PackagePlus,
  Wand2,
  Sliders,
  Share2,
  FileSpreadsheet,
  Download,
  ArrowLeft,
} from "lucide-react";

export default function ProductsHubPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-700/60 pb-6 space-y-1">
        <Link
          href="/"
          className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Main Dashboard</span>
        </Link>
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
          GARMENT CATALOG MANAGEMENT
        </span>
        <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
          PRODUCTS WORKSPACE HUB (7 PRODUCT ACTIONS)
        </h1>
      </div>

      {/* 7 Product Operations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. Catalog Batch Table */}
        <Link
          href="/catalog/products"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Layers className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            1. Catalog Batch Table
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Interactive master table with multi-select checkboxes, batch status toggles, stock
            increments, and deletes.
          </p>
        </Link>

        {/* 2. Product Master Create */}
        <Link
          href="/catalog/products/create"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <PackagePlus className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            2. Product Master Create
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Multi-tab form for detailed garment editing (General Info, Base Pricing, Tax Rates,
            Specs, and SEO Snippets).
          </p>
        </Link>

        {/* 3. Product Creation Wizard */}
        <Link
          href="/catalog/products/new"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Wand2 className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            3. Product Creation Wizard
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Guided 4-step wizard for rapid product onboarding and quick validation.
          </p>
        </Link>

        {/* 4. Variant Matrix Generator */}
        <Link
          href="/catalog/products/variants"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Sliders className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            4. Variant Matrix Generator
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automatic size and color combination builder with individual stock counts, SKU pricing,
            and swatch controls.
          </p>
        </Link>

        {/* 5. Cross-Sell & Upsells */}
        <Link
          href="/catalog/products/cross-sell"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Share2 className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            5. Cross-Sell & Upsells
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Link complementary garments ("Pairs Well With") and premium upsell recommendations to
            product records.
          </p>
        </Link>

        {/* 6. Bulk CSV Import */}
        <Link
          href="/catalog/products/import"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            6. Bulk CSV Import
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Upload spreadsheets to import thousands of garment records simultaneously with
            validation.
          </p>
        </Link>

        {/* 7. Bulk Catalog Export */}
        <Link
          href="/catalog/products/export"
          className="border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl space-y-3 hover:border-indigo-500 transition-colors shadow-md block group"
        >
          <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl w-fit text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <Download className="h-6 w-6" />
          </div>
          <h2 className="font-serif font-bold text-base uppercase tracking-wider text-white">
            7. Bulk Catalog Export
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Generate and download filtered .csv or .xlsx product catalog exports with column
            customization.
          </p>
        </Link>
      </div>
    </div>
  );
}
