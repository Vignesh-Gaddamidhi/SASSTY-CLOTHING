import React, { Suspense } from "react";
import FilterDrawer from "@/components/FilterDrawer";
import { SwipeableProductCard } from "@/components/SwipeableProductCard";
import { PullToRefresh } from "@/components/PullToRefresh";
import { HapticAddToCartButton } from "@/components/HapticAddToCartButton";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

interface SearchResultItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  basePrice: number;
  originalPrice?: number;
  sku: string;
  imageUrl: string;
  fabricDetails?: string;
  gsmWeight?: number;
  sizes: string[];
  colors: string[];
}

interface SearchResponse {
  totalMatches: number;
  facets: any;
  results: SearchResultItem[];
}

async function fetchSearchResults(searchParams: Record<string, any>): Promise<SearchResponse> {
  try {
    const colors = Array.isArray(searchParams.color)
      ? searchParams.color
      : searchParams.color
        ? [searchParams.color]
        : [];

    const sizes = Array.isArray(searchParams.size)
      ? searchParams.size
      : searchParams.size
        ? [searchParams.size]
        : [];

    const sortByMap: Record<string, string> = {
      price_asc: "PRICE_ASC",
      price_desc: "PRICE_DESC",
      relevance: "RELEVANCE",
    };

    const res = await fetch("http://localhost:4001/api/search/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenantId: "11111111-1111-1111-1111-111111111111",
        query: searchParams.q || "",
        colors,
        sizes,
        sortBy: sortByMap[searchParams.sort] || "RELEVANCE",
      }),
      cache: "no-store",
    });

    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.error("Fetch search error:", err);
  }

  return {
    totalMatches: 0,
    facets: {},
    results: [],
  };
}

export const metadata = {
  title: "Catalog Search & Refine | SASSTY CLOTHING",
  description: "Filter high-fashion heavyweight apparel by color, size, GSM, and fabric drape.",
};

export default async function SearchCatalogPage({
  searchParams,
}: {
  searchParams: Record<string, any>;
}) {
  const searchData = await fetchSearchResults(searchParams);

  async function handleRefreshServer() {
    "use server";
  }

  return (
    <PullToRefresh onRefresh={handleRefreshServer}>
      <div className="w-full bg-background text-foreground min-h-screen font-sans py-12">
        <div className="container mx-auto px-4 sm:px-8 max-w-6xl space-y-8">
          <div className="border-b border-border pb-6 space-y-2">
            <span className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury flex items-center gap-1.5 font-mono">
              <Sparkles className="h-4 w-4" />
              <span>Touch-Polish Apparel Catalog</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-luxury text-foreground">
              {searchParams.q ? `Results for "${searchParams.q}"` : "Explore Collection"}
            </h1>
          </div>

          <Suspense fallback={<div className="h-16 bg-card rounded-2xl animate-pulse" />}>
            <FilterDrawer facets={searchData.facets} totalMatches={searchData.totalMatches} />
          </Suspense>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {searchData.results.map((product) => (
              <div key={product.id} className="space-y-3">
                <SwipeableProductCard
                  id={product.id}
                  title={product.title}
                  category={product.category}
                  basePrice={product.basePrice}
                  originalPrice={product.originalPrice}
                  gsmWeight={product.gsmWeight}
                  fabricDetails={product.fabricDetails}
                  images={[
                    product.imageUrl,
                    "https://images.unsplash.com/photo-1556905055-8f358a7a47b2",
                    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
                  ]}
                />

                <HapticAddToCartButton
                  productId={product.id}
                  title={product.title}
                  price={product.basePrice}
                  imageUrl={product.imageUrl}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PullToRefresh>
  );
}
