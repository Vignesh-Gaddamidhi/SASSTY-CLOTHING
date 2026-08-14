"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MENS_CATEGORIES = [
  {
    title: "Oversized & Heavyweight Tees",
    subtitle: "320 GSM Drop-Shoulder Streetwear",
    image:
      "https://cpimg.tistatic.com/09902589/b/4/Mens-Printed-Oversized-Drop-Shoulder-T-Shirt..jpg",
    href: "/collections/tees",
    gridClass: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    title: "Men's Tailored Shirts",
    subtitle: "US Polo & Oxford Button-Downs",
    image:
      "https://assets.ajio.com/medias/sys_master/root/20240123/tBGd/65afe1468cdf1e0df5c6ece4/-473Wx593H-410456774-wht-MODEL.jpg",
    href: "/collections/shirts",
    gridClass: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Baggie & Straight Fit Trousers",
    subtitle: "Cargo Pants & Raw Selvedge Denim",
    image:
      "https://cahoot.in/cdn/shop/files/CSMSSCR7358_1_1f1cc583-ccb6-4d54-938a-0f00c0d387e6.jpg?v=1756725498&width=800",
    href: "/collections/bottoms",
    gridClass: "col-span-1 md:col-span-1 row-span-1",
  },
  {
    title: "Men's Hoodies & Outerwear",
    subtitle: "Heavy Fleece & Leather Blazers",
    image:
      "https://image.hm.com/assets/hm/01/30/01301dcd95cec03a4231345e6efcf0e4f0b1abf9.jpg?imwidth=2160",
    href: "/collections/outerwear",
    gridClass: "col-span-1 md:col-span-2 row-span-1",
  },
];

export function CategoryShowcase() {
  return (
    <section className="py-16 bg-white text-slate-900 font-sans w-full">
      <div className="w-full px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-[#D4AF37] font-bold uppercase tracking-widest block">
            CURATED MENSWEAR COLLECTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif uppercase tracking-tight">
            EXPLORE BY MEN'S CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px] w-full">
          {MENS_CATEGORIES.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.href}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200 shadow-md ${cat.gridClass}`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-8 flex flex-col justify-end text-white">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-bold uppercase tracking-wide">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-sans">{cat.subtitle}</p>
                  </div>
                  <div className="p-3 bg-[#D4AF37] text-slate-950 rounded-full transition-transform group-hover:scale-110 shadow-lg">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
