import React from "react";
import Link from "next/link";
import { WifiOff, RefreshCw, ShoppingBag, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Offline Mode | SASSTY CLOTHING",
  description: "You are currently offline. Check your network connection.",
};

export default function OfflineFallbackPage() {
  return (
    <div className="w-full bg-background text-foreground min-h-[80vh] flex items-center justify-center font-sans p-6">
      <div className="max-w-md w-full text-center space-y-6 bg-card border border-border p-8 rounded-3xl shadow-xl">
        <div className="h-16 w-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto text-amber-500">
          <WifiOff className="h-8 w-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <span className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury font-mono block">
            PWA Service Worker Fallback
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-luxury text-foreground">
            You Are Offline
          </h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            It looks like you've lost your network connection. Don't worry—your cart and recent
            searches are saved locally.
          </p>
        </div>

        <div className="pt-4 space-y-3">
          <Link
            href="/"
            className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold uppercase text-xs tracking-wider flex items-center justify-center space-x-2 shadow-md hover:opacity-90 transition-opacity"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Reconnecting</span>
          </Link>

          <Link
            href="/search"
            className="w-full bg-secondary text-foreground hover:bg-secondary/80 py-3 rounded-xl font-bold uppercase text-xs tracking-wider flex items-center justify-center space-x-2 transition-colors border border-border"
          >
            <ShoppingBag className="h-4 w-4 text-amber-500" />
            <span>Browse Cached Catalog</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
