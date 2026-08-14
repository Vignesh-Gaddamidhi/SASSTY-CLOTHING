"use client";

import React, { useState, useEffect } from "react";
import "./globals.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Crown,
  Building2,
  BarChart3,
  ShieldCheck,
  Zap,
  Globe,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Server,
  BellRing,
  SlidersHorizontal,
  Search,
  Activity,
  Lock,
  Gauge,
  Database,
  Rocket,
} from "lucide-react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    router.push("/login");
  };

  const navItems = [
    { label: "Control Center", href: "/", icon: Crown },
    { label: "Platform Launch (Day 224)", href: "/launch", icon: Rocket },
    { label: "Tenant Provisioning", href: "/provisioning", icon: Building2 },
    { label: "Global Feature Flags", href: "/feature-flags", icon: SlidersHorizontal },
    { label: "Database Migration & Seed", href: "/database", icon: Database },
    { label: "Lighthouse Performance", href: "/lighthouse-audit", icon: Gauge },
    { label: "Security Audit & Pen-Test", href: "/security-audit", icon: Lock },
    { label: "Platform SaaS Audit", href: "/audit", icon: Activity },
    { label: "SaaS Analytics & MRR", href: "/analytics", icon: BarChart3 },
    { label: "Global Security & RLS", href: "/security", icon: ShieldCheck },
    { label: "Infrastructure & Cluster", href: "/infrastructure", icon: Server },
  ];

  if (!mounted) {
    return (
      <html lang="en" className="dark">
        <body className="bg-[#0b1120] text-slate-100 min-h-screen flex items-center justify-center font-sans">
          <div className="text-xs font-mono text-[#D4AF37] font-bold animate-pulse">
            LOADING SUPER ADMIN OS...
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b1120] text-slate-100 antialiased min-h-screen flex font-sans overflow-x-hidden">
        {/* Luxury Glassmorphism Collapsible Sidebar */}
        <aside
          className={`bg-[#0f172a]/95 backdrop-blur-2xl border-r border-[#D4AF37]/30 flex flex-col justify-between flex-shrink-0 h-screen transition-all duration-300 relative z-30 shadow-[0_0_35px_rgba(212,175,55,0.15)] ${
            isSidebarOpen ? "w-72 p-5" : "w-20 p-3"
          }`}
        >
          <div className="flex flex-col h-full min-h-0 space-y-6">
            {/* Header Brand */}
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4 flex-shrink-0">
              <div
                className={`flex items-center space-x-3 ${!isSidebarOpen && "justify-center w-full"}`}
              >
                <div className="p-2.5 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)] flex-shrink-0">
                  <Crown className="h-5 w-5 font-bold" />
                </div>
                {isSidebarOpen && (
                  <div className="min-w-0 flex-1 whitespace-nowrap">
                    <h1 className="font-extrabold text-sm tracking-tight text-white block">
                      SUPER ADMIN OS
                    </h1>
                    <span className="text-[10px] text-[#D4AF37] font-mono block font-semibold tracking-wider">
                      SASSTY MULTI-TENANT
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-[#D4AF37]/20 rounded-xl transition-all flex-shrink-0 border border-[#D4AF37]/20 shadow-sm ml-2"
                title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
              >
                {isSidebarOpen ? (
                  <ChevronLeft className="h-4 w-4 text-[#D4AF37]" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-[#D4AF37]" />
                )}
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto min-h-0 space-y-2 text-xs font-semibold pr-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-3.5 px-3.5 py-3 rounded-xl transition-all flex-shrink-0 ${
                      isActive
                        ? "bg-[#D4AF37]/20 text-amber-300 border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)] font-bold"
                        : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                    } ${!isSidebarOpen && "justify-center px-0"}`}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0 text-[#D4AF37]" />
                    {isSidebarOpen && (
                      <span className="min-w-0 flex-1 whitespace-nowrap">{item.label}</span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile Footer */}
          <div className="pt-4 border-t border-[#D4AF37]/20 space-y-3 flex-shrink-0">
            <div
              className={`flex items-center space-x-3 ${!isSidebarOpen && "justify-center w-full"}`}
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-amber-500 to-[#D4AF37] text-slate-950 font-bold flex items-center justify-center text-xs flex-shrink-0 shadow-md">
                SA
              </div>
              {isSidebarOpen && (
                <div className="truncate">
                  <p className="text-xs font-bold text-white leading-none truncate">Super Admin</p>
                  <span className="text-[10px] text-[#D4AF37] block mt-0.5 font-mono">
                    root@sassty.com
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors text-xs font-semibold ${
                !isSidebarOpen && "justify-center px-0"
              }`}
              title="Log Out"
            >
              <LogOut className="h-4 w-4 flex-shrink-0" />
              {isSidebarOpen && <span>Log Out</span>}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-screen overflow-y-auto bg-[#0b1120]">
          <header className="h-16 border-b border-[#D4AF37]/20 bg-[#0f172a]/80 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-20 shadow-md">
            <div className="flex items-center space-x-4 max-w-md w-full">
              <div className="relative w-full">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search tenants, launch steps, MRR..."
                  className="w-full bg-[#0b1120] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl text-[11px] font-mono font-bold text-[#D4AF37]">
                <Zap className="h-3.5 w-3.5 text-[#D4AF37] animate-pulse" />
                <span>SYSTEM STATUS: 100% OPERATIONAL</span>
              </div>

              <button className="p-2 text-slate-400 hover:text-white bg-slate-800/60 border border-slate-700 rounded-xl transition-all">
                <BellRing className="h-4 w-4 text-[#D4AF37]" />
              </button>
            </div>
          </header>

          <main className="flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
