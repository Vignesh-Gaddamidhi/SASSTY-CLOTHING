"use client";

import React, { useState } from "react";
import { MediaUploader } from "@/components/media-uploader";
import { Check, Save, ArrowLeft, ImageIcon } from "lucide-react";
import Link from "next/link";

export default function MediaManagementAdminPage() {
  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
  ]);

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-6 gap-4">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
            CLOUD MEDIA STORAGE & ASSETS
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            MEDIA UPLOAD & REORDERING PIPELINE
          </h1>
        </div>

        <button
          onClick={handleSave}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Save className="h-4 w-4" />
          <span>SAVE GALLERY ORDER</span>
        </button>
      </div>

      {isSaved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>Media gallery order and cover assignment saved to CDN database!</span>
        </div>
      )}

      <div className="border border-slate-700/60 p-8 bg-[#1e293b] shadow-md rounded-2xl space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-700/60 pb-3">
          <ImageIcon className="h-5 w-5 text-indigo-400" />
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-white">
            High-Resolution Garment Gallery
          </h2>
        </div>
        <MediaUploader initialImages={images} onChange={setImages} />
      </div>
    </div>
  );
}
