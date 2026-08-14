"use client";

import React, { useState } from "react";
import { Check, Save, ArrowLeft, ShoppingBag, TrendingUp, Search } from "lucide-react";
import Link from "next/link";

interface CatalogProduct {
  id: string;
  title: string;
  brand: string;
  price: number;
  category: string;
  sku: string;
  image: string;
}

const CATALOG_PRODUCT_POOL: CatalogProduct[] = [
  {
    id: "p1",
    title: "Double-Breasted Cashmere Overcoat",
    brand: "ATELIER SASSTY",
    price: 28500,
    category: "Outerwear",
    sku: "SST-DBCO-2026",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "p2",
    title: "Heavyweight 320 GSM Drop-Shoulder Tee",
    brand: "SASSTY STREET",
    price: 4200,
    category: "Tees",
    sku: "SST-TEE-HEAV-2026",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "p3",
    title: "Japanese 14oz Raw Selvedge Denim",
    brand: "NOMAD TAILORS",
    price: 14500,
    category: "Denim",
    sku: "NOM-DEN-14OZ-2026",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "p4",
    title: "Structured Silk Tuxedo Blazer",
    brand: "SASSTY COUTURE",
    price: 22400,
    category: "Suits",
    sku: "SST-TUX-SILK-2026",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "p5",
    title: "Italian Calfskin Leather Chelsea Boots",
    brand: "VALENTINA MILANO",
    price: 18900,
    category: "Footwear",
    sku: "VAL-BOT-BOOT-2026",
    image:
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=400&auto=format&fit=crop",
  },
];

export default function RelatedAndCrossSellAdminPage() {
  const [targetProductId, setTargetProductId] = useState<string>("p1");
  const [pairsWellWith, setPairsWellWith] = useState<string[]>(["p2", "p3"]);
  const [upsellProducts, setUpsellProducts] = useState<string[]>(["p4"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const targetProduct =
    CATALOG_PRODUCT_POOL.find((p) => p.id === targetProductId) || CATALOG_PRODUCT_POOL[0];

  const handleTogglePair = (id: string) => {
    if (pairsWellWith.includes(id)) {
      setPairsWellWith(pairsWellWith.filter((p) => p !== id));
    } else {
      setPairsWellWith([...pairsWellWith, id]);
    }
  };

  const handleToggleUpsell = (id: string) => {
    if (upsellProducts.includes(id)) {
      setUpsellProducts(upsellProducts.filter((p) => p !== id));
    } else {
      setUpsellProducts([...upsellProducts, id]);
    }
  };

  const handleSaveRelationships = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }, 1000);
  };

  const filteredPool = CATALOG_PRODUCT_POOL.filter(
    (p) =>
      p.id !== targetProductId &&
      (p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100">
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
            STOREFRONT MERCHANDISING
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            RELATED & CROSS-SELL MERCHANDISING
          </h1>
        </div>

        <button
          onClick={handleSaveRelationships}
          disabled={isSaving}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? "SAVING..." : "SAVE RECOMMENDATIONS"}</span>
        </button>
      </div>

      {isSaved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>Cross-sell and upsell relationships saved to storefront algorithm!</span>
        </div>
      )}

      {/* Primary Target Product Selector */}
      <div className="border border-slate-700/60 p-6 bg-[#1e293b] space-y-4 shadow-md rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/60 pb-4">
          <div>
            <span className="text-[10px] font-mono text-indigo-400 block">PRIMARY TARGET ITEM</span>
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-white">
              {targetProduct.title}
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">
              {targetProduct.brand} • {targetProduct.category} • ₹
              {targetProduct.price.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <label className="font-bold uppercase tracking-wider text-slate-400">
              Select Garment:
            </label>
            <select
              value={targetProductId}
              onChange={(e) => setTargetProductId(e.target.value)}
              className="bg-[#0f172a] border border-slate-700 p-2.5 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
            >
              {CATALOG_PRODUCT_POOL.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.sku})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Search Input for Available Products */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-white">
          LINK COMPLEMENTARY ITEMS & UPSELLS
        </h2>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search catalog pool..."
            className="w-full bg-[#0f172a] border border-slate-700 pl-9 pr-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
          />
        </div>
      </div>

      {/* Catalog Pool Matrix for Link Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPool.map((product) => {
          const isPaired = pairsWellWith.includes(product.id);
          const isUpsell = upsellProducts.includes(product.id);

          return (
            <div
              key={product.id}
              className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md flex flex-col justify-between space-y-4 hover:border-indigo-500 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-20 w-16 object-cover bg-[#0f172a] border border-slate-700/60 rounded-lg flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-indigo-400 block">
                    {product.brand}
                  </span>
                  <h3 className="font-bold text-xs uppercase tracking-wider text-white line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-400">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              {/* Toggles Bar */}
              <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                <button
                  onClick={() => handleTogglePair(product.id)}
                  className={`flex-1 py-2 px-2 border rounded-lg transition-colors flex items-center justify-center space-x-1 ${
                    isPaired
                      ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                      : "bg-[#0f172a] text-slate-300 border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  <ShoppingBag className="h-3 w-3" />
                  <span>{isPaired ? "PAIRED ✔" : "+ PAIR WITH"}</span>
                </button>

                <button
                  onClick={() => handleToggleUpsell(product.id)}
                  className={`flex-1 py-2 px-2 border rounded-lg transition-colors flex items-center justify-center space-x-1 ${
                    isUpsell
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : "bg-[#0f172a] text-slate-300 border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  <TrendingUp className="h-3 w-3" />
                  <span>{isUpsell ? "UPSELL ✔" : "+ UPSELL"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
