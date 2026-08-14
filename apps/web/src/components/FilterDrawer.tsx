"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Check, RotateCcw, ArrowUpDown } from "lucide-react";

interface FacetItem {
  value: string;
  label: string;
  count: number;
  isSelected: boolean;
}

interface FilterFacets {
  categories: FacetItem[];
  colors: FacetItem[];
  sizes: FacetItem[];
  fabrics: FacetItem[];
  fitTypes: FacetItem[];
  availability: FacetItem[];
  priceRanges: FacetItem[];
}

export default function FilterDrawer({
  totalMatches,
}: {
  facets?: FilterFacets;
  totalMatches: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const currentColors = searchParams.getAll("color");
  const currentSizes = searchParams.getAll("size");
  const currentSort = searchParams.get("sort") || "relevance";
  const currentInStock = searchParams.get("inStock") === "true";

  const updateQueryParams = (key: string, values: string[]) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    values.forEach((v) => params.append(key, v));
    router.push(`/search?${params.toString()}`, { scroll: false });
  };

  const toggleColor = (c: string) => {
    const updated = currentColors.includes(c)
      ? currentColors.filter((item) => item !== c)
      : [...currentColors, c];
    updateQueryParams("color", updated);
  };

  const toggleSize = (s: string) => {
    const updated = currentSizes.includes(s)
      ? currentSizes.filter((item) => item !== s)
      : [...currentSizes, s];
    updateQueryParams("size", updated);
  };

  const handleSortChange = (sortVal: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sortVal);
    router.push(`/search?${params.toString()}`, { scroll: false });
  };

  const toggleInStock = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (currentInStock) params.delete("inStock");
    else params.set("inStock", "true");
    router.push(`/search?${params.toString()}`, { scroll: false });
  };

  const handleClearAll = () => {
    router.push("/search");
  };

  const activeFilterCount = currentColors.length + currentSizes.length + (currentInStock ? 1 : 0);

  if (!isMounted) {
    return (
      <div className="flex items-center justify-between p-4 bg-card border border-border/80 rounded-2xl animate-pulse">
        <div className="h-8 bg-secondary w-32 rounded-xl" />
        <div className="h-8 bg-secondary w-40 rounded-xl" />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-border/80 p-4 rounded-2xl shadow-sm font-sans">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2.5 bg-primary text-primary-foreground hover:opacity-90 transition-opacity rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-sm"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter Catalog</span>
            {activeFilterCount > 0 && (
              <span className="ml-1 bg-amber-400 text-black px-2 py-0.5 rounded-full text-[10px] font-mono">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              onClick={handleClearAll}
              className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 uppercase tracking-wider font-mono"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs">
          <span className="text-muted-foreground hidden sm:inline">
            Showing <strong className="text-foreground">{totalMatches}</strong> Items
          </span>

          <div className="flex items-center space-x-2 bg-secondary/40 border border-border/60 rounded-xl px-3 py-1.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <select
              value={currentSort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="bg-transparent text-foreground font-bold outline-none text-xs uppercase"
            >
              <option value="relevance">Relevance</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-card text-card-foreground border-l border-border shadow-2xl flex flex-col justify-between font-sans"
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <SlidersHorizontal className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  <span className="font-serif text-lg font-bold uppercase tracking-luxury text-foreground">
                    Filter & Refine
                  </span>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-all"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs font-sans">
                <div className="p-4 bg-secondary/30 border border-border/60 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="font-bold text-foreground block uppercase">
                      In-Stock Items Only
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Hide sold-out sizes and colors
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={currentInStock}
                    onChange={toggleInStock}
                    className="accent-amber-500 h-4 w-4 cursor-pointer"
                  />
                </div>

                <div className="space-y-3">
                  <span className="font-bold uppercase tracking-wider text-muted-foreground block font-mono text-[10px]">
                    Color Palette
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Obsidian Black",
                      "Sand Beige",
                      "Indigo Blue",
                      "Washed Charcoal",
                      "Vintage Off-White",
                    ].map((c) => {
                      const selected = currentColors.includes(c);
                      return (
                        <button
                          key={c}
                          onClick={() => toggleColor(c)}
                          className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
                            selected
                              ? "bg-amber-500 text-black border-amber-500"
                              : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                          <span>{c}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="font-bold uppercase tracking-wider text-muted-foreground block font-mono text-[10px]">
                    Garment Sizes
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {["S", "M", "L", "XL", "30", "32", "34"].map((s) => {
                      const selected = currentSizes.includes(s);
                      return (
                        <button
                          key={s}
                          onClick={() => toggleSize(s)}
                          className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all font-mono ${
                            selected
                              ? "bg-amber-500 text-black border-amber-500"
                              : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-border bg-secondary/30 flex items-center justify-between gap-4 font-mono">
                <button
                  onClick={handleClearAll}
                  className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  Reset All
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-wider shadow-md hover:opacity-90 font-sans"
                >
                  View {totalMatches} Results
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
