"use client";

import React from "react";
import Link from "next/link";
import { LayoutDashboard, ArrowLeft, TrendingUp, Package, Users, DollarSign } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100 font-sans p-6">
      <div className="border-b border-slate-700/60 pb-6 space-y-1">
        <Link
          href="/"
          className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Control Panel</span>
        </Link>
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block font-mono">
          EXECUTIVE OVERVIEW
        </span>
        <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
          SASSTY MENSWEAR DASHBOARD
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl p-6 space-y-2 shadow-md">
          <span className="text-xs text-slate-400 uppercase font-mono">Total Revenue</span>
          <div className="text-2xl font-bold text-emerald-400 font-mono">₹1,42,850</div>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl p-6 space-y-2 shadow-md">
          <span className="text-xs text-slate-400 uppercase font-mono">Active Orders</span>
          <div className="text-2xl font-bold text-indigo-400 font-mono">18 Orders</div>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl p-6 space-y-2 shadow-md">
          <span className="text-xs text-slate-400 uppercase font-mono">Products in Catalog</span>
          <div className="text-2xl font-bold text-amber-400 font-mono">30 Items</div>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-2xl p-6 space-y-2 shadow-md">
          <span className="text-xs text-slate-400 uppercase font-mono">Registered Customers</span>
          <div className="text-2xl font-bold text-white font-mono">142 Members</div>
        </div>
      </div>
    </div>
  );
}
