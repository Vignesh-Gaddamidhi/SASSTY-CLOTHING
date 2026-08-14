"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Plus,
  RefreshCw,
  Trash2,
  Loader2,
  Layers,
  CheckCircle2,
  AlertCircle,
  Eye,
  Tag,
} from "lucide-react";

export default function CollectionsManagementPage() {
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [heroBanner, setHeroBanner] = useState("");
  const [rules, setRules] = useState("Category equals 'Drop Shoulder Tees'");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchCollections = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/collections", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setCollections(json.data);
      }
    } catch (err: any) {
      console.error("Error loading collections:", err);
      setErrorMsg("Failed to connect to backend on Port 4001.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slug) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
      );
    }
  };

  const handleCreateCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!title.trim()) {
      setErrorMsg("Please enter a collection title.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/collections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim(),
          description,
          heroBanner:
            heroBanner.trim() ||
            "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80",
          rules,
          isFeatured: true,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to create collection.");
      }

      setTitle("");
      setSlug("");
      setDescription("");
      setHeroBanner("");
      setSuccessMsg(`Capsule Drop "${json.data.title}" published successfully!`);
      setTimeout(() => setSuccessMsg(""), 4000);

      setCollections((prev) => [json.data, ...prev.filter((c) => c.id !== json.data.id)]);
      fetchCollections();
    } catch (err: any) {
      console.error("Error creating collection:", err);
      setErrorMsg(err.message || "Failed to submit collection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCollection = async (id: string) => {
    if (!confirm("Are you sure you want to delete this collection drop?")) return;
    try {
      const res = await fetch(`http://localhost:4001/api/collections/${id}`, { method: "DELETE" });
      if (res.ok) {
        setCollections((prev) => prev.filter((c) => c.id !== id));
      }
    } catch (err) {
      console.error("Error deleting collection:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>CURATED CAPSULES & MARKETING DROPS</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              Collections Studio
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchCollections}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Collections</span>
          </button>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Creation Form */}
          <form
            onSubmit={handleCreateCollection}
            className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4 text-xs font-mono"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Plus className="h-4 w-4 text-indigo-400" />
              <span>Curate New Capsule Collection</span>
            </h2>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Collection Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Summer Drops '26 or Streetwear Essentials"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">URL Slug *</label>
              <input
                type="text"
                required
                placeholder="e.g. summer-drops"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-indigo-300 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">
                Hero Banner Image URL
              </label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/photo-..."
                value={heroBanner}
                onChange={(e) => setHeroBanner(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">
                Automated Rule Builder
              </label>
              <select
                value={rules}
                onChange={(e) => setRules(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white focus:outline-none"
              >
                <option value="Category equals 'Drop Shoulder Tees'">
                  Category equals 'Drop Shoulder Tees'
                </option>
                <option value="Category equals 'Shirts'">Category equals 'Shirts'</option>
                <option value="Tag contains 'Streetwear'">Tag contains 'Streetwear'</option>
                <option value="Price greater than 1999">Price greater than ₹1,999</option>
                <option value="Manual Curation">Manual Product Curation</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Editorial Summary</label>
              <textarea
                rows={3}
                placeholder="Describe fashion narrative for storefront promotional banner..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white resize-none font-sans"
              />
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
                  <Sparkles className="h-4 w-4" />
                  <span>Publish Capsule Drop</span>
                </>
              )}
            </button>
          </form>

          {/* List Display */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4 font-mono text-xs">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3">
              Active Capsule Collections ({collections.length})
            </h2>

            {loading ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
            ) : collections.length === 0 ? (
              <div className="py-12 text-center text-slate-400">No collections published yet.</div>
            ) : (
              <div className="space-y-4">
                {collections.map((col) => (
                  <div
                    key={col.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="font-bold text-white text-base font-serif">{col.title}</div>
                        <div className="text-[10px] text-amber-400 font-bold">
                          /collections/{col.slug}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <a
                          href={`http://localhost:3000/collections/${col.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center gap-1 text-[10px]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleDeleteCollection(col.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all"
                          title="Delete Collection"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-slate-300 text-xs font-sans line-clamp-2">
                      {col.description}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800 pt-2 font-mono">
                      <span className="flex items-center gap-1 text-indigo-300">
                        <Tag className="h-3 w-3" /> Rule: {col.rules}
                      </span>
                      <span className="text-emerald-400 font-bold">Status: PUBLISHED</span>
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
