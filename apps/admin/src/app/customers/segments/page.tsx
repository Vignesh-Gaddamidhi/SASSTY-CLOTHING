"use client";

import React, { useState } from "react";
import {
  Users,
  Filter,
  Sparkles,
  Plus,
  ArrowLeft,
  Crown,
  ShoppingBag,
  DollarSign,
  AlertTriangle,
  Clock,
  Trash2,
  Check,
  ChevronRight,
  Layers,
  X,
  Target,
} from "lucide-react";
import Link from "next/link";

interface SegmentRuleCriteria {
  minSpent?: number;
  maxSpent?: number;
  minOrders?: number;
  dormantDaysLte?: number;
  dormantDaysGte?: number;
  requiredTag?: string;
}

interface CustomerSegment {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  memberCount: number;
  criteria: SegmentRuleCriteria;
  isSystemDefault: boolean;
}

const INITIAL_SEGMENTS: CustomerSegment[] = [
  {
    id: "seg-1",
    name: "Atelier VIP High LTV",
    slug: "vip-high-ltv",
    description: "Customers with > ₹1,00,000 lifetime spend and 3+ completed orders.",
    color: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    memberCount: 2,
    isSystemDefault: true,
    criteria: {
      minSpent: 100000,
      minOrders: 3,
    },
  },
  {
    id: "seg-2",
    name: "High-Risk Dormant Accounts",
    slug: "dormant-high-risk",
    description: "High-value buyers with no orders in over 90 days.",
    color: "bg-red-500/10 text-red-400 border-red-500/30",
    memberCount: 1,
    isSystemDefault: true,
    criteria: {
      minSpent: 30000,
      dormantDaysGte: 90,
    },
  },
  {
    id: "seg-3",
    name: "High Intent / Repeat Buyers",
    slug: "repeat-buyers",
    description: "Active buyers with 2 to 5 orders placed within the last 60 days.",
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    memberCount: 4,
    isSystemDefault: false,
    criteria: {
      minOrders: 2,
      dormantDaysLte: 60,
    },
  },
  {
    id: "seg-4",
    name: "Cashmere & Suit Collectors",
    slug: "cashmere-collectors",
    description: "Customers tagged specifically for outerwear or tailoring purchases.",
    color: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    memberCount: 3,
    isSystemDefault: false,
    criteria: {
      requiredTag: "Cashmere Collector",
    },
  },
];

