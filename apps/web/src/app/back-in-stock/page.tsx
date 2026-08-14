"use client";

import React, { useState, useEffect } from "react";
import BackInStockForm from "../../components/catalog/BackInStockForm";
import {
  Bell,
  RefreshCw,
  Loader2,
  Clock,
  CheckCircle2,
  Calendar,
  Layers,
  ShoppingBag,
} from "lucide-react";

interface SubRecord {
  subscriptionId: string;
  variantSku: string;
  size: string;
  customerEmail: string;
  channelPreference: string;
  status: string;
  subscribedAt: string;
}

export default function BackInStockStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/catalog/back-in-stock/report");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch back-in-stock report error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/30 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-500 via-[#D4AF37] to-amber-200 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <Bell className="h-6 w-6 font-bold" />
            </div>
            <div>
              <span className="text-[10px] text-[#D4AF37] font-mono font-bold uppercase tracking-widest block">
                REPLENISHMENT ALERT ENGINE
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-serif">
                Back-in-Stock & Pre-Order Notifications
              </h1>
            </div>
          </div>

          <button
            onClick={fetchReport}
            disabled={loading}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md font-sans"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Subscription Queue</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Waiting Subscriptions</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Clock className="h-6 w-6 text-[#D4AF37]" />
              <span>{report?.totalWaitingSubscriptions || 2} Waiting</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">Active stock alert requests.</p>
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Alerts Dispatched (24h)</span>
            <div className="text-2xl font-bold text-emerald-600 flex items-center gap-2 font-serif">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>{report?.notifiedCount24h || 18} Dispatched</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">
              SMS & Email replenishment webhooks.
            </p>
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Active Pre-Orders</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Calendar className="h-5 w-5 text-[#D4AF37]" />
              <span>{report?.totalPreOrdersActive || 1} Reserved</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">Deposit paid reservations.</p>
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Notification Channels</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Bell className="h-5 w-5 text-[#D4AF37]" />
              <span>EMAIL & SMS</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">Twilio SMS & SendGrid Email.</p>
          </div>
        </div>

        {/* Live Storefront Form Demonstration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BackInStockForm
            productId="prod-kanjeevaram-gold"
            variantSku="RSH-SILK-SAREE-XL"
            size="XL"
          />

          {/* Active Waiting Queue Log */}
          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-4 shadow-sm font-mono text-xs">
            <div className="border-b border-[#D4AF37]/20 pb-3 flex justify-between items-center">
              <span className="font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 font-serif">
                <Layers className="h-4 w-4 text-[#D4AF37]" />
                <span>
                  Replenishment Waiting Subscriptions Queue ({report?.subscriptions?.length || 0})
                </span>
              </span>
            </div>

            {loading || !report ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-[#D4AF37]" />
              </div>
            ) : (
              <div className="space-y-3">
                {report.subscriptions.map((sub: SubRecord) => (
                  <div
                    key={sub.subscriptionId}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="px-2 py-0.5 bg-[#D4AF37]/20 text-[#D4AF37] font-bold rounded text-[10px]">
                        SIZE {sub.size} ({sub.status})
                      </span>
                      <span className="text-indigo-600 font-bold">{sub.customerEmail}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>
                        SKU: <strong className="text-slate-900">{sub.variantSku}</strong>
                      </span>
                      <span>
                        Channel: <strong className="text-slate-900">{sub.channelPreference}</strong>
                      </span>
                    </div>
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
