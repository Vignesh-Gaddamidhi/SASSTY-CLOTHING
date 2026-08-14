"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Check } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useCartStore } from "@/store/useCartStore";

interface HapticAddToCartProps {
  productId: string;
  title: string;
  price: number;
  size?: string;
  color?: string;
  imageUrl?: string;
  className?: string;
}

export function HapticAddToCartButton({
  productId,
  title,
  price,
  size = "M",
  color = "Obsidian Black",
  imageUrl,
  className = "",
}: HapticAddToCartProps) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleClick = () => {
    try {
      triggerHaptic("success");
    } catch {}

    addItem({
      productId,
      title,
      slug: productId,
      price,
      size,
      color,
      quantity: 1,
      image: imageUrl || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      onClick={handleClick}
      className={`w-full bg-primary text-primary-foreground py-3.5 px-6 rounded-2xl font-bold uppercase text-xs tracking-wider flex items-center justify-center space-x-2 shadow-md transition-all font-sans ${
        added ? "bg-emerald-600 text-white" : ""
      } ${className}`}
    >
      {added ? (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center space-x-1.5"
        >
          <Check className="h-4 w-4" />
          <span>Added to Bag</span>
        </motion.div>
      ) : (
        <div className="flex items-center space-x-2">
          <ShoppingBag className="h-4 w-4 text-amber-400" />
          <span>Add to Bag</span>
        </div>
      )}
    </motion.button>
  );
}
