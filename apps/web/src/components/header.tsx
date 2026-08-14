"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  X,
  Heart,
  FileText,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Settings,
  SlidersHorizontal,
  Database,
  Boxes,
  Globe,
  Languages,
  Zap,
} from "lucide-react";
import { SearchDrawer } from "./search-drawer";
import { CartDrawer } from "./cart-drawer";
import NotificationDrawer from "./NotificationDrawer";
import VisualSearchModal from "./VisualSearchModal";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";

export function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const wishlistCount = useWishlistStore((state) => state.items.length);
  const { getItemCount, openCart } = useCartStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cartCount = isMounted ? getItemCount() : 0;

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isSidebarOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Men's Master Collection", href: "/collections/men", highlight: true },
    { label: "Oversized & Drop Shoulder Tees", href: "/collections/tees" },
    { label: "Men's Denim & Cargo Pants", href: "/collections/cargo" },
    { label: "Jackets & Hoodies", href: "/collections/hoodies" },
    { label: "3D Garment Studio", href: "/3d-viewer", icon: Boxes },
    { label: "Multi-Currency & Forex", href: "/currency", icon: Globe },
    { label: "i18n Localization", href: "/i18n", icon: Languages },
    { label: "UX Polish Studio", href: "/ux-polish", icon: Zap },
    { label: "Catalog Search", href: "/search", icon: SlidersHorizontal },
    { label: "Offline Catalog Hub", href: "/offline-catalog", icon: Database },
    { label: "Editorial Journal", href: "/journal", icon: FileText },
    { label: "Outlet & Clearance Sale", href: "/sale", isSale: true },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md font-sans text-slate-900">
        <div className="bg-slate-900 px-4 py-1.5 text-center text-[11px] tracking-widest text-white font-semibold uppercase flex items-center justify-center gap-1.5 font-mono">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Complimentary Express National Wide Shipping Over ₹5,000</span>
        </div>

        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-slate-900 hover:text-[#D4AF37] transition-colors flex items-center space-x-2 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100"
              aria-label="Open Navigation Sidebar"
            >
              <Menu className="h-5 w-5" />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-widest font-mono">
                Menu
              </span>
            </button>

            <VisualSearchModal />
          </div>

          <Link href="/" className="flex items-center space-x-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 uppercase">
              SASSTY CLOTHING
            </span>
          </Link>

          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:text-[#D4AF37] transition-colors text-slate-900"
              aria-label="Search Catalog"
            >
              <Search className="h-5 w-5" />
            </button>

            <NotificationDrawer />

            <Link
              href="/wishlist"
              className="relative p-2 hover:text-[#D4AF37] transition-colors text-slate-900"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {isMounted && wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm font-mono">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="p-2 hover:text-[#D4AF37] transition-colors text-slate-900 hidden sm:block"
              aria-label="Customer Account"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              onClick={openCart}
              className="relative p-2.5 bg-slate-900 text-white hover:bg-slate-800 transition-opacity rounded-xl flex items-center space-x-1.5"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="h-4 w-4" />
              {isMounted && cartCount > 0 && (
                <span className="text-[11px] font-bold font-mono">({cartCount})</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Slide-out Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-full max-w-sm bg-white text-slate-900 border-r border-slate-200 shadow-2xl flex flex-col justify-between font-sans h-screen"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-white flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 uppercase">
                    SASSTY
                  </span>
                  <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30 font-mono">
                    Menswear
                  </span>
                </div>

                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
                  aria-label="Close Navigation Sidebar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Items Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-2 bg-white min-h-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-3 font-mono">
                  Men's Navigation Catalog
                </span>

                {navLinks.map((link) => {
                  const IconComp = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`group flex items-center justify-between p-3.5 rounded-xl transition-all text-xs font-bold uppercase tracking-wider ${
                        link.isSale
                          ? "text-red-600 bg-red-50/50 hover:bg-red-100"
                          : link.highlight
                            ? "text-amber-900 bg-amber-50 border border-amber-200"
                            : "text-slate-800 hover:bg-slate-100"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {IconComp && <IconComp className="h-4 w-4 text-[#D4AF37]" />}
                        <span>{link.label}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
                    </Link>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-slate-200 bg-slate-50 flex-shrink-0 space-y-3 text-xs">
                <Link
                  href="/account/preferences"
                  onClick={() => setIsSidebarOpen(false)}
                  className="w-full bg-slate-900 text-white hover:bg-slate-800 py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 border border-slate-900 transition-all shadow-sm font-mono text-xs"
                >
                  <Settings className="h-4 w-4" />
                  <span>Communication Preferences</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <SearchDrawer isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
}
