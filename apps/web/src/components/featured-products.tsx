"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Loader2, ShoppingBag, Eye } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export function FeaturedProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { addItem } = useCartStore();

  const fetchMensProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setProducts(json.data);
      }
    } catch (err) {
      console.error("Fetch men's products error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMensProducts();
  }, []);

  return (
    <section className="py-12 bg-white text-slate-900 font-sans">
      <div className="container mx-auto px-4 max-w-6xl space-y-6">
        <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-4">
          <div>
            <span className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-widest block">
              MENSWEAR HIGHLIGHTS
            </span>
            <h2 className="text-2xl font-bold uppercase font-serif tracking-tight">
              Men's Master Products
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500">
            {products.length} Unique Items
          </span>
        </div>

        {loading ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#D4AF37]" />
          </div>
        ) : products.length === 0 ? (
          <div className="py-12 text-center text-xs font-mono text-slate-500">
            No products currently in catalog. Import items via Merchant Admin (Port 3001).
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((prod) => {
              const imgSrc =
                prod.image || prod.imageUrl || (Array.isArray(prod.images) ? prod.images[0] : null);

              return (
                <div
                  key={prod.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    {/* Clickable Image -> Dynamic Product Page */}
                    <Link
                      href={`/product/${prod.id}`}
                      className="block relative overflow-hidden rounded-xl"
                    >
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={prod.title}
                          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 bg-slate-200"
                        />
                      ) : (
                        <div className="h-64 w-full bg-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-400 font-mono">
                          NO IMAGE
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3 py-1.5 bg-white/90 text-slate-950 font-bold text-[10px] uppercase tracking-wider rounded-lg shadow-md flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" /> View Product Details
                        </span>
                      </div>
                    </Link>

                    {/* Clickable Title & Details */}
                    <div className="space-y-1">
                      <span className="text-[10px] text-[#D4AF37] font-mono font-bold block">
                        {prod.brand || "SASSTY MENSWEAR"}
                      </span>
                      <Link href={`/product/${prod.id}`} className="hover:underline">
                        <h3 className="text-sm font-bold font-serif line-clamp-1">{prod.title}</h3>
                      </Link>
                      <div className="text-emerald-600 font-mono font-bold text-sm">
                        ₹{prod.price?.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      addItem({
                        productId: prod.id,
                        title: prod.title,
                        slug: prod.id,
                        price: prod.price,
                        size: "L",
                        color: "Standard",
                        image: imgSrc,
                        quantity: 1,
                      })
                    }
                    className="w-full py-2.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add To Bag</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
