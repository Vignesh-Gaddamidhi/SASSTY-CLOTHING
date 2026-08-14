"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export interface Product {
  id: string;
  title: string;
  slug?: string;
  sku?: string;
  brand?: string;
  category?: string;
  price: number;
  originalPrice?: number;
  image: string;
  stock?: number;
}

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  const productSlug = product.slug || product.id;

  return (
    <div className="group relative bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between font-sans">
      <div className="space-y-3">
        <div className="relative h-64 w-full overflow-hidden rounded-xl bg-slate-100">
          <Link href={`/product/${productSlug}`}>
            <img
              src={
                product.image ||
                "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop"
              }
              alt={product.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          <button
            onClick={() =>
              toggleItem({
                id: product.id,
                title: product.title,
                slug: productSlug,
                brand: product.brand || "SASSTY MENSWEAR",
                price: product.price,
                image: product.image,
              })
            }
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-md text-slate-900 hover:text-red-500 transition-colors shadow-sm"
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </button>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-wider block">
            {product.brand || "SASSTY MENSWEAR"}
          </span>
          <Link href={`/product/${productSlug}`}>
            <h3 className="text-sm font-bold font-serif text-slate-900 hover:text-[#D4AF37] transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <div className="flex items-center space-x-2 font-mono">
            <span className="text-emerald-600 font-bold text-sm">
              ₹{product.price?.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="pt-3 flex gap-2">
        <Link
          href={`/product/${productSlug}`}
          className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl transition-colors"
          title="View Product Details"
        >
          <Eye className="h-4 w-4" />
        </Link>

        <button
          onClick={() =>
            addItem({
              productId: product.id,
              title: product.title,
              slug: productSlug,
              price: product.price,
              size: "L",
              color: "Standard",
              image: product.image,
              quantity: 1,
            })
          }
          className="flex-1 py-2.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-sm font-mono"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Add To Bag</span>
        </button>
      </div>
    </div>
  );
}
