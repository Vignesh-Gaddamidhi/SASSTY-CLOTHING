"use client";

import React, { useState } from "react";
import { FileSpreadsheet, ArrowLeft, Upload, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BulkProductImportPage() {
  const router = useRouter();
  const [jsonPayload, setJsonPayload] = useState<string>(`[
  {
    "id": "prod-101",
    "title": "Custom Handwoven Silk Blazer",
    "sku": "SST-[#D4AF37]-BLAZER-01",
    "brand": "ATELIER SASSTY",
    "category": "Couture",
    "price": 24999,
    "stock": 15,
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop"
  },
  {
    "id": "prod-102",
    "title": "Embroidered Royal Velvet Bandhgala",
    "sku": "SST-VELVET-ROYAL-02",
    "brand": "SASSTY COUTURE",
    "category": "Festive Wear",
    "price": 32999,
    "stock": 8,
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop"
  }
]`);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleBulkImport = async () => {
    try {
      const parsed = JSON.parse(jsonPayload);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        alert("JSON payload must be a non-empty array of product objects.");
        return;
      }

      setLoading(true);
      const res = await fetch("http://localhost:4001/api/catalog/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: parsed }),
      });

      const json = await res.json();
      if (json.success) {
        setSuccessMsg(json.message);
        setTimeout(() => {
          router.push("/catalog/products");
        }, 1500);
      }
    } catch (err: any) {
      alert("Invalid JSON format: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-slate-100 font-sans p-6">
      <div className="border-b border-slate-700/60 pb-6 space-y-2">
        <Link
          href="/catalog/products"
          className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Catalog Batch Table</span>
        </Link>
        <h1 className="text-2xl font-bold font-serif uppercase tracking-tight text-white flex items-center gap-2">
          <FileSpreadsheet className="h-6 w-6 text-indigo-400" />
          <span>Bulk Product Catalog Import Studio</span>
        </h1>
        <p className="text-xs text-slate-400">
          Paste your JSON or CSV array payload to bulk-create or replace products into the database
          catalog.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl p-6 space-y-4 shadow-xl">
        <label className="text-xs font-bold uppercase text-slate-300 font-mono block">
          Bulk JSON Product Array Input
        </label>

        <textarea
          rows={12}
          value={jsonPayload}
          onChange={(e) => setJsonPayload(e.target.value)}
          className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-4 text-xs font-mono text-emerald-400 focus:outline-none focus:border-indigo-500"
        />

        <button
          onClick={handleBulkImport}
          disabled={loading}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center space-x-2 shadow-lg"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Upload className="h-4 w-4" />
              <span>Import Products Into Database</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
