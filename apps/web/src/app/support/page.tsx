import React from "react";
import AISupportChat from "@/components/AISupportChat";

export default function CustomerSupportPage() {
  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen">
      <div className="container mx-auto px-4 py-12 sm:px-8 space-y-8 max-w-4xl">
        {/* Header */}
        <div className="space-y-3 text-center">
          <span className="inline-block text-[10px] font-semibold uppercase tracking-luxury text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            24/7 Automated Order Care
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-luxury uppercase text-foreground">
            Customer Care & AI Support
          </h1>
          <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
            Instant automated answers for order tracking, shipping SLAs, and 14-day return status
            inquiries.
          </p>
        </div>

        {/* AI Support Chat Component */}
        <AISupportChat />
      </div>
    </div>
  );
}
