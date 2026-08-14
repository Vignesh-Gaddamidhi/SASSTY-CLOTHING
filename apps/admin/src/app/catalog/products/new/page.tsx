"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import Link from "next/link";
import { MediaUploader } from "@/components/MediaUploader";

interface ProductFormState {
  title: string;
  sku: string;
  brand: string;
  category: string;
  basePrice: string;
  originalPrice: string;
  fabricDetails: string;
  fitType: string;
  gsmWeight: string;
  description: string;
  images: string[];
  selectedSizes: string[];
  selectedColors: { name: string; hex: string }[];
}

const AVAILABLE_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLOR_PRESETS = [
  { name: "Obsidian Black", hex: "#111111" },
  { name: "Off White", hex: "#F5F5F0" },
  { name: "Camel Coat", hex: "#C19A6B" },
  { name: "Charcoal Slate", hex: "#36454F" },
  { name: "Midnight Navy", hex: "#000080" },
];

export default function NewProductWizardPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [form, setForm] = useState<ProductFormState>({
    title: "",
    sku: "",
    brand: "ATELIER SASSTY",
    category: "Outerwear",
    basePrice: "2499",
    originalPrice: "2999",
    fabricDetails: "100% Combed Heavyweight Cotton",
    fitType: "Tailored Oversized Street Fit",
    gsmWeight: "320",
    description: "Engineered for maximum durability, luxury drape, and street style aesthetics.",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop",
    ],
    selectedSizes: ["S", "M", "L", "XL"],
    selectedColors: [COLOR_PRESETS[0], COLOR_PRESETS[3]],
  });

  const [isPublishing, setIsPublishing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleTitleChange = (title: string) => {
    const generatedSku = `SST-${title
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 6)}-2026`;
    setForm({ ...form, title, sku: form.sku || generatedSku });
  };

  const toggleSize = (size: string) => {
    const updated = form.selectedSizes.includes(size)
      ? form.selectedSizes.filter((s) => s !== size)
      : [...form.selectedSizes, size];
    setForm({ ...form, selectedSizes: updated });
  };

  const toggleColor = (color: { name: string; hex: string }) => {
    const exists = form.selectedColors.some((c) => c.name === color.name);
    const updated = exists
      ? form.selectedColors.filter((c) => c.name !== color.name)
      : [...form.selectedColors, color];
    setForm({ ...form, selectedColors: updated });
  };

  const handlePublishProduct = async () => {
    setIsPublishing(true);
    setErrorMsg("");

    try {
      // Clean image URLs (fallback if blob URL)
      const validImages = form.images.map((img) =>
        img.startsWith("blob:")
          ? "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"
          : img
      );

      const payload = {
        title: form.title || "Men's Master Garment",
        sku: form.sku || `SKU-${Date.now()}`,
        brand: form.brand,
        category: form.category,
        price: parseFloat(form.basePrice) || 1999,
        originalPrice: parseFloat(form.originalPrice) || 2499,
        stock: 50,
        status: "PUBLISHED",
        image: validImages[0],
        images: validImages,
        description: form.description,
        details: [form.fabricDetails, form.fitType, `${form.gsmWeight} GSM Fabric Weight`],
        sizes: form.selectedSizes,
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8-second safety timeout

      const res = await fetch("http://localhost:4001/api/catalog/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const json = await res.json();
      if (json.success) {
        setIsSuccess(true);
      } else {
        throw new Error(json.error || "Failed to create product.");
      }
    } catch (err: any) {
      console.error("Publish Product Error:", err);
      setErrorMsg(
        err.message === "The user aborted a request."
          ? "Server response timed out. Please check API server."
          : err.message || "Network error."
      );
    } finally {
      setIsPublishing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-12 text-center max-w-lg mx-auto space-y-6 text-slate-100 font-sans">
        <div className="h-20 w-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
          <Check className="h-10 w-10" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 block">
            SKU #{form.sku}
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            PRODUCT PUBLISHED TO CATALOG
          </h1>
          <p className="text-xs text-slate-400">
            {form.title} is now live and persistent across Storefront Port 3000!
          </p>
        </div>
        <div className="flex justify-center space-x-3 pt-4">
          <button
            onClick={() => {
              setIsSuccess(false);
              setStep(1);
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors rounded-lg shadow-md font-mono"
          >
            Create Another Product
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-slate-100 font-sans">
      <div className="flex justify-between items-center border-b border-slate-700/60 pb-6">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1 font-mono"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block font-mono">
            MULTI-TENANT CATALOG WORKSPACE
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            NEW PRODUCT WIZARD
          </h1>
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
          Step {step} of 4
        </span>
      </div>

      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl font-mono">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 border-b border-slate-700/60 pb-4 text-xs font-bold uppercase tracking-wider text-center font-mono">
        <div
          className={`py-2 border-b-2 transition-colors ${step >= 1 ? "border-indigo-500 text-indigo-400" : "border-transparent text-slate-500"}`}
        >
          1. Basic Info
        </div>
        <div
          className={`py-2 border-b-2 transition-colors ${step >= 2 ? "border-indigo-500 text-indigo-400" : "border-transparent text-slate-500"}`}
        >
          2. Fabric & Specs
        </div>
        <div
          className={`py-2 border-b-2 transition-colors ${step >= 3 ? "border-indigo-500 text-indigo-400" : "border-transparent text-slate-500"}`}
        >
          3. Media Gallery
        </div>
        <div
          className={`py-2 border-b-2 transition-colors ${step >= 4 ? "border-indigo-500 text-indigo-400" : "border-transparent text-slate-500"}`}
        >
          4. Variant Matrix
        </div>
      </div>

      <div className="border border-slate-700/60 p-8 bg-[#1e293b] shadow-md rounded-2xl">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
              1. General Details & Pricing
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono">
              <div className="space-y-1 sm:col-span-2">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Product Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. 320 GSM Heavyweight Oversized Tee"
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Master SKU *
                </label>
                <input
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Brand House
                </label>
                <select
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
                >
                  <option value="ATELIER SASSTY">ATELIER SASSTY</option>
                  <option value="VALENTINA MILANO">VALENTINA MILANO</option>
                  <option value="NOMAD TAILORS">NOMAD TAILORS</option>
                  <option value="SASSTY STREET">SASSTY STREET</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Base Retail Price (₹) *
                </label>
                <input
                  type="number"
                  value={form.basePrice}
                  onChange={(e) => setForm({ ...form, basePrice: e.target.value })}
                  placeholder="2499"
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Original Compare Price (₹)
                </label>
                <input
                  type="number"
                  value={form.originalPrice}
                  onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                  placeholder="2999"
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 rounded-lg shadow-md font-mono"
              >
                <span>Continue to Fabric Specs</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
              2. Technical Craftsmanship & Fabric Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-mono">
              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Fabric Composition
                </label>
                <input
                  type="text"
                  value={form.fabricDetails}
                  onChange={(e) => setForm({ ...form, fabricDetails: e.target.value })}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Silhouette / Fit
                </label>
                <input
                  type="text"
                  value={form.fitType}
                  onChange={(e) => setForm({ ...form, fitType: e.target.value })}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Fabric Weight (GSM)
                </label>
                <input
                  type="number"
                  value={form.gsmWeight}
                  onChange={(e) => setForm({ ...form, gsmWeight: e.target.value })}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                />
              </div>

              <div className="space-y-1 sm:col-span-3">
                <label className="font-bold uppercase tracking-wider text-slate-400">
                  Editorial Description
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg resize-none font-sans"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4 font-mono">
              <button
                onClick={() => setStep(1)}
                className="border border-slate-700 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 rounded-lg shadow-md"
              >
                <span>Continue to Media Uploads</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
              3. High-Resolution Product Gallery
            </h2>

            <MediaUploader
              initialImages={form.images}
              onChange={(updatedImages) => setForm({ ...form, images: updatedImages })}
            />

            <div className="flex justify-between pt-4 font-mono">
              <button
                onClick={() => setStep(2)}
                className="border border-slate-700 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 rounded-lg shadow-md"
              >
                <span>Continue to Variant Matrix</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
              4. Generate Size & Color Variant Matrix
            </h2>

            <div className="space-y-2 font-mono">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Active Sizes
              </label>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_SIZES.map((size) => {
                  const isSelected = form.selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-2 text-xs font-bold border rounded-lg transition-colors ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-600/20 text-indigo-400"
                          : "border-slate-700 text-slate-300 bg-[#0f172a]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 font-mono">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Color Swatches
              </label>
              <div className="flex flex-wrap gap-3">
                {COLOR_PRESETS.map((color) => {
                  const isSelected = form.selectedColors.some((c) => c.name === color.name);
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => toggleColor(color)}
                      className={`flex items-center space-x-2 px-3 py-1.5 border text-xs font-semibold rounded-lg transition-colors ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-600/20 text-white"
                          : "border-slate-700 text-slate-400 bg-[#0f172a]"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-slate-600"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between pt-4 font-mono">
              <button
                onClick={() => setStep(3)}
                className="border border-slate-700 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handlePublishProduct}
                disabled={isPublishing}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors shadow-lg flex items-center space-x-2 rounded-lg cursor-pointer"
              >
                {isPublishing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>PUBLISHING TO API...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>PUBLISH PRODUCT TO CATALOG</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
