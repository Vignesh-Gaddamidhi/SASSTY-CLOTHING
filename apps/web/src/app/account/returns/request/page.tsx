"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Sparkles, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function StorefrontRmaRequestPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Form State
  const [selectedOrderId, setSelectedOrderId] = useState("SST-ORD-100201");
  const [customerEmail, setCustomerEmail] = useState("vignesh@example.com");
  const [requestType, setRequestType] = useState<"RETURN_FOR_REFUND" | "SIZE_EXCHANGE">(
    "RETURN_FOR_REFUND"
  );
  const [reason, setReason] = useState("Fit / Size Too Large");
  const [requestedExchangeSize, setRequestedExchangeSize] = useState("L");
  const [pickupAddress, setPickupAddress] = useState(
    "Flat 402, Jubilee Hills, Hyderabad, Telangana - 500033"
  );
  const [damageProofUrl, setDamageProofUrl] = useState(
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80"
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRma, setSuccessRma] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setIsMounted(true);

    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:4001/api/orders", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setOrders(json.data);
          setSelectedOrderId(json.data[0].id || json.data[0].orderId);
        }
      } catch (err) {
        console.error("Error loading delivered orders for RMA:", err);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();
  }, []);

  const handleSubmitRma = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId || !reason || !pickupAddress) {
      setErrorMsg("Please complete all required RMA details.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const selectedOrder = orders.find(
        (o) => o.id === selectedOrderId || o.orderId === selectedOrderId
      );
      const itemsToReturn = selectedOrder?.items || [
        {
          sku: "SST-TEE-2026-BLK-M",
          title: "320 GSM French Terry Drop Shoulder Tee",
          quantity: 1,
          size: "M",
        },
      ];

      const res = await fetch("http://localhost:4001/api/returns/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: selectedOrderId,
          customerEmail,
          requestType,
          reason,
          requestedExchangeSize: requestType === "SIZE_EXCHANGE" ? requestedExchangeSize : null,
          items: itemsToReturn,
          damageProofUrls: damageProofUrl ? [damageProofUrl] : [],
          pickupAddress,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "RMA Submission failed.");
      }

      setSuccessRma(json.data);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit RMA return request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Prevent Hydration mismatch by waiting for client mount
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-white text-black py-12 flex flex-col items-center justify-center space-y-3 font-mono text-xs">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
        <span>LOADING RMA RETURN STUDIO...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans py-12 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <Link
            href="/account"
            className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37] hover:underline inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Account Hub</span>
          </Link>

          <div className="flex items-center justify-center space-x-2 text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>15-DAY HIGH-LUXURY RMA RETURN & EXCHANGE</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-tight text-black">
            REQUEST RETURN OR EXCHANGE
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-lg mx-auto font-sans">
            Select your delivered order, specify return reason or requested exchange size, and
            arrange doorstep reverse pickup.
          </p>
        </div>

        {errorMsg && (
          <div className="p-4 bg-neutral-100 border border-black/20 text-black text-xs font-mono font-bold uppercase tracking-wider rounded-2xl flex items-center gap-3">
            <AlertCircle className="h-5 w-5 flex-shrink-0 text-[#D4AF37]" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successRma ? (
          <div className="p-8 bg-neutral-50 border border-black/10 rounded-3xl space-y-6 font-mono text-xs text-center shadow-xl">
            <div className="h-16 w-16 bg-black text-[#D4AF37] rounded-full flex items-center justify-center mx-auto border border-black">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest block">
                RMA REVERSE LOGISTICS GENERATED
              </span>
              <h2 className="text-2xl font-serif font-bold text-black uppercase">
                RMA #{successRma.rmaNumber}
              </h2>
              <p className="text-neutral-600 font-sans text-xs">
                Reverse courier pickup scheduled for {successRma.pickupAddress}. Your AWB is{" "}
                <strong className="text-black">{successRma.reverseAwb}</strong>.
              </p>
            </div>

            <div className="p-4 bg-white border border-black/10 rounded-2xl text-left space-y-2 text-[11px] font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">Order Ref:</span>
                <span className="font-bold text-black">{successRma.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Request Type:</span>
                <span className="font-bold text-black">{successRma.requestType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Reason:</span>
                <span className="font-bold text-black">{successRma.reason}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">RMA Status:</span>
                <span className="font-bold text-[#D4AF37] uppercase">{successRma.status}</span>
              </div>
            </div>

            <Link
              href="/account"
              className="inline-block px-8 py-3.5 bg-black text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-neutral-800 transition-all border border-black"
            >
              Return to Account Hub
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmitRma}
            className="bg-neutral-50 border border-black/10 p-6 sm:p-8 rounded-3xl shadow-xl space-y-6 font-mono text-xs"
          >
            <div className="space-y-1">
              <label className="font-bold uppercase text-neutral-600 block">
                Select Delivered Order *
              </label>
              {loadingOrders ? (
                <div className="p-3 bg-white border border-black/10 rounded-xl text-neutral-400">
                  Loading orders...
                </div>
              ) : (
                <select
                  value={selectedOrderId}
                  onChange={(e) => setSelectedOrderId(e.target.value)}
                  className="w-full bg-white border border-black/10 p-3 rounded-2xl text-black font-bold focus:outline-none focus:border-[#D4AF37]"
                >
                  {orders.map((ord) => (
                    <option key={ord.id} value={ord.id}>
                      #{ord.id} - {ord.customerName} (₹{ord.totalAmount?.toLocaleString("en-IN")})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold uppercase text-neutral-600 block">
                  RMA Request Type *
                </label>
                <select
                  value={requestType}
                  onChange={(e: any) => setRequestType(e.target.value)}
                  className="w-full bg-white border border-black/10 p-3 rounded-2xl text-black font-bold focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="RETURN_FOR_REFUND">Return for Store Refund / Credit</option>
                  <option value="SIZE_EXCHANGE">Size Exchange (Free Replacement)</option>
                </select>
              </div>

              {requestType === "SIZE_EXCHANGE" && (
                <div className="space-y-1">
                  <label className="font-bold uppercase text-neutral-600 block">
                    Requested Replacement Size *
                  </label>
                  <select
                    value={requestedExchangeSize}
                    onChange={(e) => setRequestedExchangeSize(e.target.value)}
                    className="w-full bg-white border border-black/10 p-3 rounded-2xl text-black font-bold focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="S">S - Small</option>
                    <option value="M">M - Medium</option>
                    <option value="L">L - Large</option>
                    <option value="XL">XL - Extra Large</option>
                    <option value="XXL">XXL - Double XL</option>
                  </select>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-neutral-600 block">
                Reason for Return / Exchange *
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-white border border-black/10 p-3 rounded-2xl text-black font-bold focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Fit / Size Too Large">Fit / Size Too Large</option>
                <option value="Fit / Size Too Small">Fit / Size Too Small</option>
                <option value="Fabric Defect or Damage">Fabric Defect or Stitching Defect</option>
                <option value="Wrong Item Received">Wrong Item Delivered</option>
                <option value="Changed Mind">Changed Mind</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-neutral-600 block">
                Doorstep Reverse Pickup Address *
              </label>
              <input
                type="text"
                required
                value={pickupAddress}
                onChange={(e) => setPickupAddress(e.target.value)}
                className="w-full bg-white border border-black/10 p-3 rounded-2xl text-black font-sans text-xs focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-neutral-600 block">
                Photo / Defect Proof Attachment URL
              </label>
              <input
                type="text"
                value={damageProofUrl}
                onChange={(e) => setDamageProofUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full bg-white border border-black/10 p-3 rounded-2xl text-black font-mono text-xs focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black hover:bg-neutral-800 text-[#D4AF37] font-bold text-xs uppercase tracking-widest py-4 transition-all rounded-2xl shadow-xl flex items-center justify-center space-x-2 border border-black"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
              ) : (
                <>
                  <RotateCcw className="h-4 w-4 text-[#D4AF37]" />
                  <span>Submit Return Request & Generate Reverse AWB</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
