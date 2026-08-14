"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Truck,
  Package,
  Clock,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialAwb = searchParams?.get("awb") || searchParams?.get("orderId") || "";

  const [searchQuery, setSearchQuery] = useState(initialAwb);
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleFetchTracking = async (queryToSearch: string) => {
    if (!queryToSearch || !queryToSearch.trim()) {
      setErrorMsg("Please enter an Order ID or AWB Tracking Number.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setTrackingData(null);

    try {
      const res = await fetch(
        `http://localhost:4001/api/tracking/public/${encodeURIComponent(queryToSearch.trim())}`,
        {
          cache: "no-store",
        }
      );

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Order tracking record not found.");
      }

      setTrackingData(json.data);
    } catch (err: any) {
      console.error("Tracking lookup error:", err);
      setErrorMsg(err.message || "Could not retrieve tracking details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialAwb) {
      handleFetchTracking(initialAwb);
    }
  }, [initialAwb]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFetchTracking(searchQuery);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <Link
          href="/"
          className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37] hover:underline inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Menswear Storefront</span>
        </Link>

        <div className="flex items-center justify-center space-x-2 text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
          <Sparkles className="h-4 w-4" />
          <span>REAL-TIME LOGISTICS RADAR</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold uppercase tracking-tight text-black">
          TRACK YOUR ORDER
        </h1>

        <p className="text-xs sm:text-sm text-neutral-600 max-w-lg mx-auto font-sans">
          Enter your Order Reference Number (e.g.{" "}
          <span className="font-mono text-black font-bold">SST-ORD-100201</span>) or 3PL Air Waybill
          Number to monitor shipment progress.
        </p>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="bg-neutral-50 border border-black/10 p-3 rounded-3xl shadow-lg flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g. SST-ORD-100201 or SR-AWB-987654321..."
            className="w-full bg-white border border-black/10 pl-12 pr-4 py-4 rounded-2xl text-xs sm:text-sm text-black font-mono focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-black hover:bg-neutral-800 text-[#D4AF37] px-8 py-4 text-xs font-mono font-bold uppercase tracking-widest rounded-2xl transition-all flex items-center justify-center space-x-2 shadow-md border border-black"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
          ) : (
            <Truck className="h-4 w-4 text-[#D4AF37]" />
          )}
          <span>{loading ? "SEARCHING..." : "TRACK SHIPMENT"}</span>
        </button>
      </form>

      {errorMsg && (
        <div className="p-5 bg-neutral-100 border border-black/20 text-black text-xs font-mono font-bold uppercase tracking-wider rounded-2xl flex items-center gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-[#D4AF37]" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Live Tracking Card Result */}
      {trackingData && (
        <div className="bg-neutral-50 border border-black/10 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl font-mono text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-black/10 pb-6 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 block font-bold uppercase tracking-wider">
                ORDER REFERENCE
              </span>
              <h2 className="text-2xl font-bold font-serif text-black">{trackingData.orderId}</h2>
              <span className="text-[11px] text-neutral-600 block font-sans">
                Placed on {new Date(trackingData.placedAt).toLocaleString("en-IN")}
              </span>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <span className="text-[10px] text-neutral-500 block font-bold uppercase tracking-wider">
                3PL CARRIER & AWB
              </span>
              <div className="text-[#D4AF37] font-bold text-sm">{trackingData.carrier}</div>
              <div className="text-black text-xs font-bold">AWB: {trackingData.awbNumber}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-neutral-500">
              <span className={trackingData.statusStep >= 1 ? "text-black font-extrabold" : ""}>
                1. Confirmed
              </span>
              <span className={trackingData.statusStep >= 2 ? "text-black font-extrabold" : ""}>
                2. Pick & Pack
              </span>
              <span className={trackingData.statusStep >= 3 ? "text-black font-extrabold" : ""}>
                3. Out For Delivery
              </span>
              <span className={trackingData.statusStep >= 4 ? "text-black font-extrabold" : ""}>
                4. Delivered
              </span>
            </div>

            <div className="w-full bg-white h-3 rounded-full overflow-hidden p-0.5 border border-black/20">
              <div
                className="bg-black h-full rounded-full transition-all duration-700"
                style={{ width: `${trackingData.progressPercentage}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-[11px] pt-1">
              <span className="text-neutral-600">
                Status: <strong className="text-black uppercase">{trackingData.status}</strong>
              </span>
              <span className="text-neutral-600">
                Est. Delivery:{" "}
                <strong className="text-[#D4AF37] font-bold">
                  {trackingData.estimatedDelivery}
                </strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-black/10">
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black/10 pb-2 flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                <span>Real-Time Shipment Log</span>
              </h3>

              <div className="space-y-5 border-l-2 border-black/20 pl-4 ml-2">
                {trackingData.timeline?.map((evt: any, idx: number) => (
                  <div key={idx} className="relative pl-4 space-y-1">
                    <div className="absolute -left-[23px] top-0.5 h-3.5 w-3.5 rounded-full bg-[#D4AF37] border-2 border-white" />
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-black font-bold uppercase">{evt.status}</span>
                      <span className="text-neutral-500">
                        {new Date(evt.timestamp).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="text-xs font-sans text-neutral-800 font-semibold">
                      {evt.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 bg-white border border-black/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black/10 pb-2 flex items-center gap-2">
                <Package className="h-4 w-4 text-[#D4AF37]" />
                <span>Package Contents ({trackingData.itemsCount})</span>
              </h3>

              <div className="space-y-2 text-xs font-sans">
                {trackingData.items?.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-neutral-50 border border-black/5 rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-black block">{item.title}</span>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        Size: {item.size}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-[#D4AF37]">Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-neutral-50 border border-black/10 rounded-xl space-y-1 text-[10px] text-neutral-600 font-mono">
                <div className="flex items-center gap-1 text-black font-bold uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" /> Verified SASSTY Shipment
                </div>
                <p>
                  Destination City:{" "}
                  <strong className="text-black">{trackingData.destinationCity}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function StorefrontTrackOrderPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans py-12 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-4xl mx-auto">
        <Suspense
          fallback={
            <div className="py-20 flex flex-col items-center justify-center space-y-3 font-mono text-xs text-neutral-500">
              <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
              <span>Loading Tracking Radar...</span>
            </div>
          }
        >
          <TrackOrderContent />
        </Suspense>
      </div>
    </div>
  );
}
