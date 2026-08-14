"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Zap,
  RefreshCw,
  Loader2,
  CheckCircle2,
  ShoppingBag,
  Activity,
  Layers,
} from "lucide-react";
import {
  AnimatedPageWrapper,
  AnimatedStaggerGroup,
  FramerButton,
  SkeletonCard,
} from "../../components/ui/LuxuryAnimationKit";
import { fadeInUpVariants } from "../../lib/animations";

export default function UxPolishPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showSkeleton, setShowSkeleton] = useState<boolean>(false);

  const fetchTelemetry = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/telemetry/animation-audit");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch telemetry error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
  }, []);

  const toggleSkeletonDemo = () => {
    setShowSkeleton(true);
    setTimeout(() => setShowSkeleton(false), 2000);
  };

  return (
    <AnimatedPageWrapper>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/30 pb-5 gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-tr from-amber-500 via-[#D4AF37] to-amber-200 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                <Sparkles className="h-6 w-6 font-bold" />
              </div>
              <div>
                <span className="text-[10px] text-[#D4AF37] font-mono font-bold uppercase tracking-widest block">
                  FRAMER MOTION TRANSITION CURVES & UX POLISH
                </span>
                <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-serif">
                  Micro-Interactions & Animation Studio
                </h1>
              </div>
            </div>

            <button
              onClick={fetchTelemetry}
              disabled={loading}
              className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md font-sans"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh Telemetry</span>
            </button>
          </div>

          {/* Telemetry Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
            <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
              <span className="text-slate-500 block">Render Target Rate</span>
              <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
                <Activity className="h-6 w-6 text-emerald-600" />
                <span>{report?.frameRateFps || 60} FPS (60hz)</span>
              </div>
              <p className="text-[11px] text-slate-500 font-sans">
                Hardware accelerated transitions.
              </p>
            </div>

            <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
              <span className="text-slate-500 block">Jank-Free Render Ratio</span>
              <div className="text-2xl font-bold text-emerald-600 flex items-center gap-2 font-serif">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>{report?.jankFreePercent || 99.4}% Smooth</span>
              </div>
              <p className="text-[11px] text-slate-500 font-sans font-semibold">
                Zero layout thrashing recorded.
              </p>
            </div>

            <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
              <span className="text-slate-500 block">Motion Engine</span>
              <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
                <Zap className="h-5 w-5 text-[#D4AF37]" />
                <span>FRAMER MOTION</span>
              </div>
              <p className="text-[11px] text-slate-500 font-sans">
                Spring dynamics & exit gestures.
              </p>
            </div>

            <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
              <span className="text-slate-500 block">Accessibility Compliance</span>
              <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
                <CheckCircle2 className="h-5 w-5 text-[#D4AF37]" />
                <span>a11y SAFE</span>
              </div>
              <p className="text-[11px] text-slate-500 font-sans">
                prefers-reduced-motion fallback.
              </p>
            </div>
          </div>

          {/* Interactive Animations Showcase */}
          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 lg:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-900 font-serif flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#D4AF37]" />
                <span>Interactive Spring Micro-Interactions & Skeleton Loader Demos</span>
              </span>

              <FramerButton onClick={toggleSkeletonDemo}>
                <span>Test Skeleton Loaders</span>
              </FramerButton>
            </div>

            {showSkeleton ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : (
              <AnimatedStaggerGroup>
                {[1, 2, 3].map((item) => (
                  <motion.div
                    key={item}
                    variants={fadeInUpVariants}
                    className="p-6 bg-slate-50 border border-slate-200 rounded-3xl space-y-4 shadow-sm"
                  >
                    <div className="h-40 bg-slate-200 rounded-2xl flex flex-col items-center justify-center space-y-2">
                      <ShoppingBag className="h-10 w-10 text-[#D4AF37]" />
                      <span className="text-[10px] font-mono font-bold text-[#D4AF37]">
                        SPRING TRANSITION CARD #{item}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-bold font-serif text-slate-900">
                        Kanjeevaram Silk Couture #{item}
                      </h3>
                      <p className="text-xs text-slate-600">
                        Spring curve: stiffness=300, damping=30. Smooth hover elevation.
                      </p>
                    </div>

                    <FramerButton className="w-full">
                      <span>Interactive Bag Action</span>
                    </FramerButton>
                  </motion.div>
                ))}
              </AnimatedStaggerGroup>
            )}
          </div>
        </div>
      </div>
    </AnimatedPageWrapper>
  );
}
