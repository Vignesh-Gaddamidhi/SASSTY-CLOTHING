"use client";

import React, { useState, useEffect } from "react";
import {
  GripVertical,
  MoveUp,
  MoveDown,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  Loader2,
  Layout,
  Boxes,
  Sparkles,
  ShoppingBag,
  Megaphone,
  CheckCircle2,
} from "lucide-react";

interface LayoutBlock {
  id: string;
  type:
    | "HERO_BANNER"
    | "THREE_D_SHOWCASE"
    | "CATEGORY_GRID"
    | "AI_RECOMMENDED_FEED"
    | "PROMO_ANNOUNCEMENT";
  title: string;
  subtitle: string;
  sortOrder: number;
  isEnabled: boolean;
  config: {
    backgroundColor?: string;
    itemsCount?: number;
    ctaLabel?: string;
    ctaLink?: string;
  };
}

export default function DragDropLayoutBuilderPage() {
  const [report, setReport] = useState<any>(null);
  const [sections, setSections] = useState<LayoutBlock[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  const fetchLayoutConfig = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/cms/layout-config");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
        setSections(json.data.sections);
      }
    } catch (err) {
      console.error("Fetch layout config error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLayoutConfig();
  }, []);

  const moveBlock = (index: number, direction: "UP" | "DOWN") => {
    const updated = [...sections];
    const targetIndex = direction === "UP" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= updated.length) return;

    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;

    setSections(updated);
  };

  const toggleBlockVisibility = (id: string) => {
    const updated = sections.map((sec) =>
      sec.id === id ? { ...sec, isEnabled: !sec.isEnabled } : sec
    );
    setSections(updated);
  };

  const handleSaveLayout = async () => {
    setSaving(true);
    try {
      const res = await fetch("http://localhost:4001/api/cms/layout-config/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections }),
      });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        fetchLayoutConfig();
      }
    } catch (err) {
      console.error("Save layout error:", err);
    } finally {
      setSaving(false);
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "HERO_BANNER":
        return <ShoppingBag className="h-5 w-5 text-indigo-400" />;
      case "THREE_D_SHOWCASE":
        return <Boxes className="h-5 w-5 text-amber-400" />;
      case "AI_RECOMMENDED_FEED":
        return <Sparkles className="h-5 w-5 text-emerald-400" />;
      case "CATEGORY_GRID":
        return <Layout className="h-5 w-5 text-indigo-400" />;
      case "PROMO_ANNOUNCEMENT":
        return <Megaphone className="h-5 w-5 text-amber-400" />;
      default:
        return <Layout className="h-5 w-5 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-indigo-600 via-purple-600 to-indigo-500 rounded-2xl text-white shadow-lg">
              <Layout className="h-6 w-6" />
            </div>
            <div>
              <span className="text-amber-400 font-mono font-bold uppercase tracking-widest block text-[10px]">
                VISUAL CMS EDITOR
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
                Drag-and-Drop Storefront Layout Editor
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSaveLayout}
              disabled={saving}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>Publish Layout to Storefront</span>
            </button>

            <button
              onClick={fetchLayoutConfig}
              disabled={loading}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh Layout</span>
            </button>
          </div>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-slate-400 block uppercase">Total Layout Sections</span>
            <div className="text-2xl font-bold text-indigo-400 flex items-center gap-2">
              <Layout className="h-6 w-6 text-indigo-400" />
              <span>{sections.length} Blocks</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">Homepage modular architecture.</p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-slate-400 block uppercase">Active & Rendered</span>
            <div className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>{sections.filter((s) => s.isEnabled).length} Visible</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">Active on live storefront.</p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-slate-400 block uppercase">3D & AI Blocks</span>
            <div className="text-2xl font-bold text-amber-400 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <span>Interactive</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              3D Canvas & Vector Recommendations.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-slate-400 block uppercase">CDN Cache Sync</span>
            <div className="text-2xl font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>Purged & Instant</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">Edge sync on publish.</p>
          </div>
        </div>

        {/* Layout Reorder & Live Preview Cards Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Reordering Controls List */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
            <div className="border-b border-slate-700/60 pb-3 flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300 font-mono">
                Reorder & Toggle Homepage Modules
              </span>
              <span className="text-amber-400 font-mono text-[10px] font-bold">
                DRAG OR USE ARROWS
              </span>
            </div>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="space-y-3 font-mono text-xs">
                {sections.map((block, index) => (
                  <div
                    key={block.id}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      block.isEnabled
                        ? "bg-[#0f172a] border-slate-700"
                        : "bg-[#0b1120] border-slate-800 opacity-50"
                    }`}
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <GripVertical className="h-5 w-5 text-slate-500 cursor-grab flex-shrink-0" />
                      <div className="p-2 bg-slate-800 rounded-xl flex-shrink-0">
                        {getIconForType(block.type)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-white text-sm truncate font-sans">
                          {block.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate font-sans">
                          {block.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <button
                        onClick={() => moveBlock(index, "UP")}
                        disabled={index === 0}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg disabled:opacity-30"
                        title="Move Up"
                      >
                        <MoveUp className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => moveBlock(index, "DOWN")}
                        disabled={index === sections.length - 1}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg disabled:opacity-30"
                        title="Move Down"
                      >
                        <MoveDown className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => toggleBlockVisibility(block.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          block.isEnabled
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : "bg-slate-800 border-slate-700 text-slate-500"
                        }`}
                        title={block.isEnabled ? "Disable Section" : "Enable Section"}
                      >
                        {block.isEnabled ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Real-time Storefront Card Preview Column */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
            <div className="border-b border-slate-700/60 pb-3 flex justify-between items-center font-mono">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Real-Time Storefront Card Previews
              </span>
              <span className="text-emerald-400 text-[10px] font-bold">LIVE RENDERING</span>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {sections
                .filter((s) => s.isEnabled)
                .map((block, idx) => (
                  <div
                    key={block.id}
                    className="p-5 rounded-2xl border border-slate-700/80 bg-[#090d16] space-y-3 relative shadow-md"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-b border-slate-800 pb-2">
                      <span className="font-bold text-amber-400">
                        Position #{idx + 1} — {block.type}
                      </span>
                      <span>Rendered on Storefront</span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white">{block.title}</h3>
                      <p className="text-xs text-slate-300">{block.subtitle}</p>
                    </div>

                    {block.config.ctaLabel && (
                      <div className="pt-1">
                        <span className="px-3 py-1 bg-[#D4AF37] text-slate-950 font-bold text-[10px] rounded-lg inline-block">
                          {block.config.ctaLabel} →
                        </span>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
