"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, X, Sparkles, Loader2, ArrowRight } from "lucide-react";

interface SimilarItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  basePrice: number;
  imageUrl: string;
  similarityScore: number;
  matchedAttributes: {
    primaryColor: string;
    silhouette: string;
    fabricTexture: string;
  };
}

export default function VisualSearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SimilarItem[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreviewImage(base64);
        executeVisualMatch(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const executeVisualMatch = async (dataUri: string) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/search/visual-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          imageDataUri: dataUri,
          limit: 4,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setResults(json.data.results || []);
      }
    } catch (err) {
      console.error("Visual search error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center space-x-1.5 border border-border/60 rounded-xl bg-secondary/30 hover:bg-secondary text-xs font-bold uppercase tracking-wider"
        title="Visual Image Search"
      >
        <Camera className="h-4 w-4 text-amber-500" />
        <span className="hidden sm:inline">Visual Match</span>
      </button>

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

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl bg-card text-card-foreground border border-border rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 font-sans max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center space-x-2">
                  <Camera className="h-5 w-5 text-amber-500" />
                  <span className="font-serif text-xl font-bold uppercase tracking-luxury text-foreground">
                    Visual Image Search
                  </span>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-all"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Upload Dropzone */}
              <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center space-y-4 bg-secondary/20 hover:bg-secondary/40 transition-colors relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />

                <Upload className="h-8 w-8 mx-auto text-amber-500" />
                <div className="space-y-1">
                  <p className="font-bold text-xs uppercase tracking-wider text-foreground">
                    Drop a garment photo or click to upload
                  </p>
                  <p className="text-[11px] text-muted-foreground">PNG, JPG, or WEBP up to 10MB</p>
                </div>
              </div>

              {/* Uploaded Preview & Results */}
              {loading ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-3 text-xs font-mono text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
                  <span>Extracting visual features & computing cosine similarity...</span>
                </div>
              ) : (
                results.length > 0 && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-mono border-b border-border pb-2">
                      <Sparkles className="h-4 w-4 text-emerald-500" />
                      <span>Visually Similar Catalog Items ({results.length})</span>
                    </span>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {results.map((item) => (
                        <Link
                          key={item.id}
                          href={`/products/${item.id}`}
                          onClick={() => setIsOpen(false)}
                          className="group bg-card border border-border rounded-2xl p-3 space-y-2 hover:border-amber-500/50 transition-all shadow-sm flex flex-col justify-between"
                        >
                          <div className="aspect-square rounded-xl overflow-hidden bg-secondary relative">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-1.5 right-1.5 bg-emerald-500/90 text-white font-mono font-bold text-[9px] px-2 py-0.5 rounded-full border border-emerald-400">
                              {Math.round(item.similarityScore * 100)}% Match
                            </span>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-muted-foreground uppercase block">
                              {item.category}
                            </span>
                            <h4 className="font-serif font-bold text-xs text-foreground group-hover:text-amber-600 transition-colors line-clamp-1">
                              {item.title}
                            </h4>
                            <span className="font-mono text-amber-600 dark:text-amber-400 font-bold text-xs block">
                              ₹{item.basePrice.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
