"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Truck,
  ArrowLeft,
  Loader2,
  ExternalLink,
  Receipt,
  Sparkles,
  PackageCheck,
} from "lucide-react";

export default function AccountOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        const res = await fetch("http://localhost:4001/api/orders", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setOrders(json.data);
        }
      } catch (err) {
        console.error("Error loading account orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserOrders();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-6 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/account"
              className="text-xs font-bold uppercase tracking-widest text-[#E0A899] hover:underline inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Account</span>
            </Link>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#B76E79] uppercase tracking-widest">
              <Sparkles className="h-4 w-4" />
              <span>PURCHASE HISTORY & TRACKING</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-tight text-white">
              MY ORDERS ({orders.length})
            </h1>
          </div>

          <Link
            href="/track-order"
            className="px-5 py-3 bg-[#B76E79] hover:bg-[#E0A899] text-slate-950 font-bold text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg flex items-center gap-2"
          >
            <Truck className="h-4 w-4" />
            <span>Open Tracking Radar</span>
          </Link>
        </div>

        {/* Order Cards List */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 font-mono text-xs text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-[#B76E79]" />
            <span>FETCHING YOUR MENSWEAR ORDERS...</span>
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4 font-mono text-xs">
            <ShoppingBag className="h-10 w-10 text-[#B76E79] mx-auto" />
            <p className="text-slate-400">You have no previous order history records.</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-[#B76E79] text-slate-950 font-bold uppercase tracking-wider rounded-xl"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-6 font-mono">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-slate-900 border border-slate-800 hover:border-[#B76E79]/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl transition-all"
              >
                {/* Card Top */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase block font-bold">
                      ORDER REF
                    </span>
                    <strong className="text-lg font-serif font-bold text-white block">
                      {ord.id || ord.orderId}
                    </strong>
                    <span className="text-[10px] text-slate-400 block font-sans">
                      Placed:{" "}
                      {ord.createdAt
                        ? new Date(ord.createdAt).toLocaleDateString("en-IN")
                        : "Recent"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase border ${
                        ord.status === "DELIVERED"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : ord.status === "SHIPPED"
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                            : "bg-[#B76E79]/10 text-[#E0A899] border-[#B76E79]/30"
                      }`}
                    >
                      {ord.status || "PENDING"}
                    </span>

                    {/* DIRECT LINK TO TRACK ORDER ON PORT 3000 */}
                    <Link
                      href={`/track-order?orderId=${ord.id || ord.orderId}`}
                      className="px-4 py-2 bg-[#B76E79] hover:bg-[#E0A899] text-slate-950 font-bold text-[11px] uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-md"
                    >
                      <Truck className="h-3.5 w-3.5" />
                      <span>Track Order</span>
                    </Link>
                  </div>
                </div>

                {/* Purchased Items List */}
                <div className="space-y-3 font-sans">
                  {Array.isArray(ord.items) && ord.items.length > 0 ? (
                    ord.items.map((item: any, idx: number) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-slate-950 border border-slate-800/80 rounded-2xl flex items-center justify-between"
                      >
                        <div>
                          <h4 className="font-serif font-bold text-white text-sm">{item.title}</h4>
                          <span className="text-[10px] text-slate-400 font-mono">
                            Qty: {item.quantity || 1} | Size: {item.size || "L"}
                          </span>
                        </div>
                        <div className="text-emerald-400 font-mono font-bold text-sm">
                          ₹{((item.price || 0) * (item.quantity || 1)).toLocaleString("en-IN")}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-slate-400 text-xs">
                      Curated Menswear Apparel Bundle
                    </div>
                  )}
                </div>

                {/* Footer Breakdown */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 text-xs border-t border-slate-800 gap-2">
                  <div className="text-slate-400 font-mono text-[10px]">
                    Payment Mode: <strong className="text-white">{ord.paymentMethod}</strong> | Ref:{" "}
                    <strong className="text-[#E0A899]">{ord.gatewayTxId || "N/A"}</strong>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-slate-400 text-[10px] block">TOTAL AMOUNT PAID</span>
                    <strong className="text-emerald-400 font-bold text-base">
                      ₹{(ord.totalAmount || 0).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
