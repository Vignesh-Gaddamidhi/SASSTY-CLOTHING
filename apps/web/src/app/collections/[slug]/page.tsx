"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Loader2, ShoppingBag, Eye, ArrowLeft, Sparkles } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function StorefrontCollectionSlugPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [collection, setCollection] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchCollectionAndProducts = async () => {
      setLoading(true);
      try {
        // 1. Fetch Collection Metadata
        const colRes = await fetch(`http://localhost:4001/api/collections/${slug}`, {
          cache: "no-store",
        });
        const colJson = await colRes.json();

        if (colJson.success && colJson.data) {
          setCollection(colJson.data);
        } else {
          setCollection({
            title: slug ? slug.replace(/-/g, " ").toUpperCase() : "MENSWEAR COLLECTION",
            description:
              "Curated high-fashion menswear apparel, heavyweight French terry tees, and tailored drop silhouettes.",
            heroBanner: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80",
          });
        }

        // 2. Fetch Live Catalog Products
        const prodRes = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const prodJson = await prodRes.json();
        if (prodJson.success && Array.isArray(prodJson.data)) {
          setProducts(prodJson.data);
        }
      } catch (err) {
        console.error("Error fetching collection data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchCollectionAndProducts();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-3 font-mono text-xs text-slate-800">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
        <span>LOADING CURATED CAPSULE COLLECTION...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pb-16">
      {/* Hero Banner */}
      <div className="relative h-80 sm:h-96 w-full bg-slate-900 overflow-hidden">
        <img
          src={
            collection?.heroBanner ||
            "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80"
          }
          alt={collection?.title}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-10 w-full space-y-3 text-white">
            <Link
              href="/"
              className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37] hover:underline inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
              <Sparkles className="h-4 w-4" />
              <span>SASSTY CURATED CAPSULE</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold uppercase tracking-tight">
              {collection?.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-sans">
              {collection?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 className="text-xl font-bold uppercase font-serif tracking-tight">
            Collection Products ({products.length})
          </h2>
          <span className="text-xs font-mono text-slate-500 font-bold uppercase">Curated Drop</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((prod) => {
            const imgSrc =
              prod.image ||
              prod.imageUrl ||
              (Array.isArray(prod.images) ? prod.images[0] : null) ||
              "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop";

            return (
              <div
                key={prod.id}
                className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all"
              >
                <div className="space-y-4">
                  <Link
                    href={`/product/${prod.id}`}
                    className="block relative overflow-hidden rounded-2xl"
                  >
                    <img
                      src={imgSrc}
                      alt={prod.title}
                      className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 bg-slate-200"
                    />
                    <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 bg-white text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center gap-1.5 font-mono">
                        <Eye className="h-4 w-4" /> Inspect Product
                      </span>
                    </div>
                  </Link>

                  <div className="space-y-1">
                    <span className="text-[10px] text-[#D4AF37] font-mono font-bold block uppercase tracking-wider">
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
                  className="w-full py-3 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md font-mono"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add To Bag</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
