"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Truck,
  Sparkles,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Box,
  Scale,
} from "lucide-react";

export default function ShippingDispatchStudioPage() {
  const [manifests, setManifests] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [carrier, setCarrier] = useState<"SHIPROCKET" | "DELHIVERY" | "BLUEDART">("SHIPROCKET");
  const [deadWeightKg, setDeadWeightKg] = useState(0.8);
  const [lengthCm, setLengthCm] = useState(30);
  const [widthCm, setWidthCm] = useState(25);
  const [heightCm, setHeightCm] = useState(10);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const [mRes, oRes] = await Promise.all([
        fetch("http://localhost:4001/api/orders/shipping/manifests", { cache: "no-store" }),
        fetch("http://localhost:4001/api/orders", { cache: "no-store" }),
      ]);

      const mJson = await mRes.json();
      const oJson = await oRes.json();

      if (mJson.success && Array.isArray(mJson.data)) {
        setManifests(mJson.data);
      }
      if (oJson.success && Array.isArray(oJson.data)) {
        setOrders(oJson.data);
        if (oJson.data.length > 0) {
          setSelectedOrderId(oJson.data[0].id || oJson.data[0].orderId);
        }
      }
    } catch (err: any) {
      console.error("Error loading 3PL data:", err);
      setErrorMsg("Failed to connect to Port 4001 API Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleGenerateAwb = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId) {
      setErrorMsg("Please select an order for 3PL dispatch.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/orders/shipping/generate-awb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: selectedOrderId,
          carrier,
          deadWeightKg,
          lengthCm,
          widthCm,
          heightCm,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "AWB generation failed.");
      }

      setSuccessMsg(`Generated ${json.data.courierPartner} AWB: ${json.data.awbNumber}`);
      setTimeout(() => setSuccessMsg(""), 4000);
      setManifests((prev) => [json.data, ...prev.filter((m) => m.orderId !== selectedOrderId)]);
      fetchData();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to generate AWB.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Volumetric Weight Calculation
  const volumetricWeight = Number(((lengthCm * widthCm * heightCm) / 5000).toFixed(2));
  const billableWeight = Math.max(deadWeightKg, volumetricWeight);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Truck className="h-4 w-4 text-[#D4AF37]" />
              <span>3PL CARRIER INTEGRATION & AUTOMATED AWB GENERATION</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              3PL Shipping Dispatch Studio
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Manifests</span>
          </button>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          {/* Builder Form */}
          <form
            onSubmit={handleGenerateAwb}
            className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span>Generate 3PL AWB & Dispatch Parcel</span>
            </h2>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Target Order *</label>
              <select
                value={selectedOrderId}
                onChange={(e) => setSelectedOrderId(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white font-bold focus:outline-none"
              >
                {orders.map((ord) => (
                  <option key={ord.id} value={ord.id}>
                    #{ord.id} - {ord.customerName} (Status: {ord.status})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">
                Select 3PL Carrier Partner *
              </label>
              <select
                value={carrier}
                onChange={(e: any) => setCarrier(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-indigo-300 font-bold focus:outline-none"
              >
                <option value="SHIPROCKET">Shiprocket (Multi-Courier Smart Engine)</option>
                <option value="DELHIVERY">Delhivery Direct Express</option>
                <option value="BLUEDART">BlueDart Priority Air</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Scale Weight (Kg)
                </label>
                <input
                  type="number"
                  step="0.05"
                  value={deadWeightKg}
                  onChange={(e) => setDeadWeightKg(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Volumetric (Kg)</label>
                <div className="p-2.5 bg-[#0f172a] border border-slate-700 rounded-xl text-amber-400 font-bold">
                  {volumetricWeight} Kg
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">L (cm)</label>
                <input
                  type="number"
                  value={lengthCm}
                  onChange={(e) => setLengthCm(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">W (cm)</label>
                <input
                  type="number"
                  value={widthCm}
                  onChange={(e) => setWidthCm(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">H (cm)</label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold"
                />
              </div>
            </div>

            <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1 text-[10px]">
              <span className="text-slate-400 uppercase font-bold block">
                Billable Freight Weight
              </span>
              <div className="text-emerald-400 font-bold text-xs">
                {billableWeight} Kg (Higher of Scale vs. Volumetric)
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Truck className="h-4 w-4" />
                  <span>Generate AWB & Mark Order Shipped</span>
                </>
              )}
            </button>
          </form>

          {/* Active Manifests Table */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Box className="h-4 w-4 text-indigo-400" />
              <span>3PL Manifest Registry ({manifests.length})</span>
            </h2>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
            ) : manifests.length === 0 ? (
              <div className="py-16 text-center text-slate-400">
                No 3PL shipping manifests generated.
              </div>
            ) : (
              <div className="space-y-3">
                {manifests.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-amber-400 text-sm">{item.awbNumber}</div>
                      <div className="text-white text-xs font-sans font-bold">
                        {item.courierPartner}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Order #{item.orderId} | Freight Fee: ₹{item.shippingFeeInr} | Weight:{" "}
                        {item.billableWeightKg || 1} Kg
                      </div>
                    </div>

                    <a
                      href={item.trackingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-slate-800 hover:bg-slate-700 text-indigo-400 rounded-xl transition-all flex items-center justify-center gap-1.5 font-bold text-[10px] uppercase"
                    >
                      <span>Track AWB</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
