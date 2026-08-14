"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  WifiOff,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Database,
  CheckCircle2,
} from "lucide-react";
import {
  getOfflineCachedProducts,
  processPendingOfflineSync,
  CachedProduct,
} from "@/lib/offlineStore";

export default function OfflineCatalogPage() {
  const [cachedItems, setCachedItems] = useState<CachedProduct[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [syncMessage, setStatusMessage] = useState<string>("");

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      handleSync();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    getOfflineCachedProducts().then((items) => {
      if (items.length === 0) {
        setCachedItems([
          {
            id: "off-1",
            title: "Heavyweight 320 GSM Drop-Shoulder Tee",
            category: "Oversized Tees",
            basePrice: 2499,
            imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
            fabricDetails: "100% French Terry Cotton, 320 GSM Heavyweight Drape",
            gsmWeight: 320,
            cachedAt: Date.now(),
          },
          {
            id: "off-2",
            title: "Pure French Linen Resort Shirt",
            category: "Structured Shirts",
            basePrice: 2899,
            imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
            fabricDetails: "100% Pure Organic French Flax Linen",
            gsmWeight: 180,
            cachedAt: Date.now() - 3600000,
          },
        ]);
      } else {
        setCachedItems(items);
      }
    });

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    setStatusMessage("");
    const synced = await processPendingOfflineSync();
    setSyncing(false);
    setStatusMessage(`IndexedDB Sync Complete. Processed ${synced} pending offline mutation(s).`);
  };

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans py-12">
      <div className="container mx-auto px-4 sm:px-8 max-w-5xl space-y-8">
        <div className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury flex items-center gap-1.5 font-mono">
              <Database className="h-4 w-4" />
              <span>IndexedDB Offline Storage & Sync Engine</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-luxury text-foreground">
              Offline Catalog Hub
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <div
              className={`px-3 py-1.5 rounded-full border text-xs font-mono font-bold flex items-center space-x-2 ${
                isOnline
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
                  : "bg-red-500/10 border-red-500/30 text-red-500"
              }`}
            >
              {isOnline ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>ONLINE (REST API ACTIVE)</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-3.5 w-3.5 animate-pulse" />
                  <span>OFFLINE MODE (INDEXEDDB)</span>
                </>
              )}
            </div>

            <button
              onClick={handleSync}
              disabled={syncing}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-sm hover:opacity-90 transition-opacity"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
              <span>Sync Pending Actions</span>
            </button>
          </div>
        </div>

        {syncMessage && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{syncMessage}</span>
          </div>
        )}

        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-mono flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-amber-500" />
            <span>Cached Products Saved in Local Storage ({cachedItems.length})</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cachedItems.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-border rounded-2xl p-4 space-y-3 shadow-sm hover:border-amber-500/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-secondary relative">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    {item.gsmWeight && (
                      <span className="absolute top-2 left-2 bg-black/80 text-amber-400 font-mono font-bold text-[9px] px-2 py-0.5 rounded-full border border-amber-500/30">
                        {item.gsmWeight} GSM
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-muted-foreground uppercase block">
                      {item.category}
                    </span>
                    <h3 className="font-serif font-bold text-sm text-foreground line-clamp-1 uppercase">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 pt-0.5">
                      {item.fabricDetails}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <span className="font-mono text-amber-600 dark:text-amber-400 font-bold text-sm">
                    ₹{item.basePrice.toLocaleString("en-IN")}
                  </span>

                  <Link
                    href={`/products/${item.id}`}
                    className="bg-secondary text-foreground hover:bg-secondary/80 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-border"
                  >
                    <span>View</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
