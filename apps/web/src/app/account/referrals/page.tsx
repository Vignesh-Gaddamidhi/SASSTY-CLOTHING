"use client";

import React, { useState, useEffect } from "react";
import {
  Gift,
  Copy,
  Check,
  Share2,
  Wallet,
  Users,
  Sparkles,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";

interface ReferralData {
  referralCode: string;
  referralLink: string;
  program: {
    name: string;
    advocateRewardPoints: number;
    advocateCashback: number;
  };
}

export default function CustomerReferralStudio() {
  const [data, setData] = useState<ReferralData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    async function fetchReferralInfo() {
      try {
        const res = await fetch(
          "http://localhost:4001/api/marketing/referral/code?userId=22222222-2222-2222-2222-222222222222"
        );
        const json = await res.json();
        if (json.success) {
          setData(json.data);
        }
      } catch (err) {
        console.error("Referral fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReferralInfo();
  }, []);

  const handleCopy = () => {
    if (!data) return;
    navigator.clipboard.writeText(data.referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 font-sans p-6 lg:p-12 space-y-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-800 pb-5">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Gift className="h-4 w-4" />
            <span>Referral & Rewards Studio</span>
          </div>
          <h1 className="text-3xl font-extrabold uppercase tracking-tight text-white">
            Give ₹250, Get ₹250
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Share your personal referral link with friends. When they place their first order, you
            instantly earn ₹250 wallet credit!
          </p>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Generating Referral Identity...
            </span>
          </div>
        ) : data ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Column: Link Share Card (7 Cols) */}
            <div className="md:col-span-7 bg-[#121826] border border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Your Unique Invite Link
              </h2>

              <div className="space-y-3">
                <div className="flex items-center gap-2 bg-[#090d16] border border-slate-700/80 p-2.5 rounded-2xl">
                  <input
                    type="text"
                    readOnly
                    value={data.referralLink}
                    className="bg-transparent flex-1 text-xs font-mono text-indigo-300 focus:outline-none px-2"
                  />
                  <button
                    onClick={handleCopy}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* Referral Steps */}
              <div className="border-t border-slate-800 pt-6 space-y-4 text-xs">
                <div className="flex gap-4 items-start">
                  <div className="h-7 w-7 rounded-full bg-indigo-600/20 text-indigo-400 font-bold flex items-center justify-center text-xs flex-shrink-0 border border-indigo-500/30">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Send Your Link</h4>
                    <p className="text-slate-400 text-[11px]">
                      Share via WhatsApp, Instagram, or Email.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-7 w-7 rounded-full bg-indigo-600/20 text-indigo-400 font-bold flex items-center justify-center text-xs flex-shrink-0 border border-indigo-500/30">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Friend Shops & Saves</h4>
                    <p className="text-slate-400 text-[11px]">
                      They get special welcome discounts on their checkout.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-7 w-7 rounded-full bg-indigo-600/20 text-indigo-400 font-bold flex items-center justify-center text-xs flex-shrink-0 border border-indigo-500/30">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Get Automated Wallet Credit</h4>
                    <p className="text-slate-400 text-[11px]">
                      ₹{data.program.advocateCashback} is deposited into your SASSTY Wallet
                      instantly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Earnings & Stats (5 Cols) */}
            <div className="md:col-span-5 space-y-4">
              <div className="bg-[#121826] border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                  <span>Referral Wallet Balance</span>
                  <Wallet className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-extrabold font-mono text-emerald-400">₹2,500.00</div>
                <p className="text-[11px] text-slate-400">
                  Available for instant redemption during checkout on your next order.
                </p>
              </div>

              <div className="bg-[#121826] border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                  <span>Successful Conversions</span>
                  <Users className="h-4 w-4 text-indigo-400" />
                </div>
                <div className="text-3xl font-extrabold font-mono text-white">10 Friends</div>
                <p className="text-[11px] text-slate-400">
                  1,000 Reward Points earned from referral activity.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
