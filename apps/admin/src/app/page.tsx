import React from "react";
import { LayoutDashboard, ShieldCheck, Cpu } from "lucide-react";

export default function AdminHomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#0b1120] text-slate-100 font-sans">
      <div className="max-w-2xl text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-slate-700/60 bg-[#1e293b] text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
          <Cpu className="h-3.5 w-3.5" />
          <span>PORT 3001 • ADMIN MANAGEMENT PORTAL</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight uppercase text-white">
          SASSTY OPERATIONAL STUDIO
        </h1>

        <p className="text-sm text-slate-400 font-mono max-w-md mx-auto">
          Catalog, Orders, Inventory, Fulfillment, and Customer Intelligence Dashboard.
        </p>

        <div className="pt-4 flex items-center justify-center gap-4 font-mono">
          <div className="px-6 py-3 bg-indigo-600 text-white font-bold text-xs uppercase tracking-widest rounded-2xl flex items-center gap-2 border border-indigo-500 shadow-lg">
            <LayoutDashboard className="h-4 w-4" />
            <span>Admin Control Active</span>
          </div>
        </div>
      </div>
    </main>
  );
}