"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  HelpCircle,
  Headphones,
  Sparkles,
  Heart,
  FileText,
  BookOpen,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-card border-t border-border/60 text-card-foreground font-sans pt-12 pb-8 transition-colors">
      <div className="container mx-auto px-4 sm:px-8 max-w-6xl space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Info & Mission (3 Cols) */}
          <div className="md:col-span-3 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-luxury text-foreground uppercase">
                SASSTY
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              High-fashion multi-tenant luxury apparel. Architected with 320 GSM heavyweight drape,
              custom washes, and raw streetwear aesthetics.
            </p>

            <div className="pt-2 flex items-center space-x-2 text-[11px] text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider font-mono">
              <Sparkles className="h-4 w-4" />
              <span>Complimentary Shipping Over ₹5,000</span>
            </div>
          </div>

          {/* Editorial Journal & Stories (3 Cols) */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <span className="font-bold text-foreground uppercase tracking-wider text-[11px] block font-mono border-b border-border pb-2">
              Editorial & Journal
            </span>
            <ul className="space-y-2 font-medium">
              <li>
                <Link
                  href="/journal"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <BookOpen className="h-3.5 w-3.5 text-amber-600" />
                  <span>The SASSTY Journal</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/journal/rise-of-320-gsm-heavyweight-streetwear"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <FileText className="h-3.5 w-3.5 text-amber-600" />
                  <span>320 GSM Fabric Deep-Dive</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/journal/resortwear-2026-french-linen-monochrome"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <FileText className="h-3.5 w-3.5 text-amber-600" />
                  <span>Resortwear & Linen Lookbook</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Policies & Governance (3 Cols) */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <span className="font-bold text-foreground uppercase tracking-wider text-[11px] block font-mono border-b border-border pb-2">
              Legal Policies & Terms
            </span>
            <ul className="space-y-2 font-medium">
              <li>
                <Link
                  href="/policy/terms-of-service"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Terms of Service</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/policy/privacy-policy"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Privacy Policy & DPDP</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/policy/shipping-policy"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Shipping & Delivery Terms</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/policy/about-us"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                  <span>About Us & Atelier Story</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support Hub (3 Cols) */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <span className="font-bold text-foreground uppercase tracking-wider text-[11px] block font-mono border-b border-border pb-2">
              Customer Support Care
            </span>
            <ul className="space-y-2 font-medium">
              <li>
                <Link
                  href="/orders/returns"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <Headphones className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Returns & RMA Exchange Hub</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                >
                  <Headphones className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Track Order Status</span>
                </Link>
              </li>
            </ul>

            <div className="p-3 bg-secondary/50 border border-border rounded-xl space-y-1 text-[11px] text-muted-foreground font-mono mt-3">
              <span className="font-bold text-foreground block">Customer Care Hours</span>
              <span>Mon - Sat: 10:00 AM - 7:00 PM IST</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted-foreground font-mono gap-4">
          <div>© {new Date().getFullYear()} SASSTY Enterprise Apparel. All rights reserved.</div>
          <div className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="h-3 w-3 text-red-500 fill-current" />
            <span>for Global Streetwear Aesthetics</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
