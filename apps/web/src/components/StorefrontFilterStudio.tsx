"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Check, ArrowUpDown, Filter, Sparkles } from "lucide-react";

interface FacetCountItem {
  value: string;
  label: string;
  count: number;
  isSelected: boolean;
}

interface FacetedData {
  totalMatchingProducts: number;
  facets: {
    categories: FacetCountItem[];
    colors: FacetCountItem[];
    sizes: FacetCountItem[];
    fabrics: FacetCountItem[];
    fitTypes: FacetCountItem[];
    availability: FacetCountItem[];
    priceRanges: FacetCountItem[];
  };
}

export default function StorefrontFilterStudio({ categorySlug }: { categorySlug?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<FacetedData | null>(null);
  const [loading, setLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const activeSort = searchParams.get("sort") || "RELEVANCE";
  const activeColors = searchParams.getAll("color");
  const activeSizes = searchParams.getAll("size");
  const activeInStock = searchParams.get("inStock") === "true";

  const fetchFacets = async () => {
    setLoading(true);
    try {
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001";
      const res = await fetch(`${apiHost}/api/search/facets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          categorySlug,
          colors: activeColors,
          sizes: activeSizes,
          inStockOnly: activeInStock,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Fetch storefront facets error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isMounted) {
      fetchFacets();
    }
  }, [isMounted, searchParams.toString()]);

  const updateQueryParams = (key: string, values: string[], append = false) => {
    const params = new URLSearchParams(searchParams.toString());

    if (!append) {
      params.delete(key);
      values.forEach((v) => params.append(key, v));
    } else {
      const existing = params.getAll(key);
      if (existing.includes(values[0])) {
        const filtered = existing.filter((v) => v !== values[0]);
        params.delete(key);
        filtered.forEach((v) => params.append(key, v));
      } else {
        params.append(key, values[0]);
      }
    }

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleSortChange = (newSort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", newSort);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleToggleInStock = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (activeInStock) {
      params.delete("inStock");
    } else {
      params.set("inStock", "true");
    }
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleClearAll = () => {
    router.push("?", { scroll: false });
  };

  const activeFilterCount = activeColors.length + activeSizes.length + (activeInStock ? 1 : 0);

  if (!isMounted) {
    return (
      <div className="w-full font-sans py-4 border-b border-border flex items-center justify-between">
        <div className="h-8 bg-secondary/50 rounded-xl w-32 animate-pulse" />
        <div className="h-8 bg-secondary/50 rounded-xl w-40 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="w-full font-sans">
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-border">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-secondary/40 hover:bg-secondary border border-border rounded-xl text-xs font-bold uppercase tracking-wider text-foreground transition-all"
        >
          <SlidersHorizontal className="h-4 w-4 text-amber-500" />
          <span>Filter Catalog</span>
          {activeFilterCount > 0 && (
            <span className="bg-amber-500 text-black px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="flex items-center space-x-2 text-xs font-mono">
          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-muted-foreground uppercase hidden sm:inline">Sort By:</span>
          <select
            value={activeSort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="bg-card border border-border rounded-xl px-3 py-1.5 text-foreground text-xs font-bold focus:outline-none"
          >
            <option value="RELEVANCE">Featured & Relevance</option>
            <option value="PRICE_ASC">Price: Low to High</option>
            <option value="PRICE_DESC">Price: High to Low</option>
          </select>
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
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-card text-card-foreground border-l border-border shadow-2xl flex flex-col justify-between"
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-amber-500" />
                  <span className="font-serif text-lg font-bold uppercase tracking-luxury text-foreground">
                    Filter Criteria
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {activeFilterCount > 0 && (
                    <button
                      onClick={handleClearAll}
                      className="text-[11px] font-mono font-bold uppercase text-red-500 hover:underline px-2 py-1"
                    >
                      Clear All
                    </button>
                  )}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-all"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs font-sans">
                <div className="p-4 bg-secondary/30 border border-border rounded-2xl flex items-center justify-between">
                  <span className="font-bold text-foreground">In-Stock Only</span>
                  <input
                    type="checkbox"
                    checked={activeInStock}
                    onChange={handleToggleInStock}
                    className="accent-amber-500 h-4 w-4 cursor-pointer"
                  />
                </div>

                {data?.facets?.colors && data.facets.colors.length > 0 && (
                  <div className="space-y-3">
                    <span className="font-bold uppercase tracking-wider text-muted-foreground block text-[11px]">
                      Color Swatches
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {data.facets.colors.map((c) => (
                        <button
                          key={c.value}
                          onClick={() => updateQueryParams("color", [c.value], true)}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
                            activeColors.includes(c.value)
                              ? "bg-amber-500 text-black border-amber-500"
                              : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                          }`}
                        >
                          {activeColors.includes(c.value) && <Check className="h-3 w-3" />}
                          <span>{c.label}</span>
                          <span className="opacity-60 text-[10px] font-mono">({c.count})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {data?.facets?.sizes && data.facets.sizes.length > 0 && (
                  <div className="space-y-3 border-t border-border/60 pt-4">
                    <span className="font-bold uppercase tracking-wider text-muted-foreground block text-[11px]">
                      Available Sizes
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {data.facets.sizes.map((s) => (
                        <button
                          key={s.value}
                          onClick={() => updateQueryParams("size", [s.value], true)}
                          className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition-all flex items-center space-x-1.5 ${
                            activeSizes.includes(s.value)
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                          }`}
                        >
                          <span>{s.label}</span>
                          <span className="opacity-60 text-[10px]">({s.count})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-border bg-secondary/30">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs shadow-md hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                >
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Show {data?.totalMatchingProducts || 0} Matching Products</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
