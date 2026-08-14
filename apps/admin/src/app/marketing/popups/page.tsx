"use client";

import React, { useState, useEffect } from "react";
import {
  Megaphone,
  Plus,
  Eye,
  Power,
  Trash2,
  RefreshCw,
  Loader2,
  Sparkles,
  MousePointer,
  BellRing,
  Tag,
  Layout,
} from "lucide-react";

interface PopupCampaign {
  id: string;
  title: string;
  type: "ANNOUNCEMENT_BAR" | "EXIT_INTENT_MODAL" | "NEWSLETTER_MODAL" | "SLIDE_IN_BANNER";
  headline?: string;
  bodyText?: string;
  ctaText?: string;
  ctaUrl?: string;
  couponCode?: string;
  backgroundColor: string;
  textColor: string;
  delaySeconds: number;
  triggerOnExit: boolean;
  isActive: boolean;
}

export default function AdminPopupStudio() {
  const [popups, setPopups] = useState<PopupCampaign[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Modal State
  const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Form State
  const [title, setTitle] = useState<string>("");
  const [type, setType] = useState<
    "ANNOUNCEMENT_BAR" | "EXIT_INTENT_MODAL" | "NEWSLETTER_MODAL" | "SLIDE_IN_BANNER"
  >("ANNOUNCEMENT_BAR");
  const [headline, setHeadline] = useState<string>("");
  const [bodyText, setBodyText] = useState<string>("");
  const [ctaText, setCtaText] = useState<string>("Shop Collection");
  const [ctaUrl, setCtaUrl] = useState<string>("/collections");
  const [couponCode, setCouponCode] = useState<string>("FESTIVE20");
  const [backgroundColor, setBackgroundColor] = useState<string>("#4f46e5");
  const [textColor, setTextColor] = useState<string>("#ffffff");
  const [delaySeconds, setDelaySeconds] = useState<number>(3);
  const [triggerOnExit, setTriggerOnExit] = useState<boolean>(false);

  const fetchPopups = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4001/api/marketing/popups");
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to load popup campaigns.");
      }

      setPopups(json.data);
    } catch (err: any) {
      setError(err.message || "Error fetching campaigns.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPopups();
  }, []);

  const handleCreatePopup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:4001/api/marketing/popups/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          type,
          headline: headline || undefined,
          bodyText: bodyText || undefined,
          ctaText: ctaText || undefined,
          ctaUrl: ctaUrl || undefined,
          couponCode: couponCode || undefined,
          backgroundColor,
          textColor,
          delaySeconds,
          triggerOnExit,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to create popup campaign.");
      }

      setIsCreateOpen(false);
      resetForm();
      await fetchPopups();
    } catch (err: any) {
      alert(`Creation error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (popupId: string) => {
    try {
      const res = await fetch(`http://localhost:4001/api/marketing/popups/${popupId}/toggle`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenantId: "11111111-1111-1111-1111-111111111111" }),
      });

      if (res.ok) {
        await fetchPopups();
      }
    } catch (err: any) {
      alert(`Toggle failed: ${err.message}`);
    }
  };

  const handleDeletePopup = async (popupId: string) => {
    if (!confirm("Delete this popup campaign?")) return;

    try {
      const res = await fetch(`http://localhost:4001/api/marketing/popups/${popupId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        await fetchPopups();
      }
    } catch (err: any) {
      alert(`Deletion failed: ${err.message}`);
    }
  };

  const resetForm = () => {
    setTitle("");
    setType("ANNOUNCEMENT_BAR");
    setHeadline("");
    setBodyText("");
    setCtaText("Shop Collection");
    setCtaUrl("/collections");
    setCouponCode("FESTIVE20");
    setBackgroundColor("#4f46e5");
    setTextColor("#ffffff");
    setDelaySeconds(3);
    setTriggerOnExit(false);
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Megaphone className="h-4 w-4" />
              <span>Outreach & On-Site Campaigns</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Announcement & Pop-Up Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchPopups}
              className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            </button>

            <button
              onClick={() => setIsCreateOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>New Pop-Up / Bar</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl">
            {error}
          </div>
        )}

        {/* Pop-up Table Workspace */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Loading Active Pop-Up Campaigns...
            </span>
          </div>
        ) : (
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Active & Scheduled On-Site Overlays ({popups.length})
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-700/60 text-slate-400 uppercase font-bold text-[11px]">
                    <th className="py-3 px-3">Campaign Title</th>
                    <th className="py-3 px-3">Type</th>
                    <th className="py-3 px-3">Trigger / Delay</th>
                    <th className="py-3 px-3">Promo Coupon</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40 font-mono">
                  {popups.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-3">
                        <div className="font-bold text-white text-sm font-sans">{p.title}</div>
                        <div className="text-[11px] text-slate-400">{p.headline || p.ctaText}</div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase">
                          <Layout className="h-3 w-3" />
                          <span>{p.type.replace(/_/g, " ")}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">
                        {p.triggerOnExit ? (
                          <span className="text-amber-400 font-bold">Exit-Intent</span>
                        ) : (
                          <span>{p.delaySeconds}s Delay</span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-indigo-400 font-bold">
                        {p.couponCode || "None"}
                      </td>
                      <td className="py-3.5 px-3">
                        {p.isActive ? (
                          <span className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                            Active
                          </span>
                        ) : (
                          <span className="text-slate-500 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                            Paused
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-right space-x-2">
                        <button
                          onClick={() => handleToggleStatus(p.id)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all"
                          title="Toggle Status"
                        >
                          <Power className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeletePopup(p.id)}
                          className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-all"
                          title="Delete Campaign"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create Popup Modal */}
        {isCreateOpen && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#1e293b] border border-slate-700/80 w-full max-w-xl rounded-3xl shadow-2xl p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                  <span>Configure Pop-Up Campaign</span>
                </h3>
                <button
                  onClick={() => setIsCreateOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreatePopup} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Campaign Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Festival Season Exit-Intent Modal"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold uppercase text-slate-400 block">
                      Campaign Type
                    </label>
                    <select
                      value={type}
                      onChange={(e: any) => setType(e.target.value)}
                      className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none"
                    >
                      <option value="ANNOUNCEMENT_BAR">ANNOUNCEMENT BAR</option>
                      <option value="EXIT_INTENT_MODAL">EXIT-INTENT MODAL</option>
                      <option value="NEWSLETTER_MODAL">NEWSLETTER SIGN-UP</option>
                      <option value="SLIDE_IN_BANNER">SLIDE-IN CORNER BANNER</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase text-indigo-400 block">
                      Promo Coupon
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. FESTIVE20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-indigo-300 font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Headline</label>
                  <input
                    type="text"
                    placeholder="e.g. Wait! Don't leave without 20% Off"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold uppercase text-slate-400 block">CTA Text</label>
                    <input
                      type="text"
                      value={ctaText}
                      onChange={(e) => setCtaText(e.target.value)}
                      className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase text-slate-400 block">CTA URL</label>
                    <input
                      type="text"
                      value={ctaUrl}
                      onChange={(e) => setCtaUrl(e.target.value)}
                      className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold uppercase text-slate-400 block">
                      Delay (Seconds)
                    </label>
                    <input
                      type="number"
                      value={delaySeconds}
                      onChange={(e) => setDelaySeconds(parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-mono"
                    />
                  </div>

                  <div className="flex items-center space-x-2 pt-6">
                    <input
                      type="checkbox"
                      id="triggerOnExit"
                      checked={triggerOnExit}
                      onChange={(e) => setTriggerOnExit(e.target.checked)}
                      className="h-4 w-4 rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0"
                    />
                    <label htmlFor="triggerOnExit" className="text-xs font-bold text-slate-300">
                      Trigger On Exit-Intent
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Publish Overlay Campaign</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
