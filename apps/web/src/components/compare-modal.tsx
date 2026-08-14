"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Scale, Star, Trash2, ShoppingBag, Check } from "lucide-react";
import { useCompareStore } from "@/store/useCompareStore";
import Link from "next/link";

export function CompareModal() {
  const { items, isDrawerOpen, closeDrawer, removeItem, clearCompare } = useCompareStore();

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isDrawerOpen]);

  if (!isDrawerOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-6xl bg-background border border-border shadow-2xl p-6 sm:p-8 space-y-6 text-foreground overflow-hidden rounded-2xl"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center space-x-2">
              <Scale className="h-5 w-5 text-amber-500" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold uppercase tracking-wider">
                PRODUCT COMPARISON MATRIX ({items.length}/4)
              </h2>
            </div>
            <div className="flex items-center space-x-4">
              {items.length > 0 && (
                <button
                  onClick={clearCompare}
                  className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-red-500 transition-colors font-mono"
                >
                  Clear Matrix
                </button>
              )}
              <button
                onClick={closeDrawer}
                className="p-2 hover:bg-secondary rounded-full transition-colors text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                No products selected for comparison.
              </p>
              <p className="text-xs text-muted-foreground">
                Click the comparison icon on any product card to compare specs side-by-side.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto font-mono">
              <table className="w-full text-left text-xs border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-4 px-3 w-40 text-muted-foreground font-bold uppercase tracking-wider bg-secondary/30">
                      Product Detail
                    </th>
                    {items.map((item) => (
                      <th key={item.id} className="py-4 px-4 w-60 align-top">
                        <div className="relative space-y-2 font-sans">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="absolute top-0 right-0 p-1 text-muted-foreground hover:text-red-500 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-32 w-24 object-cover object-center bg-secondary border border-border rounded-lg"
                          />
                          <span className="text-[10px] font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400 block font-mono">
                            {item.brand}
                          </span>
                          <h4 className="font-bold uppercase tracking-wider text-foreground line-clamp-1 font-serif">
                            {item.title}
                          </h4>
                          <Link
                            href={`/product/${item.slug || item.id}`}
                            onClick={closeDrawer}
                            className="inline-flex items-center space-x-1 text-[11px] font-bold uppercase text-primary hover:underline pt-1 font-mono"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>View Product</span>
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <td className="py-3 px-3 font-bold uppercase tracking-wider text-muted-foreground bg-secondary/30">
                      Price
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4 font-bold text-sm">
                        ₹{item.price.toLocaleString("en-IN")}
                        {item.originalPrice && (
                          <span className="text-xs text-muted-foreground line-through ml-2 font-normal">
                            ₹{item.originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-3 px-3 font-bold uppercase tracking-wider text-muted-foreground bg-secondary/30">
                      Rating & Reviews
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4">
                        <div className="flex items-center space-x-1 font-bold">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span>{item.rating}</span>
                          <span className="text-muted-foreground font-normal text-[11px]">
                            ({item.reviewsCount} reviews)
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-3 px-3 font-bold uppercase tracking-wider text-muted-foreground bg-secondary/30">
                      Fabric & Weight
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-foreground font-medium font-sans">
                        {item.fabric} {item.gsm ? `(${item.gsm})` : ""}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-3 px-3 font-bold uppercase tracking-wider text-muted-foreground bg-secondary/30">
                      Silhouette / Fit
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-foreground font-medium font-sans">
                        {item.fit}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-3 px-3 font-bold uppercase tracking-wider text-muted-foreground bg-secondary/30">
                      Craftsmanship
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4 text-foreground font-medium font-sans">
                        {item.origin}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-3 px-3 font-bold uppercase tracking-wider text-muted-foreground bg-secondary/30">
                      Availability
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4">
                        {item.inStock ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                            <Check className="h-3.5 w-3.5" /> In Stock
                          </span>
                        ) : (
                          <span className="text-red-500 font-bold">Out of Stock</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
