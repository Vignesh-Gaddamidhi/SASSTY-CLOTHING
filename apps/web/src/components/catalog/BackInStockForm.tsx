"use client";

import React, { useState } from "react";
import { Bell, CheckCircle2, Loader2, Send, Clock, Calendar } from "lucide-react";

export default function BackInStockForm({
  productId = "prod-kanjeevaram-gold",
  variantSku = "RSH-SILK-SAREE-XL",
  size = "XL",
}: {
  productId?: string;
  variantSku?: string;
  size?: string;
}) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preference, setPreference] = useState<"EMAIL" | "SMS" | "BOTH">("EMAIL");
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:4001/api/catalog/back-in-stock/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          variantSku,
          size,
          customerEmail: email,
          customerPhone: phone,
          channelPreference: preference,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSuccessMessage(json.message);
      }
    } catch (err) {
      console.error("Back-in-stock subscription error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-6 shadow-sm font-sans">
      <div className="border-b border-[#D4AF37]/20 pb-4 space-y-1">
        <div className="flex items-center space-x-2 text-[#D4AF37] font-mono font-bold text-xs">
          <Bell className="h-4 w-4" />
          <span>SIZE {size} CURRENTLY OUT OF STOCK</span>
        </div>
        <h3 className="text-xl font-bold font-serif text-slate-900">
          Get Notified When Replenished
        </h3>
        <p className="text-xs text-slate-600">
          Subscribe to receive instant SMS or Email alerts as soon as Size <strong>{size}</strong>{" "}
          is restocked.
        </p>
      </div>

      {successMessage ? (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-xs font-mono font-bold flex items-center space-x-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      ) : (
        <form onSubmit={handleSubscribe} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-700 block font-mono">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37]"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-700 block font-mono">
                Mobile Number (For SMS)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="text-slate-700 font-bold">Alert Channel:</span>
            {["EMAIL", "SMS", "BOTH"].map((ch) => (
              <label
                key={ch}
                className="flex items-center space-x-1.5 cursor-pointer text-slate-800"
              >
                <input
                  type="radio"
                  name="channel"
                  value={ch}
                  checked={preference === ch}
                  onChange={() => setPreference(ch as any)}
                  className="accent-[#D4AF37]"
                />
                <span>{ch}</span>
              </label>
            ))}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Notify Me On Replenishment</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
