"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  DollarSign,
  Tag,
  Ruler,
  Globe,
  Check,
  Save,
  ArrowLeft,
  Loader2,
  AlertCircle,
  ImageIcon,
} from "lucide-react";
import Link from "next/link";
import { MediaUploader } from "@/components/MediaUploader";

type TabType = "general" | "pricing" | "specs" | "organization" | "media";

export default function ProductMasterCreatePage() {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    // General
    title: "",
    slug: "",
    masterSku: "",
    description: "",
    status: "PUBLISHED" as "DRAFT" | "PUBLISHED" | "ARCHIVED",

    // Pricing & Tax
    basePrice: "2499",
    comparePrice: "2999",
    costPerItem: "1000",
    taxRate: "18", // 18% GST

    // Apparel Specs
    fabricComposition: "100% Combed French Terry Cotton",
    fitType: "Tailored Drop Shoulder Street Fit",
    gsmWeight: "320",
    countryOfOrigin: "India",

    // Organization
    brandId: "ATELIER SASSTY",
    categoryId: "Drop Shoulder Tees",

    // Media
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80"],
  });

  // Handle Title changes and auto-slugify
  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const generatedSku = `SST-${title
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 6)}-2026`;

    setFormData((prev) => ({
      ...prev,
      title,
      slug: prev.slug || slug,
      masterSku: prev.masterSku || generatedSku,
    }));
  };

  const handleSaveProductMaster = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setErrorMsg("Product Title is required.");
      setActiveTab("general");
      return;
    }

    setIsSaving(true);
    setErrorMsg("");

    try {
      const payload = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        masterSku: formData.masterSku.trim(),
        sku: formData.masterSku.trim(),
        brand: formData.brandId,
        category: formData.categoryId,
        basePrice: parseFloat(formData.basePrice) || 1999,
        price: parseFloat(formData.basePrice) || 1999,
        comparePrice: parseFloat(formData.comparePrice) || 2499,
        costPerItem: parseFloat(formData.costPerItem) || 800,
        taxRate: parseFloat(formData.taxRate) || 18,
        fabricComposition: formData.fabricComposition,
        fitType: formData.fitType,
        gsmWeight: formData.gsmWeight,
        countryOfOrigin: formData.countryOfOrigin,
        description:
          formData.description || "Premium high-density fabric crafted for SASSTY MENSWEAR.",
        image: formData.images[0],
        images: formData.images,
        status: formData.status,
      };

      const res = await fetch("http://localhost:4001/api/catalog/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to create product master.");
      }

      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 4000);
    } catch (err: any) {
      console.error("Product save error:", err);
      setErrorMsg(err.message || "Failed to submit product master to API.");
    } finally {
      setIsSaving(false);
    }
  };

  // Profit Margin Calculation
  const price = parseFloat(formData.basePrice) || 0;
  const cost = parseFloat(formData.costPerItem) || 0;
  const profit = Math.max(0, price - cost);
  const margin = price > 0 ? ((profit / price) * 100).toFixed(1) : "0";

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-6 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
              GARMENT CATALOG ONBOARDING
            </span>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              CREATE MASTER PRODUCT
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-slate-800 px-3 py-1.5 border border-slate-700 rounded-full">
              Status: {formData.status}
            </span>
            <button
              onClick={handleSaveProductMaster}
              disabled={isSaving}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{isSaving ? "SAVING..." : "SAVE PRODUCT MASTER"}</span>
            </button>
          </div>
        </div>

        {isSuccess && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
            <Check className="h-4 w-4" />
            <span>Product Master saved successfully & live on Storefront Port 3000!</span>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Multi-Tab Selector */}
        <div className="flex flex-wrap border-b border-slate-700/60 text-xs font-mono font-bold uppercase tracking-wider gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("general")}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all rounded-t-lg ${
              activeTab === "general"
                ? "border-indigo-500 text-indigo-400 bg-[#1e293b]"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <Package className="h-4 w-4" />
            <span>1. General Info</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pricing")}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all rounded-t-lg ${
              activeTab === "pricing"
                ? "border-indigo-500 text-indigo-400 bg-[#1e293b]"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <DollarSign className="h-4 w-4" />
            <span>2. Pricing & GST</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("specs")}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all rounded-t-lg ${
              activeTab === "specs"
                ? "border-indigo-500 text-indigo-400 bg-[#1e293b]"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <Ruler className="h-4 w-4" />
            <span>3. Apparel Specs</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("organization")}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all rounded-t-lg ${
              activeTab === "organization"
                ? "border-indigo-500 text-indigo-400 bg-[#1e293b]"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <Tag className="h-4 w-4" />
            <span>4. Organization</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("media")}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all rounded-t-lg ${
              activeTab === "media"
                ? "border-indigo-500 text-indigo-400 bg-[#1e293b]"
                : "border-transparent text-slate-400 hover:text-white"
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>5. Media Gallery</span>
          </button>
        </div>

        {/* Tab Content Panels */}
        <div className="border border-slate-700/60 p-8 bg-[#1e293b] shadow-md rounded-2xl">
          <AnimatePresence mode="wait">
            {/* TAB 1: GENERAL INFO */}
            {activeTab === "general" && (
              <motion.div
                key="general"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 text-xs font-mono"
              >
                <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
                  General Garment Master Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Product Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="e.g. 320 GSM French Terry Drop Shoulder Tee"
                      required
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg font-sans text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="320-gsm-french-terry-drop-shoulder-tee"
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-indigo-300 focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Master SKU *
                    </label>
                    <input
                      type="text"
                      value={formData.masterSku}
                      onChange={(e) => setFormData({ ...formData, masterSku: e.target.value })}
                      placeholder="SST-TEE-2026"
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-amber-400 focus:outline-none focus:border-indigo-500 rounded-lg uppercase"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Editorial Description
                    </label>
                    <textarea
                      rows={5}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe garment silhouette, tailoring details, and seasonal runway notes..."
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg resize-none font-sans text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Publication Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
                    >
                      <option value="PUBLISHED">PUBLISHED (Active on Storefront)</option>
                      <option value="DRAFT">DRAFT (Unpublished)</option>
                      <option value="ARCHIVED">ARCHIVED (Discontinued)</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: PRICING & TAXES */}
            {activeTab === "pricing" && (
              <motion.div
                key="pricing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 text-xs font-mono"
              >
                <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
                  Pricing, GST Taxes & COGS Margin Analysis
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Base Retail Price (₹) *
                    </label>
                    <input
                      type="number"
                      value={formData.basePrice}
                      onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-emerald-400 text-sm focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Original Compare-at Price (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.comparePrice}
                      onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-slate-300 focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Cost Per Item (COGS ₹)
                    </label>
                    <input
                      type="number"
                      value={formData.costPerItem}
                      onChange={(e) => setFormData({ ...formData, costPerItem: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Applied GST Tax Rate (%)
                    </label>
                    <select
                      value={formData.taxRate}
                      onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
                    >
                      <option value="5">5% GST (Apparel under ₹1,000)</option>
                      <option value="12">12% GST (Standard Apparel)</option>
                      <option value="18">18% GST (Luxury & Tailored Goods)</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                  <span className="font-bold uppercase tracking-wider text-indigo-400 text-[10px] block">
                    UNIT PROFIT MARGIN ANALYSIS
                  </span>
                  <p className="text-slate-300">
                    Estimated Gross Profit per Unit:{" "}
                    <strong className="text-white">₹{profit.toLocaleString("en-IN")}</strong> |
                    Gross Margin: <strong className="text-emerald-400">{margin}%</strong>
                  </p>
                </div>
              </motion.div>
            )}

            {/* TAB 3: APPAREL SPECS */}
            {activeTab === "specs" && (
              <motion.div
                key="specs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 text-xs font-mono"
              >
                <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
                  Apparel Fabric & Technical Specifications
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Fabric Composition
                    </label>
                    <input
                      type="text"
                      value={formData.fabricComposition}
                      onChange={(e) =>
                        setFormData({ ...formData, fabricComposition: e.target.value })
                      }
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Silhouette / Fit Type
                    </label>
                    <input
                      type="text"
                      value={formData.fitType}
                      onChange={(e) => setFormData({ ...formData, fitType: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Fabric Weight (GSM)
                    </label>
                    <input
                      type="number"
                      value={formData.gsmWeight}
                      onChange={(e) => setFormData({ ...formData, gsmWeight: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Country of Origin
                    </label>
                    <input
                      type="text"
                      value={formData.countryOfOrigin}
                      onChange={(e) =>
                        setFormData({ ...formData, countryOfOrigin: e.target.value })
                      }
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg font-sans"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: ORGANIZATION */}
            {activeTab === "organization" && (
              <motion.div
                key="organization"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 text-xs font-mono"
              >
                <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
                  Brand & Category Taxonomy
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Brand House
                    </label>
                    <select
                      value={formData.brandId}
                      onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
                    >
                      <option value="ATELIER SASSTY">ATELIER SASSTY</option>
                      <option value="SASSTY STREET">SASSTY STREET</option>
                      <option value="US POLO ASSN">US POLO ASSN</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400">
                      Primary Category
                    </label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
                    >
                      <option value="Drop Shoulder Tees">Drop Shoulder Tees</option>
                      <option value="Shirts">Shirts & Polos</option>
                      <option value="Cargo & Pants">Cargo & Pants</option>
                      <option value="Hoodies & Jackets">Hoodies & Outerwear</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 5: MEDIA GALLERY */}
            {activeTab === "media" && (
              <motion.div
                key="media"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 text-xs font-mono"
              >
                <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-slate-700/60 pb-3 text-white">
                  High-Resolution Product Media Gallery
                </h2>

                <MediaUploader
                  initialImages={formData.images}
                  onChange={(updatedImages) => setFormData({ ...formData, images: updatedImages })}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
