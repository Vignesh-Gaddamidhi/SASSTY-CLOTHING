"use client";

import React, { useState, useEffect } from "react";
import { ProductCard } from "@/components/product-card";
import { Loader2, SlidersHorizontal } from "lucide-react";

export default function CollectionsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchCatalog() {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setProducts(json.data);
        }
      } catch (err) {
        console.error("Fetch collections error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCatalog();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="border-b border-[#D4AF37]/30 pb-5">
          <span className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-widest block">
            MENSWEAR MASTER CATALOG
          </span>
          <h1 className="text-3xl font-serif font-bold uppercase tracking-tight text-slate-900">
            ALL MEN'S COLLECTIONS ({products.length})
          </h1>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
