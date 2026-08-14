"use client";

import React, { useState, useEffect } from "react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ShoppingBag, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="container mx-auto px-4 py-12 sm:px-8">
      {/* Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-12">
        <div className="inline-flex items-center space-x-2 bg-amber-400 text-black px-3 py-1 text-[10px] font-bold uppercase tracking-luxury">
          <Heart className="h-3.5 w-3.5 fill-black" />
          <span>SAVED PIECES</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-tight">
          YOUR WISHLIST ({items.length})
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-xl font-light">
          Keep track of your favorite runway silhouettes, capsule drops, and luxury accessories.
        </p>
      </div>

      {items.length > 0 ? (
        <div className="space-y-8">
          {/* Action Header Bar */}
          <div className="flex justify-between items-center border-b border-border pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {items.length} Saved Items
            </span>
            <button
              onClick={clearWishlist}
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-red-500 transition-colors flex items-center space-x-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear All</span>
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex flex-col bg-background border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-[3/4] w-full bg-secondary overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />

                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-background/90 text-foreground shadow-md hover:bg-red-500 hover:text-white transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400 block">
                        {item.brand}
                      </span>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground line-clamp-1">
                        {item.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs font-bold mt-1">
                        <span className="text-foreground">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                        {item.originalPrice && (
                          <span className="text-muted-foreground line-through text-[11px] font-normal">
                            ₹{item.originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>

                    <Link
                      href={`/product/${item.slug}`}
                      className="w-full bg-primary text-primary-foreground py-2.5 text-xs font-bold uppercase tracking-widest text-center hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>View Details</span>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 space-y-6 max-w-md mx-auto">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary mx-auto border border-border">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold uppercase tracking-tight">
              YOUR WISHLIST IS EMPTY
            </h2>
            <p className="text-xs text-muted-foreground font-light leading-relaxed">
              Explore our new arrivals and save items to your personal luxury archive.
            </p>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-8 py-3.5 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            <span>EXPLORE COLLECTIONS</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
