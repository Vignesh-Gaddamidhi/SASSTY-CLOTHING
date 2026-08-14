"use client";

import React, { useState } from "react";
import { ProductCard, Product } from "@/components/product-card";
import { Grid3X3, Grid2X2, Percent } from "lucide-react";
import Link from "next/link";

const SALE_PRODUCTS: Product[] = [
  {
    id: "sale-1",
    title: "Double-Breasted Cashmere Overcoat",
    slug: "double-breasted-cashmere-overcoat",
    brand: "ATELIER SASSTY",
    category: "Outerwear",
    price: 22400,
    originalPrice: 28500,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "sale-2",
    title: "450 GSM French Terry Pullover Hoodie",
    slug: "450gsm-french-terry-pullover-hoodie",
    brand: "SASSTY STREET",
    category: "Hoodies",
    price: 2800,
    originalPrice: 4200,
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "sale-3",
    title: "Handcrafted Italian Leather Chelsea Boots",
    slug: "handcrafted-italian-leather-chelsea-boots",
    brand: "HERITAGE LEATHER",
    category: "Footwear",
    price: 14700,
    originalPrice: 18900,
    image:
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "sale-4",
    title: "Boxy Fit Denim Trucker Jacket",
    slug: "boxy-fit-denim-trucker-jacket",
    brand: "NOMAD TAILORS",
    category: "Outerwear",
    price: 7600,
    originalPrice: 10800,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop",
  },
];

export default function SalePage() {
  const [gridCols, setGridCols] = useState<number>(3);
  const [selectedSort, setSelectedSort] = useState<string>("discount");

  return (
    <div className="container mx-auto px-4 py-12 sm:px-8 font-sans">
      <div className="border-b border-slate-200 pb-8 space-y-4">
        <nav className="text-xs uppercase tracking-luxury text-slate-500 flex items-center space-x-2 font-mono">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-bold">Outlet & Clearance Sale</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-luxury text-red-600 font-mono flex items-center gap-1">
              <Percent className="h-3.5 w-3.5" /> PRIVATE ARCHIVE OUTLET
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900 mt-1">
              Clearance & Seasonal Sale
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
              <button
                onClick={() => setGridCols(2)}
                className={`p-2 rounded-lg transition-colors ${gridCols === 2 ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"}`}
                title="2 Columns"
              >
                <Grid2X2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setGridCols(3)}
                className={`p-2 rounded-lg transition-colors ${gridCols === 3 ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"}`}
                title="3 Columns"
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
            </div>

            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900 focus:outline-none focus:border-slate-900 font-mono cursor-pointer"
            >
              <option value="discount">Highest Discount First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div
        className={`mt-8 grid gap-6 ${
          gridCols === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
        }`}
      >
        {SALE_PRODUCTS.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
}
