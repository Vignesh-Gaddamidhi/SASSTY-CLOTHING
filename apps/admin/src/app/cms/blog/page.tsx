"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Plus,
  Save,
  Loader2,
  RefreshCw,
  CheckCircle2,
  Tag,
  User,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  status: string;
  tags: string[];
}

export default function CMSBlogManagerStudio() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>("");

  // Post Form State
  const [title, setTitle] = useState<string>("");
  const [slug, setSlug] = useState<string>("");
  const [excerpt, setExcerpt] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [coverImage, setCoverImage] = useState<string>(
    "https://images.unsplash.com/photo-1509631179647-0177331693ae"
  );
  const [tagsInput, setTagsInput] = useState<string>("Streetwear, Lookbook, Atelier");

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/cms/blog/posts");
      const json = await res.json();
      if (json.success) {
        setPosts(json.data || []);
      }
    } catch (err) {
      console.error("Fetch blog posts error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSavePost = async () => {
    if (!title || !slug || !content) {
      alert("Title, slug, and content are required.");
      return;
    }

    setSaving(true);
    setStatusMsg("");
    try {
      const tags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const res = await fetch("http://localhost:4001/api/cms/blog/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          slug,
          excerpt,
          content,
          coverImage,
          status: "PUBLISHED",
          tags,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatusMsg("Editorial post published successfully!");
        setTitle("");
        setSlug("");
        setExcerpt("");
        setContent("");
        await fetchPosts();
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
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
              <FileText className="h-4 w-4" />
              <span>Editorial Journal & Shoppable Lookbook CMS</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Editorial Blog & Streetwear Journal
            </h1>
          </div>

          <button
            onClick={fetchPosts}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Posts</span>
          </button>
        </div>

        {statusMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Post Editor Form (6 Cols) */}
          <div className="lg:col-span-6 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Plus className="h-4 w-4 text-indigo-400" />
              <span>Compose Editorial Article</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Article Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setSlug(
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)+/g, "")
                    );
                  }}
                  placeholder="e.g. Inside the Atelier: 320 GSM French Terry"
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Excerpt Summary
                </label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1 flex items-center justify-between">
                  <span>Article Body (Use [product:p1] to embed shoppable cards)</span>
                  <ShoppingBag className="h-3 w-3 text-amber-400" />
                </label>
                <textarea
                  rows={6}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write editorial content... Use [product:p1] where you want to embed a shoppable product card."
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <button
                onClick={handleSavePost}
                disabled={saving}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Publish Editorial Story</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Published Posts Directory (6 Cols) */}
          <div className="lg:col-span-6 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Published Editorial Journal Posts ({posts.length})</span>
            </h2>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : posts.length === 0 ? (
              <div className="py-20 text-center text-slate-500 font-mono text-xs">
                No blog posts published yet.
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2 font-sans text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white text-sm">{p.title}</span>
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold font-mono rounded text-[10px]">
                        {p.status}
                      </span>
                    </div>

                    <p className="text-slate-400 text-[11px] line-clamp-2 leading-relaxed">
                      {p.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {p.tags?.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded font-mono text-[10px]"
                        >
                          #{t}
                        </span>
                      ))}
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
