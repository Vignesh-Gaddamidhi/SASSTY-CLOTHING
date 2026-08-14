"use client";

import React, { useState } from "react";
import {
  Crown,
  Award,
  Sparkles,
  ArrowLeft,
  DollarSign,
  Truck,
  Zap,
  Percent,
  CheckCircle2,
  Users,
  ShieldCheck,
  ChevronRight,
  RefreshCw,
  Plus,
} from "lucide-react";
import Link from "next/link";

interface TierDefinition {
  code: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM" | "VIP";
  name: string;
  spendThreshold: number;
  discountPercent: number;
  earnMultiplier: string;
  earlyAccessHours: number;
  freeShipping: boolean;
  memberCount: number;
  color: string;
  perks: string;
}

const SAMPLE_TIERS: TierDefinition[] = [
  {
    code: "BRONZE",
    name: "Bronze Insider",
    spendThreshold: 0,
    discountPercent: 0,
    earnMultiplier: "1.0x",
    earlyAccessHours: 0,
    freeShipping: false,
    memberCount: 1,
    color: "bg-orange-800/20 text-orange-400 border-orange-800/40",
    perks: "Standard store access, 1x loyalty earn rate.",
  },
  {
    code: "SILVER",
    name: "Silver Atelier",
    spendThreshold: 15000,
    discountPercent: 5,
    earnMultiplier: "1.25x",
    earlyAccessHours: 12,
    freeShipping: false,
    memberCount: 1,
    color: "bg-slate-400/20 text-slate-300 border-slate-400/40",
    perks: "5% checkout discount, 1.25x earn rate, 12h early access.",
  },
  {
    code: "GOLD",
    name: "Gold Privé",
    spendThreshold: 35000,
    discountPercent: 8,
    earnMultiplier: "1.5x",
    earlyAccessHours: 24,
    freeShipping: true,
    memberCount: 1,
    color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
    perks: "8% checkout discount, Free Express Shipping, 1.5x earn, 24h early access.",
  },
  {
    code: "PLATINUM",
    name: "Platinum Maison",
    spendThreshold: 75000,
    discountPercent: 12,
    earnMultiplier: "1.75x",
    earlyAccessHours: 48,
    freeShipping: true,
    memberCount: 1,
    color: "bg-purple-500/20 text-purple-400 border-purple-500/40",
    perks: "12% checkout discount, Free Express Shipping, 1.75x earn, 48h early access.",
  },
  {
    code: "VIP",
    name: "VIP Sovereign",
    spendThreshold: 150000,
    discountPercent: 15,
    earnMultiplier: "2.0x",
    earlyAccessHours: 72,
    freeShipping: true,
    memberCount: 1,
    color: "bg-amber-500/20 text-amber-400 border-amber-500/40",
    perks: "15% checkout discount, Personal Stylist Concierge, 2x earn, 72h early access.",
  },
];

export default function AdminVipTiersPage() {
  const [tiers, setTiers] = useState<TierDefinition[]>(SAMPLE_TIERS);
  const [selectedTier, setSelectedTier] = useState<TierDefinition>(SAMPLE_TIERS[4]); // Default VIP
  const [notification, setNotification] = useState("");

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleUpdateDiscount = (newDiscount: number) => {
    setTiers((prev) =>
      prev.map((t) => (t.code === selectedTier.code ? { ...t, discountPercent: newDiscount } : t))
    );
    setSelectedTier((prev) => ({ ...prev, discountPercent: newDiscount }));
    triggerNotification(`Updated checkout discount for ${selectedTier.name} to ${newDiscount}%`);
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto text-slate-100 font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-4">
        <div className="space-y-1">
          <Link
            href="/customers"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Customer Directory</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
            AUTOMATED LOYALTY PROGRESSION & VIP PERKS
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            VIP & TIER MANAGEMENT STUDIO
          </h1>
        </div>

        <button
          onClick={() =>
            triggerNotification("Automated annual spend evaluation triggered for all profiles.")
          }
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Run Bulk Tier Recalculation</span>
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Main Grid: Tier Program Cards (5 Cols) & Benefits Matrix (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Tiers Feed (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block pb-1">
            Program Tier Hierarchy ({tiers.length} Levels)
          </span>

          <div className="space-y-3">
            {tiers.map((t) => {
              const isSelected = selectedTier.code === t.code;

              return (
                <div
                  key={t.code}
                  onClick={() => setSelectedTier(t)}
                  className={`p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl shadow-md hover:border-indigo-500 transition-all cursor-pointer space-y-3 ${
                    isSelected ? "ring-2 ring-indigo-500/80" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${t.color}`}
                    >
                      {t.code}
                    </span>
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-indigo-400" /> {t.memberCount} Members
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <h3 className="font-serif text-sm font-bold uppercase text-white">{t.name}</h3>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      ₹{t.spendThreshold.toLocaleString("en-IN")}+ / yr
                    </span>
                  </div>

                  <p className="text-xs text-slate-400">{t.perks}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Tier Benefits Inspector (7 Cols) */}
        <div className="lg:col-span-7 border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl shadow-md space-y-6">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-4">
            <div>
              <span
                className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${selectedTier.color} inline-block mb-1`}
              >
                {selectedTier.code} LEVEL
              </span>
              <h2 className="font-serif text-xl font-bold uppercase text-white">
                {selectedTier.name} Perks Configuration
              </h2>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-emerald-400 font-mono">
                {selectedTier.discountPercent}%
              </span>
              <span className="text-[10px] text-slate-400 block uppercase">
                Unlocked Checkout Discount
              </span>
            </div>
          </div>

          {/* Benefits Feature Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold block flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-emerald-400" /> Annual Spend Threshold
              </span>
              <p className="font-mono font-bold text-white text-sm">
                ₹{selectedTier.spendThreshold.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold block flex items-center gap-1">
                <Award className="h-3.5 w-3.5 text-amber-400" /> Reward Earn Multiplier
              </span>
              <p className="font-mono font-bold text-amber-400 text-sm">
                {selectedTier.earnMultiplier} Base Points
              </p>
            </div>

            <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold block flex items-center gap-1">
                <Truck className="h-3.5 w-3.5 text-indigo-400" /> Express Shipping Privilege
              </span>
              <p className="font-bold text-white text-sm">
                {selectedTier.freeShipping
                  ? "Complimentary Free Shipping"
                  : "Standard Shipping Rates"}
              </p>
            </div>

            <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold block flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-purple-400" /> Early Drop Access
              </span>
              <p className="font-mono font-bold text-purple-400 text-sm">
                {selectedTier.earlyAccessHours > 0
                  ? `${selectedTier.earlyAccessHours} Hours Early Access`
                  : "Public Access Only"}
              </p>
            </div>
          </div>

          {/* Benefit Adjuster Controls */}
          <div className="space-y-3 pt-4 border-t border-slate-700/60 text-xs">
            <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-slate-300">
              Adjust Exclusive Checkout Discount
            </h3>

            <div className="flex items-center gap-3">
              {[0, 5, 8, 12, 15, 20].map((pct) => (
                <button
                  key={pct}
                  onClick={() => handleUpdateDiscount(pct)}
                  className={`py-2 px-3 border rounded-xl font-mono font-bold transition-colors ${
                    selectedTier.discountPercent === pct
                      ? "bg-indigo-600 text-white border-indigo-500"
                      : "bg-[#0f172a] text-slate-300 border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  {pct}% Off
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
