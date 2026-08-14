"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Ruler } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const convert = (cmVal: number) =>
    unit === "cm" ? `${cmVal} cm` : `${(cmVal / 2.54).toFixed(1)} in`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 font-sans"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-background border border-border p-6 sm:p-8 max-w-2xl w-full rounded-2xl shadow-2xl relative space-y-6 text-foreground overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center space-x-2">
                <Ruler className="h-5 w-5 text-amber-500" />
                <h2 className="font-serif text-xl font-bold uppercase tracking-wider">
                  LUXURY APPAREL SIZE GUIDE
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-secondary rounded-full transition-colors text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground font-medium">
                Measurements reflect body dimensions
              </span>
              <div className="flex border border-border bg-secondary/50 p-1 rounded-xl font-mono">
                <button
                  onClick={() => setUnit("cm")}
                  className={`px-3 py-1 font-bold uppercase transition-colors rounded-lg ${
                    unit === "cm" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  CM
                </button>
                <button
                  onClick={() => setUnit("in")}
                  className={`px-3 py-1 font-bold uppercase transition-colors rounded-lg ${
                    unit === "in" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  INCHES
                </button>
              </div>
            </div>

            <div className="overflow-x-auto font-mono">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-muted-foreground font-bold uppercase tracking-wider">
                    <th className="py-3 px-2">Size</th>
                    <th className="py-3 px-2">Chest</th>
                    <th className="py-3 px-2">Waist</th>
                    <th className="py-3 px-2">Hip</th>
                    <th className="py-3 px-2">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <td className="py-3 px-2 font-bold">XS</td>
                    <td className="py-3 px-2">{convert(88)}</td>
                    <td className="py-3 px-2">{convert(72)}</td>
                    <td className="py-3 px-2">{convert(92)}</td>
                    <td className="py-3 px-2">{convert(42)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold">S</td>
                    <td className="py-3 px-2">{convert(94)}</td>
                    <td className="py-3 px-2">{convert(78)}</td>
                    <td className="py-3 px-2">{convert(98)}</td>
                    <td className="py-3 px-2">{convert(44)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold">M</td>
                    <td className="py-3 px-2">{convert(100)}</td>
                    <td className="py-3 px-2">{convert(84)}</td>
                    <td className="py-3 px-2">{convert(104)}</td>
                    <td className="py-3 px-2">{convert(46)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold">L</td>
                    <td className="py-3 px-2">{convert(108)}</td>
                    <td className="py-3 px-2">{convert(92)}</td>
                    <td className="py-3 px-2">{convert(112)}</td>
                    <td className="py-3 px-2">{convert(48)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold">XL</td>
                    <td className="py-3 px-2">{convert(116)}</td>
                    <td className="py-3 px-2">{convert(100)}</td>
                    <td className="py-3 px-2">{convert(120)}</td>
                    <td className="py-3 px-2">{convert(50)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold">XXL</td>
                    <td className="py-3 px-2">{convert(124)}</td>
                    <td className="py-3 px-2">{convert(108)}</td>
                    <td className="py-3 px-2">{convert(128)}</td>
                    <td className="py-3 px-2">{convert(52)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-primary text-primary-foreground py-3 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity rounded-xl shadow-md font-sans"
            >
              Close Size Guide
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
