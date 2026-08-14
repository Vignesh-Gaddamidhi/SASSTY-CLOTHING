"use client";

import React, { useState, useEffect } from "react";
import { Clock, Flame } from "lucide-react";

interface FlashSaleItem {
  id: string;
  salePrice: number;
  stockLimit: number;
  claimedCount: number;
  product: {
    id: string;
    title: string;
    slug: string;
    basePrice: number;
    media: { url: string; altText: string | null }[];
  };
}

interface FlashSale {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  items: FlashSaleItem[];
}

export function FlashSaleBanner() {
  const [sales, setSales] = useState<FlashSale[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const fetchSales = async () => {
    try {
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001";
      const res = await fetch(`${apiHost}/api/marketing/flash-sales`);
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) {
        setSales(json.data);
      } else {
        setFallbackSale();
      }
    } catch (err) {
      console.error("Flash sale fetch error:", err);
      setFallbackSale();
    } finally {
      setLoading(false);
    }
  };

  const setFallbackSale = () => {
    const futureDate = new Date(new Date().getTime() + 6 * 3600 * 1000).toISOString();
    setSales([
      {
        id: "flash-1",
        title: "PRIVATE ARCHIVE MIDNIGHT DROP",
        startsAt: new Date().toISOString(),
        endsAt: futureDate,
        items: [
          {
            id: "item-f1",
            salePrice: 1899,
            stockLimit: 50,
            claimedCount: 38,
            product: {
              id: "prod-f1",
              title: "Heavyweight Acid-Wash Oversized Tee",
              slug: "heavyweight-acid-wash-oversized-tee",
              basePrice: 2999,
              media: [
                {
                  url: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&q=80",
                  altText: null,
                },
              ],
            },
          },
        ],
      },
    ]);
  };

  useEffect(() => {
    setIsMounted(true);
    fetchSales();
  }, []);

  const currentSale = sales[0];

  useEffect(() => {
    if (!currentSale) return;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const endTime = new Date(currentSale.endsAt).getTime();
      const diff = Math.max(0, endTime - now);

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentSale]);

  if (!isMounted || loading || !currentSale) return null;

  return (
    <section className="bg-gradient-to-r from-red-950 via-slate-900 to-indigo-950 border-y border-red-500/30 text-white py-8 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-red-500/20 border border-red-500/40 text-red-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse font-mono">
            <Flame className="h-4 w-4" />
            <span>Limited-Time Flash Event</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight font-serif">
            {currentSale.title}
          </h2>
        </div>

        <div className="flex items-center space-x-3 bg-black/40 border border-slate-800 p-3.5 rounded-2xl backdrop-blur-md">
          <Clock className="h-5 w-5 text-amber-400 animate-spin" />
          <div className="flex items-center space-x-2 font-mono text-lg font-bold">
            <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700 text-center">
              {String(timeLeft.hours).padStart(2, "0")}
              <span className="text-[10px] text-slate-400 block font-sans">HRS</span>
            </div>
            <span>:</span>
            <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700 text-center">
              {String(timeLeft.minutes).padStart(2, "0")}
              <span className="text-[10px] text-slate-400 block font-sans">MIN</span>
            </div>
            <span>:</span>
            <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700 text-center text-red-400">
              {String(timeLeft.seconds).padStart(2, "0")}
              <span className="text-[10px] text-slate-400 block font-sans">SEC</span>
            </div>
          </div>
        </div>
      </div>

      {currentSale.items.length > 0 && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {currentSale.items.map((item) => {
            const percentClaimed = Math.min(
              100,
              Math.round((item.claimedCount / item.stockLimit) * 100)
            );
            return (
              <div
                key={item.id}
                className="bg-[#121826]/80 border border-slate-800 rounded-2xl p-4 flex gap-4 items-center shadow-md"
              >
                {item.product.media[0] && (
                  <img
                    src={item.product.media[0].url}
                    alt={item.product.title}
                    className="w-16 h-20 object-cover rounded-xl border border-slate-700 flex-shrink-0"
                  />
                )}
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h4 className="text-xs font-bold line-clamp-1 font-serif">
                    {item.product.title}
                  </h4>
                  <div className="flex items-center space-x-2 font-mono text-xs">
                    <span className="text-emerald-400 font-bold">
                      ₹{item.salePrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-slate-500 line-through">
                      ₹{Number(item.product.basePrice).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-amber-500 to-red-500 h-full transition-all"
                        style={{ width: `${percentClaimed}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-slate-400 flex justify-between font-mono">
                      <span>{percentClaimed}% Claimed</span>
                      <span>{item.stockLimit - item.claimedCount} left</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
