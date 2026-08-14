"use client";

import React, { useState } from "react";
import {
  Zap,
  Send,
  ShoppingBag,
  CreditCard,
  Truck,
  CheckCircle2,
  RotateCcw,
  Loader2,
  Sparkles,
} from "lucide-react";

interface MilestoneResult {
  event: string;
  orderNumber: string;
  enqueuedDispatchesCount: number;
  dispatches: { channel: string; jobId: string }[];
  triggeredAt: string;
}

export default function OrderMilestoneTriggersStudio() {
  const [event, setEvent] = useState<string>("ORDER_PLACED");
  const [orderNumber, setOrderNumber] = useState<string>("ORD-9281");
  const [customerName, setCustomerName] = useState<string>("Vignesh Gaddamidhi");
  const [customerEmail, setCustomerEmail] = useState<string>("vignesh@sassty.com");
  const [customerPhone, setCustomerPhone] = useState<string>("+919876543210");
  const [grandTotal, setGrandTotal] = useState<number>(2499);
  const [courierName, setCourierName] = useState<string>("BlueDart Express");
  const [trackingNumber, setTrackingNumber] = useState<string>("AWB-8972103");

  const [triggering, setTriggering] = useState<boolean>(false);
  const [result, setResult] = useState<MilestoneResult | null>(null);

  const handleSimulateTrigger = async () => {
    setTriggering(true);
    setResult(null);
    try {
      const res = await fetch("http://localhost:4001/api/notifications/triggers/order-milestone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          event,
          orderNumber,
          customerName,
          customerEmail,
          customerPhone,
          grandTotal,
          courierName,
          trackingNumber,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResult(json.data);
      }
    } catch (err: any) {
      alert(`Trigger Error: ${err.message}`);
    } finally {
      setTriggering(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Zap className="h-4 w-4" />
              <span>Automated Transactional Event Pipeline</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Order Milestone Event Triggers Studio
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Milestone Trigger Selector (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <ShoppingBag className="h-4 w-4 text-indigo-400" />
              <span>Milestone Trigger Simulator</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Order Lifecycle Event Milestone
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    {
                      id: "ORDER_PLACED",
                      label: "Order Placed (Draft / Pending)",
                      icon: ShoppingBag,
                    },
                    {
                      id: "PAYMENT_CONFIRMED",
                      label: "Payment Confirmed (Paid)",
                      icon: CreditCard,
                    },
                    { id: "OUT_FOR_DELIVERY", label: "Out for Delivery", icon: Truck },
                    { id: "DELIVERED", label: "Delivered & Fulfilled", icon: CheckCircle2 },
                    { id: "REFUND_PROCESSED", label: "Refund Processed", icon: RotateCcw },
                  ].map((m) => {
                    const IconComp = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setEvent(m.id)}
                        className={`p-3 rounded-xl border text-left font-bold text-xs flex items-center justify-between transition-all ${
                          event === m.id
                            ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                            : "bg-[#0f172a] text-slate-400 border-slate-700/80 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <IconComp className="h-4 w-4" />
                          <span>{m.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Order Number
                </label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Customer Email
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Customer Phone (WhatsApp / SMS)
                </label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <button
                onClick={handleSimulateTrigger}
                disabled={triggering}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {triggering ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Trigger Order Milestone Event</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Trigger Dispatch Output (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Multi-Channel Dispatch Pipeline Output</span>
            </h2>

            {!result ? (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500 space-y-2">
                <Zap className="h-8 w-8 text-indigo-500/40 animate-pulse" />
                <span className="text-xs font-mono uppercase">
                  Select a milestone event and click 'Trigger Order Milestone Event' to simulate
                  multi-channel dispatches
                </span>
              </div>
            ) : (
              <div className="space-y-4 font-sans text-xs">
                <div className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-sm">
                      Milestone Event: {result.event}
                    </span>
                    <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded font-mono text-[10px]">
                      {result.enqueuedDispatchesCount} Jobs Enqueued
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs">
                    Automated Handlebars templates compiled and queued asynchronously for Order #
                    {result.orderNumber}.
                  </p>

                  <div className="pt-2 font-mono text-[11px] text-slate-300 space-y-1">
                    {result.dispatches.map((d, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between p-2 bg-slate-800/60 rounded-lg"
                      >
                        <span className="font-bold text-indigo-400">{d.channel}</span>
                        <span>Job ID: {d.jobId}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
