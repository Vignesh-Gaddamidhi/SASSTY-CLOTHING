"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  QrCode,
  Sparkles,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Printer,
  ExternalLink,
  Tag,
} from "lucide-react";

export default function QrTagStudioPage() {
  const [qrTags, setQrTags] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Form state
  const [sku, setSku] = useState("SST-TEE-2026-BLK-L");
  const [title, setTitle] = useState("320 GSM French Terry Drop Shoulder Tee");
  const [brand, setBrand] = useState("SASSTY STREET");
  const [size, setSize] = useState("L");
  const [color, setColor] = useState("Obsidian Black");
  const [retailPrice, setRetailPrice] = useState(2499);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchTags = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/catalog/qr-tags", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setQrTags(json.data);
      }
    } catch (err: any) {
      console.error("Error fetching QR tags:", err);
      setErrorMsg("Failed to connect to Port 4001 Backend API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleGenerateQr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku.trim() || !title.trim()) {
      setErrorMsg("SKU and Title are required.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/catalog/qr-tags/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sku,
          title,
          brand,
          size,
          color,
          retailPrice,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to generate QR tag.");
      }

      setSuccessMsg(`Generated QR Scan Tag for SKU ${json.data.sku}`);
      setTimeout(() => setSuccessMsg(""), 4000);
      setQrTags((prev) => [json.data, ...prev.filter((t) => t.id !== json.data.id)]);
      fetchTags();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to generate QR tag.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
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
              <QrCode className="h-4 w-4 text-[#D4AF37]" />
              <span>PHYSICAL HANGTAG & SCAN LINK UTILITY</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              Print-Ready QR Tag Studio
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handlePrint}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all shadow-md"
            >
              <Printer className="h-4 w-4" />
              <span>Print Batch Tags</span>
            </button>

            <button
              type="button"
              onClick={fetchTags}
              className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
              <span>Sync</span>
            </button>
          </div>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          {/* Builder Form */}
          <form
            onSubmit={handleGenerateQr}
            className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span>Generate Apparel QR Tag</span>
            </h2>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Product SKU *</label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value.toUpperCase())}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-amber-400 font-bold focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Garment Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white font-sans text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Brand</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Retail Price (₹)</label>
                <input
                  type="number"
                  value={retailPrice}
                  onChange={(e) => setRetailPrice(Number(e.target.value))}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-emerald-400 font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Size</label>
                <input
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value.toUpperCase())}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-bold text-center"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Color</label>
                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white"
                />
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
                  <QrCode className="h-4 w-4" />
                  <span>Generate QR Hangtag</span>
                </>
              )}
            </button>
          </form>

          {/* Hangtag Previews Grid */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <Tag className="h-4 w-4 text-indigo-400" />
              <span>Physical Hangtag Previews ({qrTags.length})</span>
            </h2>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
            ) : qrTags.length === 0 ? (
              <div className="py-16 text-center text-slate-400">No QR tags generated yet.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {qrTags.map((tag) => (
                  <div
                    key={tag.id}
                    className="bg-white text-slate-950 p-5 rounded-2xl border border-slate-300 shadow-xl space-y-4 font-mono text-center flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="text-[10px] tracking-widest uppercase font-bold text-slate-500 border-b border-slate-200 pb-1">
                        {tag.brand || "SASSTY MENSWEAR"}
                      </div>

                      <div className="h-32 w-32 mx-auto bg-slate-100 p-2 rounded-xl border border-slate-200">
                        <img
                          src={tag.qrDataUrl}
                          alt={tag.sku}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="text-[11px] font-bold text-slate-900 font-sans line-clamp-1">
                        {tag.title}
                      </div>
                      <div className="text-[10px] text-amber-700 font-bold uppercase">
                        {tag.sku}
                      </div>
                      <div className="text-[10px] text-slate-600">
                        Size: {tag.size} | Color: {tag.color}
                      </div>
                      <div className="text-base font-bold text-emerald-700">
                        ₹{tag.retailPrice?.toLocaleString("en-IN")}
                      </div>
                    </div>

                    <a
                      href={tag.scanUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1 text-[9px] text-indigo-600 font-bold hover:underline border-t border-slate-200 pt-2"
                    >
                      <span>{tag.scanUrl}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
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
