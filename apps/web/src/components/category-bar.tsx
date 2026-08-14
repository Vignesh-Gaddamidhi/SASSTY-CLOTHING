"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export function CategoryBar() {
  const [categories, setCategories] = useState<any[]>([]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:4001/api/categories", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setCategories(json.data);
      }
    } catch (err) {
      console.error("Error loading storefront categories:", err);
    }
  };

  useEffect(() => {
    fetchCategories();

    // Auto-sync category bar every 5 seconds
    const interval = setInterval(() => {
      fetchCategories();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (categories.length === 0) {
    return (
      <div className="bg-slate-900 text-slate-300 text-xs font-mono py-2.5 px-4 overflow-x-auto flex items-center space-x-6 border-b border-slate-800">
        <Link
          href="/collections/men"
          className="hover:text-amber-400 transition-colors uppercase font-bold"
        >
          Men's Master Collection
        </Link>
        <Link
          href="/collections/tees"
          className="hover:text-amber-400 transition-colors uppercase font-bold"
        >
          Drop Shoulder Tees
        </Link>
        <Link
          href="/collections/cargo"
          className="hover:text-amber-400 transition-colors uppercase font-bold"
        >
          Cargo Trousers
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-slate-200 text-xs font-mono py-2.5 px-6 overflow-x-auto flex items-center space-x-6 border-b border-slate-800/80">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/collections/${cat.slug}`}
          className="hover:text-[#D4AF37] whitespace-nowrap transition-colors uppercase font-bold tracking-wider"
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}
