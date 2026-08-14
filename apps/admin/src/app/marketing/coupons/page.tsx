"use client";

import React, { useState, useEffect } from "react";
import {
  Tag,
  Plus,
  Trash2,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Percent,
  DollarSign,
  Truck,
  Sparkles,
  Search,
} from "lucide-react";

interface CouponRule {
  couponId: string;
  code: string;
  ruleName: string;
  discountType: "PERCENTAGE" | "FIXED_AMOUNT" | "FREE_SHIPPING";
  discountValue: number;
  minSpendInr: number;
  maxDiscountCapInr?: number;
  usageLimit: number;
  redemptionsCount: number;
  isActive: boolean;
  expiresAt: string;
}

export default function CouponStudioPage() {
  const [coupons, setCoupons] = useState<CouponRule[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [code, setCode] = useState("FESTIVE2026");
  const [ruleName, setRuleName] = useState("Festive Luxury Discount");
  const [discountType, setDiscountType] = useState<"PERCENTAGE" | "FIXED_AMOUNT" | "FREE_SHIPPING">(
    "PERCENTAGE"
  );
  const [discountValue, setDiscountValue] = useState<number>(20);
  const [minSpendInr, setMinSpendInr] = useState<number>(5000);
  const [maxDiscountCapInr, setMaxDiscountCapInr] = useState<number>(2000);
  const [usageLimit, setUsageLimit] = useState<number>(500);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/marketing/coupons");
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const text = await res.text();

      // Safeguard against HTML error pages
      if (text.startsWith("<!DOCTYPE") || text.startsWith("<html")) {
        throw new Error("Server returned HTML page instead of JSON API response.");
      }

      const json = JSON.parse(text);
      if (json.success && Array.isArray(json.data)) {
        setCoupons(json.data);
      }
    } catch (err) {
      console.error("Fetch coupons error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !ruleName) return;

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:4001/api/marketing/coupons/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          ruleName,
          discountType,
          discountValue,
          minSpendInr,
          maxDiscountCapInr,
          usageLimit,
        }),
      });

      const json = await res.json();
      if (json.success) {
        alert(json.message || "Coupon rule successfully created!");
        setCode("");
        setRuleName("");
        fetchCoupons();
      } else {
        alert(json.error || "Failed to create coupon rule.");
      }
    } catch (err: any) {
      alert("Error submitting coupon: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredCoupons = coupons.filter(
    (c) =>
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.ruleName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100 font-sans p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-lg">
            <Tag className="h-6 w-6 font-bold" />
          </div>
          <div>
            <span className="text-amber-400 font-mono font-bold uppercase tracking-widest block text-[10px]">
              PROMOTIONAL ENGINE
            </span>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white font-serif">
              Coupon & Promo Rule Studio
            </h1>
          </div>
        </div>

        <button
          onClick={fetchCoupons}
          disabled={loading}
          className="p-2.5 bg-[#1e293b] border border-slate-700 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh Coupons</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Coupon Form */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl font-mono text-xs">
          <div className="border-b border-slate-700/60 pb-3 flex items-center space-x-2">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <span className="font-bold text-white uppercase tracking-wider font-sans text-sm">
              Create Promo Coupon
            </span>
          </div>

          <form onSubmit={handleCreateCoupon} className="space-y-4">
            <div className="space-y-1">
              <label className="text-slate-400 block font-bold">PROMO CODE *</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. FESTIVE2026"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-amber-300 font-bold uppercase tracking-wider focus:outline-none focus:border-[#D4AF37]"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 block font-bold font-sans">RULE NAME *</label>
              <input
                type="text"
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                placeholder="e.g. Festive Luxury Discount"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] font-sans"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 block font-bold font-sans">DISCOUNT TYPE</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as any)}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] font-sans"
              >
                <option value="PERCENTAGE">PERCENTAGE (%)</option>
                <option value="FIXED_AMOUNT">FIXED AMOUNT (₹)</option>
                <option value="FREE_SHIPPING">FREE SHIPPING</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-slate-400 block font-bold">
                  VALUE ({discountType === "PERCENTAGE" ? "%" : "₹"})
                </label>
                <input
                  type="number"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 block font-bold">MIN SPEND (₹)</label>
                <input
                  type="number"
                  value={minSpendInr}
                  onChange={(e) => setMinSpendInr(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-slate-400 block font-bold">MAX CAP (₹)</label>
                <input
                  type="number"
                  value={maxDiscountCapInr}
                  onChange={(e) => setMaxDiscountCapInr(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 block font-bold">USAGE LIMIT</label>
                <input
                  type="number"
                  value={usageLimit}
                  onChange={(e) => setUsageLimit(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center space-x-2 shadow-lg font-sans"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Create Promo Rule</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Active Coupons List Table */}
        <div className="lg:col-span-2 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-3 gap-3 font-mono">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
              Active Promotional Coupons ({filteredCoupons.length})
            </span>

            <div className="relative w-64">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search code or rule name..."
                className="w-full bg-[#0f172a] border border-slate-700 pl-9 pr-3 py-1.5 text-xs text-white rounded-lg focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : filteredCoupons.length === 0 ? (
            <div className="py-16 text-center text-xs font-mono text-slate-400">
              No promotional coupons currently registered in database.
            </div>
          ) : (
            <div className="border border-slate-700/80 rounded-2xl overflow-x-auto font-mono text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700/80 bg-[#0f172a] text-slate-400 uppercase tracking-wider text-[11px]">
                    <th className="p-3.5">Promo Code & Rule</th>
                    <th className="p-3.5">Discount Details</th>
                    <th className="p-3.5">Min Spend / Cap</th>
                    <th className="p-3.5">Redemptions</th>
                    <th className="p-3.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/80 bg-[#0f172a]">
                  {filteredCoupons.map((c) => (
                    <tr key={c.couponId} className="hover:bg-slate-800/40">
                      <td className="p-3.5 space-y-0.5">
                        <span className="font-bold text-amber-300 text-sm">{c.code}</span>
                        <div className="text-[10px] text-slate-400 font-sans">{c.ruleName}</div>
                      </td>

                      <td className="p-3.5 font-bold text-emerald-400">
                        {c.discountType === "PERCENTAGE"
                          ? `${c.discountValue}% OFF`
                          : c.discountType === "FIXED_AMOUNT"
                            ? `₹${c.discountValue} OFF`
                            : "FREE SHIPPING"}
                      </td>

                      <td className="p-3.5 space-y-0.5 text-slate-300">
                        <div>Min: ₹{c.minSpendInr.toLocaleString("en-IN")}</div>
                        {c.maxDiscountCapInr && (
                          <div className="text-[10px] text-slate-500">
                            Cap: ₹{c.maxDiscountCapInr.toLocaleString("en-IN")}
                          </div>
                        )}
                      </td>

                      <td className="p-3.5 text-indigo-400 font-bold">
                        {c.redemptionsCount} / {c.usageLimit} Used
                      </td>

                      <td className="p-3.5 text-center">
                        <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded-full text-[9px]">
                          ACTIVE
                        </span>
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
