"use client";

import React, { useState } from "react";
import {
  Target,
  Send,
  Users,
  Tag,
  Sparkles,
  Loader2,
  CheckCircle2,
  Filter,
  Crown,
  Clock,
  DollarSign,
} from "lucide-react";

interface CustomerAudienceMember {
  userId: string;
  email: string;
  fullName: string;
  tier: string;
  totalSpent: number;
  lastOrderAt?: string;
}

export default function AudienceSegmentTargetingStudio() {
  const [tier, setTier] = useState<string>("PLATINUM");
  const [minSpent, setMinSpent] = useState<number>(1000);
  const [dormantDays, setDormantDays] = useState<number>(30);
  const [campaignTitle, setCampaignTitle] = useState<string>("Dormant High Value Win-back 20% OFF");
  const [couponCode, setCouponCode] = useState<string>("FESTIVE20");

  const [audience, setAudience] = useState<CustomerAudienceMember[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [dispatching, setDispatching] = useState<boolean>(false);
  const [resultMessage, setResultMessage] = useState<string>("");

  const handleEvaluateAudience = async () => {
    setLoading(true);
    setResultMessage("");

    try {
      const res = await fetch("http://localhost:4001/api/marketing/audience/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          filter: {
            tier: tier || undefined,
            minSpent: minSpent || undefined,
            dormantDays: dormantDays || undefined,
          },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setAudience(json.data);
      } else {
        alert(`Evaluation error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDispatchCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setDispatching(true);
    setResultMessage("");

    try {
      const res = await fetch("http://localhost:4001/api/marketing/audience/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          campaignTitle,
          couponCode,
          filter: {
            tier: tier || undefined,
            minSpent: minSpent || undefined,
            dormantDays: dormantDays || undefined,
          },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResultMessage(json.data.message);
      } else {
        alert(`Dispatch error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setDispatching(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-700/60 pb-5">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Target className="h-4 w-4" />
            <span>Audience Segmentation Engine</span>
          </div>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
            Customer Audience Segment Targeting
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Evaluate dynamic CRM customer filters and send exclusive promotional promo codes
            directly to matching customer segments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Filter Builder (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Filter className="h-4 w-4 text-indigo-400" />
              <span>Configure Target Segment</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 flex items-center gap-1.5">
                  <Crown className="h-3.5 w-3.5 text-amber-400" />
                  <span>Target Customer Tier</span>
                </label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none"
                >
                  <option value="">ALL TIERS</option>
                  <option value="PLATINUM">PLATINUM VIP</option>
                  <option value="GOLD">GOLD MEMBER</option>
                  <option value="SILVER">SILVER MEMBER</option>
                  <option value="BRONZE">BRONZE</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 flex items-center gap-1.5">
                  <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Minimum Lifetime Spent (₹)</span>
                </label>
                <input
                  type="number"
                  value={minSpent}
                  onChange={(e) => setMinSpent(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Dormant Inactivity (Days)</span>
                </label>
                <input
                  type="number"
                  value={dormantDays}
                  onChange={(e) => setDormantDays(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-mono"
                />
              </div>

              <button
                type="button"
                onClick={handleEvaluateAudience}
                disabled={loading}
                className="w-full bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/30 font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
                ) : (
                  <>
                    <Users className="h-4 w-4" />
                    <span>Evaluate Matching Audience</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Campaign Dispatch & Audience Preview (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleDispatchCampaign}
              className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl"
            >
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Send className="h-4 w-4 text-emerald-400" />
                <span>Campaign & Promo Dispatch</span>
              </h2>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400">Campaign Title</label>
                  <input
                    type="text"
                    required
                    value={campaignTitle}
                    onChange={(e) => setCampaignTitle(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-indigo-400">Coupon Promo Code</label>
                  <input
                    type="text"
                    required
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-indigo-300 font-mono font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={dispatching}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                {dispatching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Broadcast Campaign to Audience</span>
                  </>
                )}
              </button>

              {resultMessage && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-bold flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                  <span>{resultMessage}</span>
                </div>
              )}
            </form>

            {/* Audience Preview List */}
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">
                  Target Audience Preview ({audience.length} Customers)
                </h3>
              </div>

              {audience.length === 0 ? (
                <p className="text-xs text-slate-500 font-mono py-4 text-center">
                  Click 'Evaluate Matching Audience' to view targeted customer profiles.
                </p>
              ) : (
                <div className="divide-y divide-slate-700/40 text-xs font-mono">
                  {audience.map((m) => (
                    <div key={m.userId} className="py-2.5 flex justify-between items-center">
                      <div>
                        <div className="font-sans font-bold text-white">{m.fullName}</div>
                        <div className="text-[11px] text-slate-400">{m.email}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-amber-400 font-bold px-2 py-0.5 rounded bg-amber-500/10 text-[10px] uppercase">
                          {m.tier}
                        </span>
                        <div className="text-emerald-400 text-[11px] mt-0.5">
                          ₹{m.totalSpent.toLocaleString()} Spent
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
