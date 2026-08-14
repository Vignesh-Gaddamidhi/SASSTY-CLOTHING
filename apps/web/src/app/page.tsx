"use client";

import React, { useState, useEffect } from "react";
import { Hero } from "@/components/hero";
import { BrandCarousel } from "@/components/brand-carousel";
import { CategoryShowcase } from "@/components/category-showcase";
import { FeaturedProducts } from "@/components/featured-products";
import SmartSizeWidget from "@/components/SmartSizeWidget";
import CompleteTheLookSection from "@/components/CompleteTheLookSection";
import RecommendedForYouFeed from "@/components/RecommendedForYouFeed";
import { PromoBannerGrid } from "@/components/promo-banner-grid";
import { CtaVip } from "@/components/cta-vip";

export default function HomePage() {
  const [latestProductId, setLatestProductId] = useState<string>("mens-001");

  useEffect(() => {
    const fetchLatestCatalogItem = async () => {
      try {
        const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          // Use the most recently created or published product ID
          setLatestProductId(json.data[0].id);
        }
      } catch (err) {
        console.error("Failed to fetch dynamic catalog for homepage widgets:", err);
      }
    };

    fetchLatestCatalogItem();
  }, []);

  return (
    <div className="w-full relative overflow-x-hidden bg-white text-slate-900">
      {/* Hero Banner & Brand Partners */}
      <Hero />
      <BrandCarousel />

      {/* Category Showcase Grid */}
      <CategoryShowcase />

      {/* Live Catalog Featured Products (Connected to Port 4001 API) */}
      <FeaturedProducts />

      {/* Complete The Look Outfit Bundle & AI Smart Size Recommender (Dynamically Linked to Latest API Data) */}
      <div className="container mx-auto px-4 sm:px-8 max-w-6xl space-y-10 py-10">
        <CompleteTheLookSection productId={latestProductId} />
        <SmartSizeWidget productId={latestProductId} />
      </div>

      {/* Tailored AI Recommendations Feed */}
      <div className="container mx-auto px-4 sm:px-8 max-w-6xl py-6">
        <RecommendedForYouFeed />
      </div>

      {/* Promotional Banners & VIP Membership CTA */}
      <PromoBannerGrid />
      <CtaVip />
    </div>
  );
}
