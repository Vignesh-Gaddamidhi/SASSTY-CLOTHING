"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  Plus,
  Save,
  Loader2,
  RefreshCw,
  CheckCircle2,
  FileText,
  Trash2,
  Globe,
  Sparkles,
} from "lucide-react";

interface PolicySection {
  heading: string;
  body: string;
}

interface PolicyData {
  title: string;
  slug: string;
  effectiveDate: string;
  jurisdiction: string;
  sections: PolicySection[];
}

export default function CMSPolicyStudio() {
  const [slug, setSlug] = useState<string>("terms-of-service");
  const [title, setTitle] = useState<string>("Terms of Service");
  const [effectiveDate, setEffectiveDate] = useState<string>("August 1, 2026");
  const [jurisdiction, setJurisdiction] = useState<string>(
    "Republic of India (Telangana Jurisdiction)"
  );
  const [sections, setSections] = useState<PolicySection[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const fetchPolicy = async (selectedSlug: string) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4001/api/cms/policies?slug=${selectedSlug}`);
      const json = await res.json();
      if (json.success && json.data) {
        setTitle(json.data.title);
        setEffectiveDate(json.data.effectiveDate || "August 1, 2026");
        setJurisdiction(json.data.jurisdiction || "Republic of India");
        setSections(json.data.sections || []);
      }
    } catch (err) {
      console.error("Fetch policy error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicy(slug);
  }, [slug]);

  const handleAddSection = () => {
    setSections([
      ...sections,
      {
        heading: `Section ${sections.length + 1}. Clause`,
        body: "Enter legal policy clause description...",
      },
    ]);
  };

  const handleRemoveSection = (index: number) => {
    setSections(sections.filter((_, idx) => idx !== index));
  };

  const handleSavePolicy = async () => {
    setSaving(true);
    setStatusMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/cms/policies/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          slug,
          effectiveDate,
          jurisdiction,
          sections,
          isPublished: true,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatusMsg("Policy document published successfully!");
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
              <ShieldCheck className="h-4 w-4" />
              <span>Static Pages & Legal Policy Content Management</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Legal Policies & Information Center Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSavePolicy}
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Publish Policy Document</span>
                </>
              )}
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Policy Target Selector & Document Metadata (4 Cols) */}
          <div className="lg:col-span-4 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <FileText className="h-4 w-4 text-indigo-400" />
              <span>Target Policy Document</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Select Policy Template
                </label>
                <select
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                >
                  <option value="terms-of-service">Terms of Service</option>
                  <option value="privacy-policy">Privacy Policy</option>
                  <option value="shipping-policy">Shipping & Delivery Policy</option>
                  <option value="about-us">About Us & Brand Story</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Document Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Effective Date
                </label>
                <input
                  type="text"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Legal Jurisdiction
                </label>
                <input
                  type="text"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Section Clauses Editor (8 Cols) */}
          <div className="lg:col-span-8 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>Clause Sections ({sections.length})</span>
              </h2>

              <button
                onClick={handleAddSection}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Clause</span>
              </button>
            </div>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="space-y-4">
                {sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3 font-sans text-xs"
                  >
                    <div className="flex justify-between items-center gap-2">
                      <input
                        type="text"
                        value={sec.heading}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSections((prev) =>
                            prev.map((s, i) => (i === idx ? { ...s, heading: val } : s))
                          );
                        }}
                        className="flex-1 bg-[#1e293b] border border-slate-700/80 rounded-xl px-3 py-1.5 text-white font-bold"
                      />
                      <button
                        onClick={() => handleRemoveSection(idx)}
                        className="p-1.5 text-slate-500 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <textarea
                      rows={3}
                      value={sec.body}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSections((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, body: val } : s))
                        );
                      }}
                      className="w-full bg-[#1e293b] border border-slate-700/80 rounded-xl p-3 text-slate-200 font-mono leading-relaxed"
                    />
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
