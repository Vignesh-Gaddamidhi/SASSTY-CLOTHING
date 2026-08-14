"use client";

import React, { useState, useEffect } from "react";
import {
  Layout,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Save,
  Eye,
  Smartphone,
  Monitor,
  Loader2,
  CheckCircle2,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Grid,
  ShoppingBag,
  FileText,
  Video,
  HelpCircle,
} from "lucide-react";

interface SectionBlock {
  id: string;
  type: string;
  position: number;
  headline: string;
  subheadline: string;
  content: any;
}

export default function CMSPageBuilderStudio() {
  const [slug, setSlug] = useState<string>("home");
  const [title, setTitle] = useState<string>("Homepage Storefront");
  const [isPublished, setIsPublished] = useState<boolean>(true);
  const [blocks, setBlocks] = useState<SectionBlock[]>([]);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  const [deviceView, setDeviceView] = useState<"DESKTOP" | "MOBILE">("DESKTOP");
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<string>("");

  const fetchLayout = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4001/api/cms/pages/layout?slug=${slug}`);
      const json = await res.json();
      if (json.success && json.data) {
        setTitle(json.data.title);
        setIsPublished(json.data.isPublished);
        setBlocks(json.data.blocks || []);
        if (json.data.blocks?.length > 0) {
          setSelectedBlockId(json.data.blocks[0].id);
        }
      }
    } catch (err) {
      console.error("Fetch page layout error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLayout();
  }, [slug]);

  const handleAddBlock = (type: string) => {
    const newBlock: SectionBlock = {
      id: `block-${Date.now()}`,
      type,
      position: blocks.length,
      headline: `NEW ${type.replace("_", " ")}`,
      subheadline: "Configure headline, imagery, and links in the property inspector.",
      content: {
        imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
        ctaText: "EXPLORE NOW",
        ctaUrl: "/collections",
      },
    };
    const updated = [...blocks, newBlock];
    setBlocks(updated);
    setSelectedBlockId(newBlock.id);
  };

  const handleMoveBlock = (index: number, direction: "UP" | "DOWN") => {
    if (
      (direction === "UP" && index === 0) ||
      (direction === "DOWN" && index === blocks.length - 1)
    )
      return;

    const targetIndex = direction === "UP" ? index - 1 : index + 1;
    const updated = [...blocks];
    const [movedBlock] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, movedBlock);

    // Re-index position indices
    const reindexed = updated.map((b, idx) => ({ ...b, position: idx }));
    setBlocks(reindexed);
  };

  const handleDeleteBlock = (id: string) => {
    const filtered = blocks.filter((b) => b.id !== id);
    setBlocks(filtered);
    if (selectedBlockId === id) {
      setSelectedBlockId(filtered[0]?.id || null);
    }
  };

  const handleSaveLayout = async () => {
    setSaving(true);
    setSaveStatus("");
    try {
      const res = await fetch("http://localhost:4001/api/cms/pages/layout/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          slug,
          type: "HOMEPAGE_DYNAMIC",
          isPublished,
          blocks,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSaveStatus("Page layout and block arrangements saved successfully!");
      }
    } catch (err: any) {
      alert(`Save Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const selectedBlock = blocks.find((b) => b.id === selectedBlockId);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header & Actions Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Layout className="h-4 w-4" />
              <span>Drag-and-Drop Content Management Engine</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Visual Page & Layout Builder Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 bg-[#1e293b] border border-slate-700/60 rounded-xl p-1">
              <button
                onClick={() => setDeviceView("DESKTOP")}
                className={`p-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 ${
                  deviceView === "DESKTOP"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setDeviceView("MOBILE")}
                className={`p-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 ${
                  deviceView === "MOBILE"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            <button
              onClick={handleSaveLayout}
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Publish Layout</span>
                </>
              )}
            </button>
          </div>
        </div>

        {saveStatus && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{saveStatus}</span>
          </div>
        )}

        {/* Builder Workspace Matrix (3 Columns: Blocks Palette / Live Simulator / Inspector) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Blocks Palette (3 Cols) */}
          <div className="lg:col-span-3 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Plus className="h-4 w-4 text-indigo-400" />
              <span>Section Blocks Palette</span>
            </h2>

            <div className="space-y-2 text-xs">
              {[
                { type: "HERO_BANNER", name: "Hero Banner", icon: ImageIcon },
                { type: "PRODUCT_CAROUSEL", name: "Product Carousel", icon: ShoppingBag },
                { type: "PROMO_GRID", name: "Promo Grid", icon: Grid },
                { type: "RICH_TEXT_MARKDOWN", name: "Text & Markdown", icon: FileText },
                { type: "VIDEO_FEATURE", name: "Video Section", icon: Video },
                { type: "ACCORDION_FAQ", name: "Accordion FAQ", icon: HelpCircle },
              ].map((b) => {
                const IconComp = b.icon;
                return (
                  <button
                    key={b.type}
                    onClick={() => handleAddBlock(b.type)}
                    className="w-full text-left bg-[#0f172a] hover:bg-slate-800 border border-slate-700/80 p-3 rounded-xl flex items-center justify-between text-slate-200 transition-all font-sans"
                  >
                    <div className="flex items-center space-x-2.5">
                      <IconComp className="h-4 w-4 text-indigo-400" />
                      <span className="font-semibold">{b.name}</span>
                    </div>
                    <Plus className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Column: Live Responsive Preview Canvas (6 Cols) */}
          <div className="lg:col-span-6 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col items-center">
            <div className="w-full flex justify-between items-center border-b border-slate-700/60 pb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Eye className="h-4 w-4 text-emerald-400" />
                <span>Live Canvas Preview ({deviceView})</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Slug: /{slug}</span>
            </div>

            {/* Simulated Storefront Screen Canvas */}
            <div
              className={`w-full bg-[#0b1120] border-2 border-slate-700/80 rounded-2xl p-4 min-h-[520px] max-h-[680px] overflow-y-auto space-y-4 transition-all ${
                deviceView === "MOBILE" ? "max-w-[360px]" : "w-full"
              }`}
            >
              {loading ? (
                <div className="py-24 flex justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
                </div>
              ) : blocks.length === 0 ? (
                <div className="py-24 text-center text-slate-500 font-mono text-xs">
                  No section blocks added. Click an item in the left palette to add blocks!
                </div>
              ) : (
                blocks.map((block, idx) => {
                  const isSelected = selectedBlockId === block.id;

                  return (
                    <div
                      key={block.id}
                      onClick={() => setSelectedBlockId(block.id)}
                      className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-600/10 shadow-lg"
                          : "border-slate-800 bg-[#0f172a] hover:border-slate-700"
                      }`}
                    >
                      {/* Block Controls Bar */}
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-2 border-b border-slate-800 pb-1.5">
                        <span className="font-bold text-indigo-400 uppercase">
                          #{idx + 1} {block.type}
                        </span>

                        <div
                          className="flex items-center space-x-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => handleMoveBlock(idx, "UP")}
                            disabled={idx === 0}
                            className="p-1 hover:text-white disabled:opacity-30"
                          >
                            <MoveUp className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => handleMoveBlock(idx, "DOWN")}
                            disabled={idx === blocks.length - 1}
                            className="p-1 hover:text-white disabled:opacity-30"
                          >
                            <MoveDown className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlock(block.id)}
                            className="p-1 hover:text-red-400 text-slate-500"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {/* Render Visual Preview Content */}
                      <div className="space-y-1 font-sans">
                        <h4 className="font-bold text-white text-xs uppercase tracking-wider">
                          {block.headline || "Untitled Section"}
                        </h4>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                          {block.subheadline}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Property Inspector Drawer (3 Cols) */}
          <div className="lg:col-span-3 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-5 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Block Inspector</span>
            </h2>

            {!selectedBlock ? (
              <div className="py-16 text-center text-slate-500 font-mono text-xs">
                Select a section block on the canvas to configure properties.
              </div>
            ) : (
              <div className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Block Type
                  </label>
                  <input
                    type="text"
                    disabled
                    value={selectedBlock.type}
                    className="w-full bg-[#0f172a] border border-slate-800 rounded-xl px-3 py-2 text-indigo-400 font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Section Headline
                  </label>
                  <input
                    type="text"
                    value={selectedBlock.headline || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setBlocks((prev) =>
                        prev.map((b) => (b.id === selectedBlock.id ? { ...b, headline: val } : b))
                      );
                    }}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Subheadline / Description
                  </label>
                  <textarea
                    rows={3}
                    value={selectedBlock.subheadline || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setBlocks((prev) =>
                        prev.map((b) =>
                          b.id === selectedBlock.id ? { ...b, subheadline: val } : b
                        )
                      );
                    }}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono leading-relaxed"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
