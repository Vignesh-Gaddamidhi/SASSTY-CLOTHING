"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface SwipeableProductProps {
  id: string;
  title: string;
  category: string;
  basePrice: number;
  originalPrice?: number;
  images: string[];
  gsmWeight?: number;
  fabricDetails?: string;
}

export function SwipeableProductCard({
  id,
  title,
  category,
  basePrice,
  originalPrice,
  images,
  gsmWeight,
  fabricDetails,
}: SwipeableProductProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const triggerHaptic = () => {
    try {
      if (typeof window !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(10);
      }
    } catch {}
  };

  const handleDragEnd = (_: any, info: any) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold && currentIndex < images.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      triggerHaptic();
    } else if (info.offset.x > swipeThreshold && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      triggerHaptic();
    }
  };

  return (
    <div className="group bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between select-none font-sans">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary touch-pan-y">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex] || images[0]}
              alt={title}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.8 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full object-cover pointer-events-none"
            />
          </AnimatePresence>
        </motion.div>

        {gsmWeight && (
          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-amber-400 text-[10px] font-bold uppercase tracking-wider font-mono px-2.5 py-1 rounded-full border border-amber-500/30">
            {gsmWeight} GSM
          </div>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center space-x-1.5 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                  triggerHaptic();
                }}
                className={`h-1.5 rounded-full transition-all ${
                  currentIndex === idx ? "w-5 bg-amber-400" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block font-bold">
            {category}
          </span>
          <h3 className="font-serif text-base font-bold uppercase tracking-luxury text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
            {title}
          </h3>
          {fabricDetails && (
            <p className="text-[11px] text-muted-foreground line-clamp-1 font-sans">
              {fabricDetails}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-border/60 flex items-center justify-between font-mono">
          <div className="space-y-0.5">
            <span className="text-amber-600 dark:text-amber-400 font-bold text-sm block">
              ₹{basePrice.toLocaleString("en-IN")}
            </span>
            {originalPrice && (
              <span className="line-through text-muted-foreground text-[10px]">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <Link
            href={`/product/${id}`}
            className="bg-primary text-primary-foreground px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1 hover:opacity-90 transition-opacity font-sans shadow-sm"
          >
            <span>Shop</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
