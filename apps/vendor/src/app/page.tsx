"use client";

import React, { useState, useEffect } from "react";
import {
  Store,
  Package,
  Receipt,
  DollarSign,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  Truck,
  Layers,
} from "lucide-react";

interface Product {
  id: string;
  sku: string;
  title: string;
  priceInr: number;
  stockQty: number;
  status: string;
}

interface OrderItem {
  orderId: string;
  customerName: string;
  itemsCount: number;
  totalVendorPayoutInr: number;
  fulfillmentStatus: string;
  orderedAt: string;
}

export default function VendorDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/vendor/metrics");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch Vendor Portal metrics error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/20 pb-5 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <Store className="h-6 w-6 font-bold" />
          </div>
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest block">
              MARKETPLACE SELLER CONTROL CENTER
            </label>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              {data?.vendorName || "Royal Silk House"} Seller Portal
            </h1>
          </div>
        </div>

        <button
          onClick={fetchMetrics}
          disabled={loading}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh Fulfillment Queue</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Pending Commission Payout
          </label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-emerald-400" />
            <span>₹{data?.pendingPayoutInr?.toLocaleString() || "53,497"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Net payout after {data?.commissionRatePercent || 10}% marketplace fee.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Active Catalog Items
          </label>
          <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
            <Package className="h-5 w-5 text-indigo-400" />
            <span>{data?.totalProductsCount || 2} SKUs</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Assigned marketplace product listings.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">Fulfillment Orders</label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <Receipt className="h-5 w-5 text-emerald-400" />
            <span>{data?.totalActiveOrdersCount || 2} Pending</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Ready to ship from seller hub.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">Marketplace Status</label>
          <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-400" />
            <span>VERIFIED SELLER</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Zero SLA breach rate recorded.
          </p>
        </div>
      </div>

      {/* Fulfillment Queue Table */}
      <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
        <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
          <Truck className="h-4 w-4 text-indigo-400" />
          <span>Fulfillment Queue & Pick-Pack Orders ({data?.fulfillmentQueue?.length || 0})</span>
        </label>

        {loading || !data ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="space-y-4 font-mono text-xs">
            {data.fulfillmentQueue.map((item: OrderItem) => (
              <div
                key={item.orderId}
                className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-3">
                    <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                      {item.fulfillmentStatus}
                    </span>
                    <span className="font-bold text-white text-sm">{item.orderId}</span>
                    <span className="text-muted-foreground text-[11px]">({item.customerName})</span>
                  </div>

                  <span className="text-indigo-400 font-bold text-xs">
                    Payout: ₹{item.totalVendorPayoutInr.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>
                    Ordered Items: <strong className="text-white">{item.itemsCount} Unit</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Order Time: {new Date(item.orderedAt).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Catalog List */}
      <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
        <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
          <Layers className="h-4 w-4 text-indigo-400" />
          <span>Assigned Product Catalog Listings ({data?.products?.length || 0})</span>
        </label>

        {loading || !data ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="space-y-4 font-mono text-xs">
            {data.products.map((prod: Product) => (
              <div
                key={prod.id}
                className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                      {prod.status}
                    </span>
                    <span className="font-bold text-white text-sm">{prod.title}</span>
                  </div>
                  <div className="text-muted-foreground text-[11px]">SKU: {prod.sku}</div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-emerald-400 font-bold text-sm">
                    ₹{prod.priceInr.toLocaleString()}
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    In Stock: <strong className="text-white">{prod.stockQty} Units</strong>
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
