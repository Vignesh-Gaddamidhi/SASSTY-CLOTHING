"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Boxes, Globe, Languages, Zap } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "3D Garment Studio", href: "/3d-viewer", icon: Boxes },
    { label: "Multi-Currency & Forex", href: "/currency", icon: Globe },
    { label: "i18n Localization", href: "/i18n", icon: Languages },
    { label: "UX Polish Studio", href: "/ux-polish", icon: Zap },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="p-2.5 bg-gradient-to-tr from-[#D4AF37] via-amber-300 to-amber-100 rounded-xl text-slate-950 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <Sparkles className="h-5 w-5 font-bold" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 block font-serif">
              SASSTY
            </span>
            <span className="text-[9px] text-[#D4AF37] font-mono tracking-widest block font-bold uppercase -mt-1">
              LUXURY COUTURE
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
                  isActive
                    ? "bg-[#D4AF37] text-slate-950 shadow-md"
                    : "text-slate-700 hover:text-slate-950 hover:bg-[#D4AF37]/10"
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
