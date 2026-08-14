"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  RotateCcw,
  Sparkles,
  Loader2,
  CheckCircle2,
  Clock,
  Send,
  ExternalLink,
} from "lucide-react";

interface RecoveredCartItem {
  cartId: string;
  userId: string;
  userEmail: string;
  subtotal: number;
  recoveryCoupon: string;
  recoveryUrl: string;
}

export default function AdminAbandonedCartStudio() {
  const [loading, setLoading] = useState<boolean>(false);
  const [detectedCount, setDetectedCount] = useState<number | null>(null);
  const [recoveredCarts, setRecoveredCarts] = useState<RecoveredCartItem[]>([]);
  const [message, setResultMessage] = useState<string>("");

  const handleRunRecoveryScan = async () => {
    setLoading(true);
    setResultMessage("");

    try {
      const res = await fetch("http://localhost:4001/api/marketing/abandoned-carts/recover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
        }),
      });

      const json = await res.json();
      if (json.success) {
        setDetectedCount(json.data.detectedCount);
        setRecoveredCarts(json.data.recoveredCarts);
        setResultMessage(
          `Successfully processed ${json.data.detectedCount} idle carts. Generated ${json.data.recoveryEmailsSent} single-use 10% discount recovery links.`
        );
      } else {
        alert(`Recovery error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-700/60 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShoppingBag className="h-4 w-4" />
              <span>Automated Cart Recovery Workflow</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Abandoned Cart Recovery Studio
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Scans for uncompleted checkout sessions older than 2 hours and issues single-use 10%
              promo recovery URLs.
            </p>
          </div>

          <button
            onClick={handleRunRecoveryScan}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : (
              <>
                <RotateCcw className="h-4 w-4" />
                <span>Run Abandoned Cart Scan</span>
              </>
            )}
          </button>
        </div>

        {message && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-emerald-400 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {/* Carts Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Clock className="h-4 w-4 text-indigo-400" />
              <span>Recovered Abandoned Carts ({recoveredCarts.length})</span>
            </h2>
          </div>

          {recoveredCarts.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono py-8 text-center">
              Click 'Run Abandoned Cart Scan' to detect and generate recovery workflows for idle
              shopping carts.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                    <th className="py-3 px-3">Cart / Order ID</th>
                    <th className="py-3 px-3">Customer Email</th>
                    <th className="py-3 px-3">Cart Subtotal</th>
                    <th className="py-3 px-3">Issued Promo</th>
                    <th className="py-3 px-3 text-right">Recovery Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40 font-mono">
                  {recoveredCarts.map((c) => (
                    <tr key={c.cartId} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-white font-sans">
                        {c.cartId.slice(0, 8)}...
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">{c.userEmail}</td>
                      <td className="py-3.5 px-3 text-emerald-400 font-bold">
                        ₹{c.subtotal.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 text-indigo-400 font-bold">{c.recoveryCoupon}</td>
                      <td className="py-3.5 px-3 text-right">
                        <a
                          href={c.recoveryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-lg text-[11px] font-bold hover:bg-indigo-500/20 transition-all"
                        >
                          <span>Preview Checkout</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
