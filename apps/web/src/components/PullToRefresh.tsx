"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { RefreshCw, ArrowDown } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
}

export function PullToRefresh({ onRefresh, children }: PullToRefreshProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);

  const pullThreshold = 80;
  const opacity = useTransform(y, [0, pullThreshold], [0, 1]);
  const rotate = useTransform(y, [0, pullThreshold], [0, 180]);

  const handlePan = (_: any, info: any) => {
    // Only allow pulling down if container is scrolled to top
    const isAtTop = containerRef.current ? containerRef.current.scrollTop === 0 : true;
    if (isAtTop && info.offset.y > 0 && !isRefreshing) {
      y.set(Math.min(info.offset.y * 0.4, pullThreshold + 20));
      if (info.offset.y * 0.4 >= pullThreshold) {
        triggerHaptic("light");
      }
    }
  };

  const handlePanEnd = async () => {
    if (y.get() >= pullThreshold && !isRefreshing) {
      setIsRefreshing(true);
      triggerHaptic("medium");
      y.set(pullThreshold);

      try {
        await onRefresh();
        triggerHaptic("success");
      } catch (err) {
        triggerHaptic("error");
      } finally {
        setIsRefreshing(false);
        y.set(0);
      }
    } else {
      y.set(0);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full overflow-y-auto min-h-screen">
      {/* Pull Indicator Pill */}
      <motion.div
        style={{ opacity, y }}
        className="absolute top-2 left-0 right-0 z-30 flex items-center justify-center pointer-events-none"
      >
        <div className="bg-card border border-amber-500/40 px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 text-xs font-mono font-bold text-foreground">
          <motion.div style={{ rotate }}>
            <RefreshCw className={`h-4 w-4 text-amber-500 ${isRefreshing ? "animate-spin" : ""}`} />
          </motion.div>
          <span>{isRefreshing ? "Refreshing Catalog..." : "Pull to refresh"}</span>
        </div>
      </motion.div>

      {/* Main Touch Canvas */}
      <motion.div
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        style={{ y }}
        transition={{ type: "spring", damping: 20, stiffness: 200 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