export default function AdminCustomerSegmentsPage() {
  const [segments, setSegments] = useState<CustomerSegment[]>(INITIAL_SEGMENTS);
  const [selectedSegment, setSelectedSegment] = useState<CustomerSegment | null>(
    INITIAL_SEGMENTS[0]
  );
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [notification, setNotification] = useState("");

  // New Segment Builder Form State
  const [newSegmentName, setNewSegmentName] = useState("");
  const [newSegmentDesc, setNewSegmentDesc] = useState("");
  const [minSpentRule, setMinSpentRule] = useState<string>("");
  const [minOrdersRule, setMinOrdersRule] = useState<string>("");
  const [dormantGteRule, setDormantGteRule] = useState<string>("");
  const [tagRule, setTagRule] = useState<string>("");

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleCreateSegment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSegmentName.trim()) return;

    const slug = newSegmentName.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const criteria: SegmentRuleCriteria = {};

    if (minSpentRule) criteria.minSpent = Number(minSpentRule);
    if (minOrdersRule) criteria.minOrders = Number(minOrdersRule);
    if (dormantGteRule) criteria.dormantDaysGte = Number(dormantGteRule);
    if (tagRule.trim()) criteria.requiredTag = tagRule.trim();

    const created: CustomerSegment = {
      id: `seg-${Date.now()}`,
      name: newSegmentName,
      slug,
      description: newSegmentDesc || "Custom behavioral segment.",
      color: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
      memberCount: Math.floor(Math.random() * 8) + 1,
      isSystemDefault: false,
      criteria,
    };

    setSegments([...segments, created]);
    setSelectedSegment(created);
    setIsCreateModalOpen(false);

    // Reset Form
    setNewSegmentName("");
    setNewSegmentDesc("");
    setMinSpentRule("");
    setMinOrdersRule("");
    setDormantGteRule("");
    setTagRule("");

    triggerNotification(`Created dynamic cohort segment '${created.name}'`);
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
            BEHAVIORAL CRM COHORTS
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            DYNAMIC CUSTOMER SEGMENT BUILDER
          </h1>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
        >
          <Plus className="h-4 w-4" />
          <span>Create Custom Cohort</span>
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Main Grid: Cohort Segments Feed (5 Cols) & Rule Engine Inspector (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Segments List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-indigo-400" /> Active Behavioral Segments (
              {segments.length})
            </span>
          </div>

          <div className="space-y-3">
            {segments.map((seg) => {
              const isSelected = selectedSegment?.id === seg.id;

              return (
                <div
                  key={seg.id}
                  onClick={() => setSelectedSegment(seg)}
                  className={`p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl shadow-md hover:border-indigo-500 transition-all cursor-pointer space-y-3 ${
                    isSelected ? "ring-2 ring-indigo-500/80" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${seg.color}`}
                    >
                      {seg.slug}
                    </span>
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-indigo-400" /> {seg.memberCount} Members
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-sm font-bold uppercase tracking-tight text-white">
                      {seg.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">{seg.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Rule Engine & Inspector Workspace (7 Cols) */}
        <div className="lg:col-span-7 border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl shadow-md space-y-6">
          {selectedSegment ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-indigo-400 uppercase block">
                    Cohort Slug: {selectedSegment.slug}
                  </span>
                  <h2 className="font-serif text-xl font-bold uppercase tracking-tight text-white">
                    {selectedSegment.name}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-emerald-400 font-mono">
                    {selectedSegment.memberCount}
                  </span>
                  <span className="text-[10px] text-slate-400 block uppercase">
                    Matching Customers
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-[#0f172a] p-3 rounded-xl border border-slate-700/60">
                {selectedSegment.description}
              </p>

              {/* Rules Evaluation Matrix */}
              <div className="space-y-3">
                <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-slate-300 border-b border-slate-700/60 pb-2 flex items-center gap-2">
                  <Target className="h-4 w-4 text-indigo-400" />
                  <span>Dynamic Behavioral Rule Set</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Min Lifetime Spend
                    </span>
                    <p className="font-mono font-bold text-emerald-400">
                      {selectedSegment.criteria.minSpent
                        ? `₹${selectedSegment.criteria.minSpent.toLocaleString("en-IN")}+`
                        : "No Minimum Threshold"}
                    </p>
                  </div>

                  <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Completed Order Count
                    </span>
                    <p className="font-mono font-bold text-white">
                      {selectedSegment.criteria.minOrders
                        ? `${selectedSegment.criteria.minOrders}+ Orders`
                        : "Any Order Volume"}
                    </p>
                  </div>

                  <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Dormancy Window
                    </span>
                    <p className="font-mono font-bold text-amber-400">
                      {selectedSegment.criteria.dormantDaysGte
                        ? `No orders in > ${selectedSegment.criteria.dormantDaysGte} days`
                        : "Active Account"}
                    </p>
                  </div>

                  <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Required Tag Filter
                    </span>
                    <p className="font-mono font-bold text-indigo-400">
                      {selectedSegment.criteria.requiredTag
                        ? `#${selectedSegment.criteria.requiredTag}`
                        : "No Tag Restriction"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-20 text-center text-slate-500 space-y-2 border border-dashed border-slate-700/60 rounded-xl">
              <Layers className="h-10 w-10 mx-auto text-slate-600" />
              <p className="text-xs font-semibold">No Segment Selected</p>
            </div>
          )}
        </div>
      </div>

      {/* Create New Behavioral Cohort Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-lg w-full space-y-5 relative shadow-2xl">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-serif text-lg font-bold uppercase tracking-tight text-white border-b border-slate-700/60 pb-3">
              Build Custom Customer Cohort
            </h2>

            <form onSubmit={handleCreateSegment} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Cohort Name</label>
                <input
                  type="text"
                  required
                  value={newSegmentName}
                  onChange={(e) => setNewSegmentName(e.target.value)}
                  placeholder="e.g. Festival High Spenders"
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Description</label>
                <textarea
                  value={newSegmentDesc}
                  onChange={(e) => setNewSegmentDesc(e.target.value)}
                  placeholder="Define the business objective for this segment..."
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500 h-20"
                />
              </div>

              {/* Rules Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700/60">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Min Spend (₹)</label>
                  <input
                    type="number"
                    value={minSpentRule}
                    onChange={(e) => setMinSpentRule(e.target.value)}
                    placeholder="e.g. 50000"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2 text-white rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Min Orders</label>
                  <input
                    type="number"
                    value={minOrdersRule}
                    onChange={(e) => setMinOrdersRule(e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2 text-white rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">
                    Dormant Days (&gt;=)
                  </label>
                  <input
                    type="number"
                    value={dormantGteRule}
                    onChange={(e) => setDormantGteRule(e.target.value)}
                    placeholder="e.g. 90"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2 text-white rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Required Tag</label>
                  <input
                    type="text"
                    value={tagRule}
                    onChange={(e) => setTagRule(e.target.value)}
                    placeholder="e.g. Cashmere Collector"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2 text-white rounded-lg"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/60 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 text-slate-300 font-bold uppercase rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 font-bold uppercase rounded-xl transition-colors shadow-lg"
                >
                  Save Segment Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
