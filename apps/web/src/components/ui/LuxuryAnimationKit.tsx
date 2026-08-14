"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  fadeInUpVariants,
  staggerContainerVariants,
  luxuryHoverVariants,
} from "../../lib/animations";

export function AnimatedPageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={fadeInUpVariants}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export function AnimatedStaggerGroup({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={staggerContainerVariants}
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {children}
    </motion.div>
  );
}

export function FramerButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <motion.button
      variants={luxuryHoverVariants}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
      className={`px-6 py-3.5 bg-[#D4AF37] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-md ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function SkeletonCard() {
  return (
    <div className="p-6 bg-white border border-[#D4AF37]/30 rounded-3xl space-y-4 shadow-sm animate-pulse">
      <div className="h-40 bg-slate-200 rounded-2xl w-full" />
      <div className="h-4 bg-slate-200 rounded w-3/4" />
      <div className="h-3 bg-slate-200 rounded w-1/2" />
      <div className="h-8 bg-slate-200 rounded-xl w-full pt-2" />
    </div>
  );
}
