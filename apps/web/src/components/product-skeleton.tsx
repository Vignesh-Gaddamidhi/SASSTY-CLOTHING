import React from "react";

export function ProductSkeleton() {
  return (
    <div className="flex flex-col space-y-3 animate-pulse font-sans">
      <div className="aspect-[3/4] w-full bg-secondary/80 border border-border/50 rounded-2xl relative overflow-hidden" />
      <div className="h-3 w-20 bg-secondary rounded-md" />
      <div className="h-4 w-3/4 bg-secondary rounded-md" />
      <div className="h-4 w-1/3 bg-secondary rounded-md" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductSkeleton key={idx} />
      ))}
    </div>
  );
}
