"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, ArrowRight, Plus, Minus, Lock } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "../store/useCartStore";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal } = useCartStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const subtotal = isMounted ? getSubtotal() : 0;
  const itemCount = isMounted ? items.reduce((acc, item) => acc + item.quantity, 0) : 0;

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-background border-l border-border shadow-2xl flex flex-col justify-between"
            >
              <div className="p-6 border-b border-border space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-bold uppercase tracking-widest text-foreground font-mono">
                      YOUR SHOPPING BAG ({itemCount})
                    </span>
                  </div>
                  <button
                    onClick={closeCart}
                    className="p-2 hover:bg-secondary rounded-full transition-colors text-foreground"
                    aria-label="Close cart"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto stroke-1" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Your bag is empty
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Explore our luxury catalog and find your next staple.
                      </p>
                    </div>
                    <Link
                      href="/search"
                      onClick={closeCart}
                      className="inline-block bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-6 py-3 border border-border hover:bg-secondary hover:text-foreground transition-all rounded-xl shadow-sm"
                    >
                      Shop Collections
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4 divide-y divide-border/60">
                    {items.map((item) => (
                      <div
                        key={`${item.id}-${item.size}-${item.color}`}
                        className="pt-4 first:pt-0 flex space-x-4"
                      >
                        <img
                          src={
                            item.image ||
                            "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=400&auto=format&fit=crop"
                          }
                          alt={item.title}
                          className="h-20 w-16 object-cover object-center bg-secondary flex-shrink-0 rounded-lg border border-border"
                        />
                        <div className="flex-1 space-y-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground truncate pr-2 font-serif">
                              {item.title}
                            </h4>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-muted-foreground hover:text-destructive transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="text-[10px] font-semibold text-muted-foreground uppercase font-mono">
                            Size: {item.size} | Color: {item.color}
                          </p>

                          <div className="flex justify-between items-center pt-2">
                            <div className="flex items-center border border-border rounded-lg overflow-hidden">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, Math.max(1, item.quantity - 1))
                                }
                                className="p-1 hover:bg-secondary text-foreground transition-colors"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2 text-xs font-mono font-bold text-foreground">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 hover:bg-secondary text-foreground transition-colors"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-xs font-mono font-bold text-foreground">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 border-t border-border bg-secondary/30 space-y-4 font-mono">
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold uppercase">
                        Calculated at Checkout
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold text-foreground pt-1 border-t border-border/40">
                      <span>Subtotal</span>
                      <span className="text-base font-bold">
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="w-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest py-3.5 px-4 flex items-center justify-center space-x-2 hover:bg-amber-600 hover:text-white transition-all shadow-lg rounded-xl font-sans"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Proceed To Secure Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
