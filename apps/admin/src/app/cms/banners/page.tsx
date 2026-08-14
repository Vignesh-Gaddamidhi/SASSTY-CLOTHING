"use client";

import React, { useState, useEffect } from "react";
import {
  Image as ImageIcon,
  Plus,
  Calendar,
  MousePointer,
  Save,
  Loader2,
  RefreshCw,
  CheckCircle2,
  Tag,
  Clock,
  Sparkles,
  ExternalLink,
} from "lucide-react";

interface BannerItem {
  id: string;
  title: string;
  imageUrl: string;
  targetUrl: string;
  position: string;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
  clickCount: number;
}

export default function CMSBannerManagerStudio() {
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>("");

  // New Banner Form State
  const [title, setTitle] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>(
    "https://images.unsplash.com/photo-1509631179647-0177331693ae"
  );
  const [targetUrl, setTargetUrl] = useState<string>("/collections/new-arrivals");
  const [position, setPosition] = useState<string>("HERO_TOP");
  const [startsAt, setStartsAt] = useState<string>("2026-08-01");
  const [endsAt, setEndsAt] = useState<string>("2026-09-01");

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/cms/banners");
      const json = await res.json();
      if (json.success) {
        setBanners(json.data || []);
      }
    } catch (err) {
      console.error("Fetch banners error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleCreateBanner = async () => {
    if (!title || !imageUrl) {
      alert("Please provide a title and image URL.");
      return;
    }

    setSaving(true);
    setStatusMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/cms/banners/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          imageUrl,
          targetUrl,
          position,
          startsAt,
          endsAt,
          isActive: true,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatusMsg("Promotional banner scheduled successfully!");
        setTitle("");
        await fetchBanners();
      }
    } catch (err: any) {
      alert(`Save Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ImageIcon className="h-4 w-4" />
              <span>Media Assets & Campaign Carousel Scheduling</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Banner & Media Assets Manager
            </h1>
          </div>

          <button
            onClick={fetchBanners}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Active Banners</span>
          </button>
        </div>

        {statusMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Create & Schedule Banner Form (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Plus className="h-4 w-4 text-indigo-400" />
              <span>Schedule New Promotional Banner</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Banner Campaign Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Autumn / Winter Capsule Drop"
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Media Asset Image URL
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Target Click URL
                </label>
                <input
                  type="text"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Storefront Position Placement
                </label>
                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                >
                  <option value="HERO_TOP">Hero Top Carousel</option>
                  <option value="CATEGORY_TOP">Category Header Banner</option>
                  <option value="SIDEBAR">Sidebar Spotlight</option>
                  <option value="FOOTER_STRIP">Footer Promo Strip</option>
                  <option value="POPUP_MODAL">Modal Pop-Up</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startsAt}
                    onChange={(e) => setStartsAt(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endsAt}
                    onChange={(e) => setEndsAt(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              <button
                onClick={handleCreateBanner}
                disabled={saving}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Schedule Banner Drop</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Active & Scheduled Banner Assets Feed (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Active Scheduled Storefront Banners ({banners.length})</span>
            </h2>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : banners.length === 0 ? (
              <div className="py-20 text-center text-slate-500 font-mono text-xs">
                No active promotional banners scheduled.
              </div>
            ) : (
              <div className="space-y-4">
                {banners.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex flex-col sm:flex-row gap-4 items-center"
                  >
                    <img
                      src={b.imageUrl}
                      alt={b.title}
                      className="h-24 w-36 object-cover rounded-xl border border-slate-700 flex-shrink-0"
                    />

                    <div className="space-y-1.5 flex-1 text-xs font-sans">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white text-sm">{b.title}</span>
                        <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold font-mono rounded text-[10px]">
                          {b.position}
                        </span>
                      </div>

                      <div className="flex items-center space-x-3 text-[11px] font-mono text-slate-400">
                        <span className="flex items-center gap-1">
                          <MousePointer className="h-3 w-3 text-indigo-400" /> {b.clickCount || 0}{" "}
                          Clicks
                        </span>
                        <span className="flex items-center gap-1">
                          <ExternalLink className="h-3 w-3 text-slate-500" /> {b.targetUrl || "/"}
                        </span>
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
  );
}
