"use client";

import React from "react";
import { motion } from "framer-motion";

const BRANDS = [
  { id: "b1", name: "ATELIER SASSTY MENSWEAR" },
  { id: "b2", name: "SASSTY STREET" },
  { id: "b3", name: "VALENTINA MILANO HOMME" },
  { id: "b4", name: "MAISON DE L'AMOUR MENS" },
  { id: "b5", name: "NOMAD TAILORS" },
  { id: "b6", name: "HERITAGE LEATHER CO." },
];

export function BrandCarousel() {
  return (
    <section className="w-full border-y border-slate-200 bg-slate-50 py-10 overflow-hidden font-sans">
      <div className="w-full text-center mb-6">
        <p className="text-xs font-bold tracking-widest uppercase text-slate-500 font-mono">
          FEATURED MENSWEAR DESIGNER HOUSES & PARTNERS
        </p>
      </div>

      <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="flex flex-nowrap space-x-16 sm:space-x-24 pr-16 sm:pr-24"
        >
          {[...BRANDS, ...BRANDS].map((brand, index) => (
            <div
              key={`${brand.id}-${index}`}
              className="flex items-center justify-center whitespace-nowrap text-base sm:text-lg font-serif font-bold tracking-widest text-slate-800 hover:text-[#D4AF37] transition-colors uppercase cursor-pointer"
            >
              {brand.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
