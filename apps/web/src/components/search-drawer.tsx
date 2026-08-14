"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp, Clock, ArrowRight, Sparkles, ShoppingBag } from "lucide-react";
import VoiceSearchButton from "./VoiceSearchButton";

interface ProductPreview {
  id: string;
  title: string;
  slug: string;
  category: string;
  basePrice: number;
  imageUrl: string;
  gsmWeight?: number;
}

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDrawer({ isOpen, onClose }: SearchDrawerProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [trendingQueries, setTrendingQueries] = useState<string[]>([]);
  const [productPreviews, setProductPreviews] = useState<ProductPreview[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sassty_recent_searches");
      if (saved) {
        setRecentSearches(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("LocalStorage access error:", e);
    }
  }, []);

  const saveRecentSearch = (term: string) => {
    if (!term.trim()) return;
    try {
      const updated = Array.from(new Set([term.trim(), ...recentSearches])).slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("sassty_recent_searches", JSON.stringify(updated));
    } catch (e) {
      console.warn("LocalStorage save error:", e);
    }
  };

  const removeRecentSearch = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recentSearches.filter((s) => s !== term);
    setRecentSearches(updated);
    try {
      localStorage.setItem("sassty_recent_searches", JSON.stringify(updated));
    } catch (err) {}
  };

  useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001";
        const res = await fetch(
          `${apiHost}/api/search/autocomplete?q=${encodeURIComponent(query)}`
        );
        const json = await res.json();
        if (json.success && json.data) {
          setTrendingQueries(json.data.trendingQueries || []);
          setProductPreviews(json.data.productPreviews || []);
        } else {
          setFallbackPreviews();
        }
      } catch (err) {
        console.error("Autocomplete fetch error:", err);
        setFallbackPreviews();
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(handler);
  }, [query]);

  const setFallbackPreviews = () => {
    setTrendingQueries([
      "320 GSM Heavyweight Tee",
      "French Linen Resort Shirt",
      "Japanese Selvedge Denim",
      "400 GSM Fleece Hoodie",
    ]);
    setProductPreviews([
      {
        id: "p1",
        title: "Heavyweight 320 GSM Drop-Shoulder Tee",
        slug: "heavyweight-320gsm-drop-shoulder-tee",
        category: "Oversized Tees",
        basePrice: 1499,
        imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80",
        gsmWeight: 320,
      },
    ]);
  };

  const handleSearchSubmit = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    saveRecentSearch(searchTerm);
    onClose();
    router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed top-0 left-0 right-0 z-50 bg-background text-foreground border-b border-border shadow-2xl p-6 lg:p-8 max-h-[85vh] overflow-y-auto font-sans"
          >
            <div className="container mx-auto max-w-5xl space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                <div className="flex-1 flex items-center space-x-3 bg-secondary/50 border border-border/80 rounded-2xl px-4 py-3">
                  <Search className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit(query)}
                    placeholder="Search or tap mic to speak command..."
                    autoFocus
                    className="w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm sm:text-base font-medium"
                  />

                  <VoiceSearchButton
                    onTranscript={(spokenText) => {
                      setQuery(spokenText);
                    }}
                  />

                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      className="p-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <button
                  onClick={onClose}
                  className="p-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-2xl transition-all"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                <div className="md:col-span-5 space-y-6">
                  {recentSearches.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1 font-mono">
                        <Clock className="h-3.5 w-3.5" />
                        <span>Recent Searches</span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term) => (
                          <div
                            key={term}
                            onClick={() => handleSearchSubmit(term)}
                            className="group bg-secondary/40 border border-border/60 hover:border-amber-500/50 px-3 py-1.5 rounded-xl text-xs font-medium text-foreground cursor-pointer flex items-center space-x-2 transition-all"
                          >
                            <span>{term}</span>
                            <button
                              onClick={(e) => removeRecentSearch(term, e)}
                              className="text-muted-foreground hover:text-red-500 transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 flex items-center gap-1 font-mono">
                      <TrendingUp className="h-3.5 w-3.5" />
                      <span>Trending Apparel Searches</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {trendingQueries.map((t) => (
                        <button
                          key={t}
                          onClick={() => handleSearchSubmit(t)}
                          className="bg-card border border-border hover:bg-secondary px-3 py-1.5 rounded-xl text-xs font-bold text-foreground transition-all flex items-center space-x-1.5"
                        >
                          <Sparkles className="h-3 w-3 text-amber-500" />
                          <span>{t}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-4 border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-8">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1 font-mono">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Live Catalog Previews ({productPreviews.length})</span>
                    </span>

                    {query && (
                      <button
                        onClick={() => handleSearchSubmit(query)}
                        className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1 hover:underline font-mono"
                      >
                        <span>View All Results</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {productPreviews.map((p) => {
                      const itemSlug = p.slug || p.id;
                      return (
                        <Link
                          key={p.id}
                          href={`/product/${itemSlug}`}
                          onClick={onClose}
                          className="group bg-card border border-border rounded-xl p-3 flex flex-col justify-between hover:border-amber-500/50 transition-all shadow-sm"
                        >
                          <div className="aspect-square rounded-lg overflow-hidden bg-secondary mb-2 relative">
                            <img
                              src={p.imageUrl}
                              alt={p.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {p.gsmWeight && (
                              <span className="absolute top-1.5 left-1.5 bg-black/80 text-amber-400 font-mono font-bold text-[9px] px-2 py-0.5 rounded-full border border-amber-500/30">
                                {p.gsmWeight} GSM
                              </span>
                            )}
                          </div>

                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-muted-foreground block uppercase">
                              {p.category}
                            </span>
                            <h4 className="font-serif font-bold text-xs text-foreground group-hover:text-amber-600 transition-colors line-clamp-1">
                              {p.title}
                            </h4>
                            <span className="font-mono text-amber-600 dark:text-amber-400 font-bold text-xs block">
                              ₹{p.basePrice.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
