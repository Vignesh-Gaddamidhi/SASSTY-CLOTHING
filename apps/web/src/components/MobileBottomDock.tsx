"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Layers, Heart, User, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export function MobileBottomDock() {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);
  const { getItemCount, openCart } = useCartStore();
  const wishlistCount = useWishlistStore((state) => state.items.length);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cartCount = isMounted ? getItemCount() : 0;

  const triggerMobileHaptic = () => {
    try {
      if (typeof window !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(10);
      }
    } catch {}
  };

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Search", href: "/search", icon: Search },
    { label: "Categories", href: "/collections/women", icon: Layers },
    { label: "Wishlist", href: "/wishlist", icon: Heart, badge: wishlistCount },
    { label: "Profile", href: "/account", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-background/95 backdrop-blur-md border-t border-border/60 px-2 py-2 shadow-2xl font-sans">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const IconComp = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={triggerMobileHaptic}
              className={`relative flex flex-col items-center justify-center space-y-1 p-1.5 transition-all ${
                isActive
                  ? "text-amber-600 dark:text-amber-400 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="relative">
                <IconComp className="h-5 w-5" />
                {isMounted && item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[9px] font-bold font-mono px-1.5 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[9px] uppercase font-mono tracking-wider">{item.label}</span>
              {isActive && (
                <span className="h-1 w-1 rounded-full bg-amber-500 absolute -bottom-1" />
              )}
            </Link>
          );
        })}

        <button
          onClick={() => {
            triggerMobileHaptic();
            openCart();
          }}
          className="relative flex flex-col items-center justify-center space-y-1 p-1.5 text-muted-foreground hover:text-foreground transition-all"
          aria-label="Open Cart Bag"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5 text-amber-500" />
            {isMounted && cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-amber-500 text-black text-[9px] font-bold font-mono px-1.5 py-0.2 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[9px] uppercase font-mono tracking-wider text-amber-600 dark:text-amber-400 font-bold">
            Bag
          </span>
        </button>
      </div>
    </div>
  );
}
