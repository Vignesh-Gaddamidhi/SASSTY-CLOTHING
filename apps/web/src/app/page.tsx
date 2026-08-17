import React from "react";
import { Sparkles, ShoppingBag, ShieldCheck } from "lucide-react";

export default function StorefrontHomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-white text-black font-sans">
      <div className="max-w-2xl text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-black/10 bg-neutral-50 text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>PORT 3000 • CUSTOMER STOREFRONT</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight uppercase">
          SASSTY MENSWEAR
        </h1>

        <p className="text-sm sm:text-base text-neutral-600 font-sans max-w-md mx-auto">
          High-Luxury French Terry Drop-Shoulder Tees & Atelier Tailoring.
        </p>

        <div className="pt-4 flex items-center justify-center gap-4">
          <div className="px-6 py-3 bg-black text-[#D4AF37] font-bold text-xs uppercase tracking-widest rounded-2xl flex items-center gap-2 border border-black shadow-lg">
            <ShoppingBag className="h-4 w-4" />
            <span>Storefront Active</span>
          </div>
        </div>
      </div>
    </main>
  );
}