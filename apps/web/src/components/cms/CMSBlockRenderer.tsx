"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles, Play, CheckCircle2 } from "lucide-react";

export interface SectionBlockData {
  id: string;
  type: string;
  position: number;
  headline?: string;
  subheadline?: string;
  content?: any;
}

export default function CMSBlockRenderer({ block }: { block: SectionBlockData }) {
  const content = block.content || {};

  switch (block.type) {
    case "HERO_BANNER":
      return (
        <div className="relative w-full rounded-3xl overflow-hidden bg-secondary border border-border my-8 font-sans">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 sm:p-12 lg:p-16">
            <div className="space-y-6">
              <span className="inline-block text-[10px] font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Special Collection Feature
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-luxury text-foreground leading-tight">
                {block.headline || "OWN THE STREET"}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-md">
                {block.subheadline || "Explore curated luxury apparel and limited drop essentials."}
              </p>
              {content.ctaText && (
                <Link
                  href={content.ctaUrl || "/collections"}
                  className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity shadow-sm"
                >
                  <span>{content.ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
            {content.imageUrl && (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-md">
                <img
                  src={content.imageUrl}
                  alt={block.headline || "Hero Banner"}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      );

    case "RICH_TEXT_MARKDOWN":
      return (
        <div className="my-8 max-w-4xl mx-auto p-8 bg-card border border-border rounded-2xl space-y-4 font-sans">
          {block.headline && (
            <h2 className="font-serif text-2xl font-bold uppercase tracking-luxury text-foreground border-b border-border pb-3">
              {block.headline}
            </h2>
          )}
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {block.subheadline}
          </p>
        </div>
      );

    case "VIDEO_FEATURE":
      return (
        <div className="my-8 rounded-3xl overflow-hidden bg-black text-white p-8 sm:p-12 relative border border-slate-800 space-y-4 text-center">
          <span className="text-[10px] font-bold uppercase tracking-luxury text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Editorial Campaign Video
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold uppercase tracking-luxury text-white">
            {block.headline || "Campaign Drop Film"}
          </h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">{block.subheadline}</p>
          <div className="pt-4 flex justify-center">
            <button className="h-16 w-16 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-all">
              <Play className="h-6 w-6 fill-current ml-1" />
            </button>
          </div>
        </div>
      );

    case "ACCORDION_FAQ":
      return (
        <div className="my-8 max-w-3xl mx-auto space-y-4 font-sans">
          <div className="text-center space-y-2">
            <h2 className="font-serif text-2xl font-bold uppercase tracking-luxury text-foreground">
              {block.headline || "Frequently Asked Questions"}
            </h2>
            <p className="text-xs text-muted-foreground">{block.subheadline}</p>
          </div>
          <div className="space-y-3 pt-4">
            <div className="p-4 bg-card border border-border rounded-xl text-xs space-y-2">
              <div className="font-bold text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600" />
                <span>What is the standard delivery timeline for orders?</span>
              </div>
              <p className="text-muted-foreground leading-relaxed pl-6">
                Standard express shipping takes 2-4 business days across India. Order tracking
                details are sent automatically via SMS and WhatsApp.
              </p>
            </div>
            <div className="p-4 bg-card border border-border rounded-xl text-xs space-y-2">
              <div className="font-bold text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600" />
                <span>What is the return and exchange policy?</span>
              </div>
              <p className="text-muted-foreground leading-relaxed pl-6">
                We offer a 14-day hassle-free return and exchange policy. Items must be unworn with
                original tags attached.
              </p>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="my-8 p-6 bg-card border border-border rounded-2xl text-xs font-sans space-y-2">
          <span className="text-[10px] text-amber-600 font-bold uppercase font-mono">
            Block Type: {block.type}
          </span>
          <h3 className="font-bold text-foreground text-sm uppercase">{block.headline}</h3>
          <p className="text-muted-foreground">{block.subheadline}</p>
        </div>
      );
  }
}
