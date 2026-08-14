"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  Loader2,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = useState<any>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [customNote, setCustomNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchOrderDetailAndTimeline = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const [ordRes, timeRes] = await Promise.all([
        fetch(`http://localhost:4001/api/orders/${orderId}`, { cache: "no-store" }),
        fetch(`http://localhost:4001/api/orders/${orderId}/timeline`, { cache: "no-store" }),
      ]);

      const ordJson = await ordRes.json();
      const timeJson = await timeRes.json();

      if (ordJson.success && ordJson.data) {
        setOrder(ordJson.data);
      }
      if (timeJson.success && Array.isArray(timeJson.data)) {
        setTimeline(timeJson.data);
      }
    } catch (err: any) {
      console.error("Error fetching order timeline details:", err);
      setErrorMsg("Failed to connect to Port 4001 API Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderId) fetchOrderDetailAndTimeline();
  }, [orderId]);

  const handleAddTimelineLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNote.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`http://localhost:4001/api/orders/${orderId}/timeline`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: customNote.trim(),
          status: order?.status || "PROCESSING",
          actor: "Store Manager",
        }),
      });

      if (res.ok) {
        setCustomNote("");
        fetchOrderDetailAndTimeline();
      }
    } catch (err) {
      console.error("Error adding timeline entry:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col items-center justify-center space-y-3 font-mono text-xs">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
        <span>LOADING ORDER INSPECTOR & TIMELINE LOGS...</span>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-slate-100 p-8 flex flex-col items-center justify-center space-y-4 font-mono text-xs">
        <p className="text-red-400 font-bold">ORDER RECORD NOT FOUND</p>
        <Link
          href="/orders"
          className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold uppercase"
        >
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700/60 pb-5">
          <div className="space-y-1">
            <Link
              href="/orders"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1.5 font-mono mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Master Orders Directory</span>
            </Link>
            <div className="flex items-center space-x-3">
              <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white font-mono">
                Order #{order.id}
              </h1>
              <span
                className={`px-3 py-1 font-mono text-[10px] font-bold rounded-full uppercase border ${
                  order.status === "DELIVERED"
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                    : order.status === "SHIPPED"
                      ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                      : order.status === "PROCESSING"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                        : "bg-indigo-500/10 text-indigo-400 border-indigo-500/30"
                }`}
              >
                {order.status || "PENDING"}
              </span>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          {/* Left Column: Details & Items */}
          <div className="lg:col-span-6 space-y-6">
            {/* Customer Metadata */}
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4">
              <h2 className="font-serif text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3">
                Customer & Shipping Contact
              </h2>

              <div className="space-y-3 text-slate-300">
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Name</span>
                    <strong className="text-white font-sans">{order.customerName}</strong>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Email</span>
                    <strong className="text-white font-sans">{order.customerEmail}</strong>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Phone</span>
                    <strong className="text-white">{order.customerPhone}</strong>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">
                      Delivery Address
                    </span>
                    <strong className="text-white font-sans">{order.shippingAddress}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Line Items */}
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4">
              <h2 className="font-serif text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3">
                Purchased Line Items ({order.items?.length || 0})
              </h2>

              <div className="space-y-3">
                {order.items?.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-2xl flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-white font-sans">{item.title}</h4>
                      <span className="text-[10px] text-slate-400">
                        Qty: {item.quantity || 1} | Size: {item.size || "L"}
                      </span>
                    </div>
                    <div className="text-emerald-400 font-bold">
                      ₹{((item.price || 0) * (item.quantity || 1)).toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-700/60 space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal:</span>
                  <span className="text-white">
                    ₹
                    {(order.subtotal || Math.round(order.totalAmount * 0.85)).toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>GST Tax (18%):</span>
                  <span className="text-white">
                    ₹
                    {(order.gstTaxAmount || Math.round(order.totalAmount * 0.15)).toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                  <span>Grand Total:</span>
                  <span className="text-emerald-400 text-base">
                    ₹{(order.totalAmount || 0).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Timeline & Log Generator */}
          <div className="lg:col-span-6 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-6">
            <h2 className="font-serif text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#D4AF37]" />
              <span>Order Activity & Audit Timeline</span>
            </h2>

            {/* Timeline Log Feed */}
            <div className="space-y-6 pl-2 relative border-l-2 border-slate-700/60 ml-3">
              {timeline.map((evt: any, idx: number) => (
                <div key={evt.id || idx} className="relative pl-6 space-y-1">
                  <div className="absolute -left-[31px] top-0 h-4 w-4 rounded-full bg-indigo-600 border-2 border-[#1e293b] flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>

                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-indigo-400 uppercase">{evt.status}</span>
                    <span className="text-slate-400">
                      {evt.timestamp ? new Date(evt.timestamp).toLocaleString("en-IN") : "Just now"}
                    </span>
                  </div>

                  <p className="text-white font-sans text-xs font-semibold">{evt.message}</p>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Actor: {evt.actor || "System Automated"}
                  </span>
                </div>
              ))}
            </div>

            {/* Add Custom Note Form */}
            <form
              onSubmit={handleAddTimelineLog}
              className="pt-4 border-t border-slate-700/60 space-y-2"
            >
              <label className="text-[10px] text-slate-400 uppercase font-bold block">
                Append Custom Activity Log
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Verified payment proof with bank manager..."
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="flex-1 bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none font-sans text-xs"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold uppercase flex items-center gap-1.5 transition-all"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  <span>Log</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
