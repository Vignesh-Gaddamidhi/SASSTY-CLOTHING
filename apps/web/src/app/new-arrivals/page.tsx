"use client";

import React, { useState, useEffect } from "react";
import { ProductCard, Product } from "@/components/product-card";
import { Loader2, Sparkles } from "lucide-react";

const INITIAL_MENS_NEW_ARRIVALS: Product[] = [
  {
    id: "new-1",
    title: "Heavyweight 320 GSM Drop-Shoulder Tee",
    slug: "heavyweight-320gsm-drop-shoulder-tee",
    brand: "SASSTY STREET",
    category: "Drop Shoulder Tees",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "new-2",
    title: "US Polo Assn Slim Fit Oxford Cotton Shirt",
    slug: "us-polo-assn-slim-fit-oxford-cotton-shirt",
    brand: "US POLO ASSN",
    category: "Shirts",
    price: 2799,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "new-3",
    title: "Urban Baggie Fit Multi-Pocket Cargo Pants",
    slug: "urban-baggie-fit-multi-pocket-cargo-pants",
    brand: "SASSTY STREET",
    category: "Baggie Pants",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "new-4",
    title: "Tailored Straight Fit Chino Trousers",
    slug: "tailored-straight-fit-chino-trousers",
    brand: "ATELIER SASSTY",
    category: "Straight Fit Pants",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop",
  },
];

export default function NewArrivalsPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_MENS_NEW_ARRIVALS);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchNewArrivals() {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setProducts(json.data);
        }
      } catch (err) {
        console.error("Fetch new arrivals error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNewArrivals();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="border-b border-[#D4AF37]/30 pb-5">
          <div className="flex items-center space-x-2 text-[#D4AF37] font-mono text-xs font-bold uppercase mb-1">
            <Sparkles className="h-4 w-4" />
            <span>EXCLUSIVE SEASONAL DROPS</span>
          </div>
          <h1 className="text-3xl font-serif font-bold uppercase tracking-tight text-slate-900">
            NEW MENSWEAR ARRIVALS ({products.length})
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
