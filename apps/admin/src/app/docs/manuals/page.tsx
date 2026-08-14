"use client";

import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Package,
  Truck,
  Users,
  Megaphone,
  RefreshCw,
  Loader2,
  Search,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  FileText,
} from "lucide-react";

interface Guide {
  title: string;
  targetRole: string;
  summary: string;
  steps: string[];
}

interface Category {
  id: string;
  categoryName: string;
  description: string;
  iconName: string;
  articlesCount: number;
  guides: Guide[];
}

export default function UserManualsHubPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCategoryId, setActiveCategoryId] = useState<string>("cat-catalog");
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const fetchManuals = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/docs/user-manuals");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
        if (json.data.categories?.length > 0) {
          const firstCat = json.data.categories[0];
          setActiveCategoryId(firstCat.id);
          if (firstCat.guides?.length > 0) {
            setSelectedGuide(firstCat.guides[0]);
          }
        }
      }
    } catch (err) {
      console.error("Fetch user manuals error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchManuals();
  }, []);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "cat-catalog":
        return <Package className="h-5 w-5 text-indigo-400" />;
      case "cat-orders":
        return <Truck className="h-5 w-5 text-emerald-400" />;
      case "cat-hr":
        return <Users className="h-5 w-5 text-amber-400" />;
      case "cat-marketing":
        return <Megaphone className="h-5 w-5 text-purple-400" />;
      default:
        return <BookOpen className="h-5 w-5 text-slate-400" />;
    }
  };

  const activeCategory = data?.categories?.find((c: Category) => c.id === activeCategoryId);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-500/20 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-indigo-600 via-purple-600 to-indigo-500 rounded-2xl text-white shadow-lg">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <span className="text-amber-400 font-mono font-bold uppercase tracking-widest block text-[10px]">
                OPERATIONAL KNOWLEDGE BASE
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
                Admin & Employee User Manuals
              </h1>
            </div>
          </div>

          <button
            onClick={fetchManuals}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Manuals</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl">
          <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search operational guides (e.g., Add variant, print pick list, return QC)..."
            className="w-full bg-[#1e293b] border border-slate-700/80 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Category Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data?.categories?.map((cat: Category) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategoryId(cat.id);
                if (cat.guides?.length > 0) setSelectedGuide(cat.guides[0]);
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-2 ${
                activeCategoryId === cat.id
                  ? "bg-[#1e293b] border-indigo-500 text-white shadow-xl"
                  : "bg-[#0f172a] border-slate-800 text-slate-400 hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 bg-[#0b1120] rounded-xl border border-slate-700/60">
                  {getCategoryIcon(cat.id)}
                </div>
                <span className="text-[10px] font-mono font-bold text-indigo-400">
                  {cat.guides.length} GUIDES
                </span>
              </div>
              <h3 className="font-bold text-sm text-white">{cat.categoryName}</h3>
              <p className="text-[11px] text-slate-400 line-clamp-2">{cat.description}</p>
            </button>
          ))}
        </div>

        {/* Operational Guides Viewer Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Guide Index Column */}
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-300 font-mono block border-b border-slate-700/60 pb-3">
              Available Standard Operating Procedures
            </label>

            {loading ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="space-y-3">
                {activeCategory?.guides?.map((guide: Guide, index: number) => (
                  <div
                    key={index}
                    onClick={() => setSelectedGuide(guide)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-1.5 ${
                      selectedGuide?.title === guide.title
                        ? "bg-indigo-600/20 border-indigo-500 text-white"
                        : "bg-[#0f172a] border-slate-800 text-slate-300 hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">
                        {guide.targetRole}
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-500" />
                    </div>
                    <h4 className="font-bold text-xs leading-snug">{guide.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{guide.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Guide Reader Content View Column */}
          <div className="lg:col-span-2 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            {selectedGuide ? (
              <div className="space-y-6">
                {/* Guide Header */}
                <div className="border-b border-slate-700/60 pb-4 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-mono">
                    <span className="px-2.5 py-0.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold rounded-md">
                      TARGET ROLE: {selectedGuide.targetRole}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white leading-tight">
                    {selectedGuide.title}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {selectedGuide.summary}
                  </p>
                </div>

                {/* Execution Steps List */}
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-amber-400 font-mono block">
                    Step-by-Step Procedure Steps
                  </label>

                  <div className="space-y-3 font-mono text-xs">
                    {selectedGuide.steps.map((step: string, stepIdx: number) => (
                      <div
                        key={stepIdx}
                        className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl flex items-start space-x-3"
                      >
                        <div className="h-6 w-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px] flex-shrink-0 mt-0.5">
                          {stepIdx + 1}
                        </div>
                        <p className="text-slate-200 font-sans text-xs pt-0.5 leading-relaxed">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-500">
                <HelpCircle className="h-10 w-10 text-slate-600" />
                <span className="text-xs font-mono font-bold">
                  Select a user guide from the left column to view operating instructions.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
