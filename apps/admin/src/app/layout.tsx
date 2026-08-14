"use client";

import React, { useState } from "react";
import "./globals.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Package,
  Layers,
  Truck,
  ShieldCheck,
  BellRing,
  LogOut,
  Sparkles,
  Boxes,
  ArrowRightLeft,
  PackageCheck,
  QrCode,
  Barcode,
  FolderTree,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Receipt,
  CheckCircle2,
  Clock,
  RotateCcw,
  Users,
  Target,
  Crown,
  Briefcase,
  UserCheck,
  CalendarDays,
  FileSpreadsheet,
  TrendingUp,
  DollarSign,
  BarChart3,
  Scale,
  Tag,
  Megaphone,
  ShoppingBag,
  Radio,
  Filter,
  Globe,
  Timer,
  PieChart,
  Zap,
  FileText,
  Cpu,
  Palette,
  MessageSquare,
  ShieldAlert,
  Search,
  Ruler,
  Activity,
  Layout,
  Send,
  Code2,
  AlertTriangle,
  SlidersHorizontal,
  Smartphone,
  Lock,
  KeyRound,
  Bug,
  Gauge,
  Database,
  HardDrive,
  TestTube,
  Calculator,
  GitPullRequest,
  Eye,
  Flame,
  CreditCard,
  Wrench,
  Award,
  Server,
  CloudUpload,
} from "lucide-react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isCustomersOpen, setIsCustomersOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isMarketingOpen, setIsMarketingOpen] = useState(false);
  const [isHrOpen, setIsHrOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPwaOpen, setIsPwaOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isPerfOpen, setIsPerfOpen] = useState(false);
  const [isQaOpen, setIsQaOpen] = useState(false);
  const [isDevopsOpen, setIsDevopsOpen] = useState(false);
  const [isProductsSubOpen, setIsProductsSubOpen] = useState(false);

  const handleMarketingClick = () => {
    setIsMarketingOpen(!isMarketingOpen);
    if (!pathname.startsWith("/marketing")) {
      router.push("/marketing/coupons");
    }
  };

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b1120] text-slate-100 antialiased min-h-screen flex font-sans">
        {/* Glow Glassmorphism Sidebar */}
        <aside
          className={`bg-[#0f172a]/95 backdrop-blur-2xl border-r border-indigo-500/20 flex flex-col justify-between flex-shrink-0 h-screen transition-all duration-300 relative z-20 shadow-[0_0_30px_rgba(15,23,42,0.8)] ${
            isSidebarOpen ? "w-80 p-4" : "w-20 p-3"
          }`}
        >
          <div className="flex flex-col h-full min-h-0 space-y-4">
            {/* Header Brand */}
            <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3 flex-shrink-0">
              <div
                className={`flex items-center space-x-3 ${!isSidebarOpen && "justify-center w-full"}`}
              >
                <div className="p-2.5 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 rounded-2xl text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] flex-shrink-0">
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </div>
                {isSidebarOpen && (
                  <div className="min-w-0 flex-1 whitespace-nowrap">
                    <h1 className="font-bold text-sm tracking-tight text-white block">
                      SASSTY Admin OS
                    </h1>
                    <span className="text-[10px] text-indigo-400 font-mono block font-semibold tracking-wider">
                      ENTERPRISE CLOTHING
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-indigo-600/20 rounded-xl transition-all flex-shrink-0 border border-indigo-500/20 shadow-sm ml-2"
                title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
              >
                {isSidebarOpen ? (
                  <ChevronLeft className="h-4 w-4 text-indigo-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-indigo-400" />
                )}
              </button>
            </div>

            {/* Scrollable Navigation Area */}
            <nav className="flex-1 overflow-y-auto min-h-0 space-y-2 text-xs font-semibold pr-1">
              <Link
                href="/"
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition-all flex-shrink-0 ${
                  pathname === "/"
                    ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-[0_0_15px_rgba(99,102,241,0.25)] font-bold"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                } ${!isSidebarOpen && "justify-center px-0"}`}
              >
                <LayoutDashboard className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                {isSidebarOpen && (
                  <span className="min-w-0 flex-1 whitespace-nowrap">Dashboard</span>
                )}
              </Link>

              {/* 1. DEVOPS & INFRASTRUCTURE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsDevopsOpen(!isDevopsOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isDevopsOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Server className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        DevOps & Infra
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isDevopsOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isDevopsOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/devops/production-verification"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/production-verification" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Production Verification</span>
                    </Link>
                    <Link
                      href="/devops/blue-green-rollout"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/blue-green-rollout" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Blue/Green Rollout</span>
                    </Link>
                    <Link
                      href="/devops/health-alerts"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/health-alerts" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Health & Alerts</span>
                    </Link>
                    <Link
                      href="/devops/logging-studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/logging-studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Centralized Logging</span>
                    </Link>
                    <Link
                      href="/devops/cd-studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/cd-studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">CD Deployment</span>
                    </Link>
                    <Link
                      href="/devops/compose-studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/compose-studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Compose Production</span>
                    </Link>
                    <Link
                      href="/devops/container-studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/devops/container-studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Container Studio</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 2. QA & AUTOMATED TESTING */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsQaOpen(!isQaOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isQaOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <TestTube className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        QA & Testing
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isQaOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isQaOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/qa/signoff-audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/signoff-audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Phase 19 Sign-Off Audit</span>
                    </Link>
                    <Link
                      href="/qa/bug-triage"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/bug-triage" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Bug Triage Studio</span>
                    </Link>
                    <Link
                      href="/qa/tenant-boundaries"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/tenant-boundaries" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Tenant Boundaries QA</span>
                    </Link>
                    <Link
                      href="/qa/gateway-edge-cases"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/gateway-edge-cases" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Gateway Edge Cases</span>
                    </Link>
                    <Link
                      href="/qa/a11y-audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/a11y-audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Accessibility (a11y)</span>
                    </Link>
                    <Link
                      href="/qa/compatibility"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/compatibility" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Cross-Browser QA</span>
                    </Link>
                    <Link
                      href="/qa/ci-pipeline"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/ci-pipeline" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">CI Pipeline Studio</span>
                    </Link>
                    <Link
                      href="/qa/catalog-e2e"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/catalog-e2e" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Admin Catalog E2E</span>
                    </Link>
                    <Link
                      href="/qa/checkout-e2e"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/checkout-e2e" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Checkout Flow E2E</span>
                    </Link>
                    <Link
                      href="/qa/playwright-e2e"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/playwright-e2e" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Playwright E2E</span>
                    </Link>
                    <Link
                      href="/qa/order-calculations"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/order-calculations" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Order Calculations QA</span>
                    </Link>
                    <Link
                      href="/qa/supertest-routes"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/supertest-routes" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Supertest API Routes</span>
                    </Link>
                    <Link
                      href="/qa/vitest-suite"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/qa/vitest-suite" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Vitest Test Suite</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 3. PERFORMANCE & CACHE SUITE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsPerfOpen(!isPerfOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isPerfOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Zap className="h-4 w-4 flex-shrink-0 text-amber-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Performance
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isPerfOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isPerfOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/performance/k6-load-testing"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/k6-load-testing" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">k6 Load Testing</span>
                    </Link>
                    <Link
                      href="/performance/lighthouse-audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/lighthouse-audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Lighthouse Audit</span>
                    </Link>
                    <Link
                      href="/performance/web-vitals"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/web-vitals" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Core Web Vitals</span>
                    </Link>
                    <Link
                      href="/performance/cdn-delivery"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/cdn-delivery" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">CDN Asset Delivery</span>
                    </Link>
                    <Link
                      href="/performance/database-indexing"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/database-indexing" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Database Indexing</span>
                    </Link>
                    <Link
                      href="/performance/cdn-images"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/cdn-images" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">CDN Image Optimization</span>
                    </Link>
                    <Link
                      href="/performance/redis-cache"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/performance/redis-cache" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Redis Query Cache</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 4. SECURITY & AUDIT SUITE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsSecurityOpen(!isSecurityOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isSecurityOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Lock className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Security & Audit
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isSecurityOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isSecurityOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/security/vulnerability-scan"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/vulnerability-scan" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Vulnerability Scan</span>
                    </Link>
                    <Link
                      href="/security/disaster-recovery"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/disaster-recovery" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Disaster Recovery Studio</span>
                    </Link>
                    <Link
                      href="/security/tenant-isolation"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/tenant-isolation" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Tenant Isolation Studio</span>
                    </Link>
                    <Link
                      href="/security/audit-trail"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/audit-trail" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Audit Trail Studio</span>
                    </Link>
                    <Link
                      href="/security/encryption"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/encryption" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Field-Level Encryption</span>
                    </Link>
                    <Link
                      href="/security/xss-defense"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/xss-defense" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">XSS & Injection Defense</span>
                    </Link>
                    <Link
                      href="/security/rate-limits"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/security/rate-limits" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Rate-Limits & CSRF</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 5. PWA & MOBILE SUITE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsPwaOpen(!isPwaOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isPwaOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Smartphone className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        PWA Mobile Suite
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isPwaOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isPwaOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/pwa/studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/pwa/studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">PWA Config Studio</span>
                    </Link>
                    <Link
                      href="/pwa/audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/pwa/audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">PWA Mobile Audit</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 6. SEARCH ENGINE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isSearchOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Search className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Search Engine
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isSearchOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isSearchOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/search/studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/search/studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Search Indexing Studio</span>
                    </Link>
                    <Link
                      href="/search/facets"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/search/facets" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Faceted Aggregations</span>
                    </Link>
                    <Link
                      href="/search/audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/search/audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Discovery Audit</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 7. NOTIFICATION SUITE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsNotifOpen(!isNotifOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isNotifOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <BellRing className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Notification Suite
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isNotifOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isNotifOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/notifications/providers"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/notifications/providers" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Provider Drivers</span>
                    </Link>
                    <Link
                      href="/notifications/queue"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/notifications/queue" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Event Queue & Workers</span>
                    </Link>
                    <Link
                      href="/notifications/templates"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/notifications/templates" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Template Engine</span>
                    </Link>
                    <Link
                      href="/notifications/triggers"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/notifications/triggers" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Order Milestone Triggers</span>
                    </Link>
                    <Link
                      href="/notifications/alerts"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/notifications/alerts" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">System & Staff Alerts</span>
                    </Link>
                    <Link
                      href="/notifications/audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/notifications/audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Delivery Audit</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 8. CMS BUILDER */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsCmsOpen(!isCmsOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isCmsOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Layout className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        CMS Builder
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isCmsOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isCmsOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/cms/page-builder/drag-drop"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/cms/page-builder/drag-drop" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Visual Layout Builder</span>
                    </Link>
                    <Link
                      href="/cms/page-builder"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/cms/page-builder" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Visual Page Builder</span>
                    </Link>
                    <Link
                      href="/cms/banners"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/cms/banners" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Banners Manager</span>
                    </Link>
                    <Link
                      href="/cms/blog"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/cms/blog" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Editorial Journal</span>
                    </Link>
                    <Link
                      href="/cms/policies"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/cms/policies" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Legal Policies</span>
                    </Link>
                    <Link
                      href="/cms/audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/cms/audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Integration Audit</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 9. AI SUITE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsAiOpen(!isAiOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isAiOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Cpu className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        AI Suite
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isAiOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isAiOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/ai/provider-setup"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/provider-setup" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">AI Provider & Setup</span>
                    </Link>
                    <Link
                      href="/ai/copy-generator"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/copy-generator" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">AI Copy & SEO</span>
                    </Link>
                    <Link
                      href="/ai/vision-tagger"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/vision-tagger" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Vision AI Auto-Tagger</span>
                    </Link>
                    <Link
                      href="/ai/vector-search"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/vector-search" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Vector Search Engine</span>
                    </Link>
                    <Link
                      href="/ai/complete-the-look"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/complete-the-look" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Complete The Look</span>
                    </Link>
                    <Link
                      href="/ai/smart-size"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/smart-size" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Smart Size Predictor</span>
                    </Link>
                    <Link
                      href="/ai/demand-forecast"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/demand-forecast" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Demand Forecast</span>
                    </Link>
                    <Link
                      href="/ai/dynamic-pricing"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/dynamic-pricing" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Dynamic Pricing AI</span>
                    </Link>
                    <Link
                      href="/ai/performance-audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/performance-audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Performance Audit</span>
                    </Link>
                    <Link
                      href="/ai/personalized-feed"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/personalized-feed" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Personalized Feed</span>
                    </Link>
                    <Link
                      href="/ai/review-sentiment"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/review-sentiment" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Review Sentiment</span>
                    </Link>
                    <Link
                      href="/ai/prompt-studio"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/ai/prompt-studio" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Prompt & Guardrails</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 10. CATALOG */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsCatalogOpen(!isCatalogOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isCatalogOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Package className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Catalog
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isCatalogOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isCatalogOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <div>
                      <button
                        onClick={() => setIsProductsSubOpen(!isProductsSubOpen)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${
                          isProductsSubOpen
                            ? "text-indigo-300 bg-indigo-600/15"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="text-amber-400 font-bold">&gt;</span>
                          <span className="whitespace-nowrap">Products Workspace (7)</span>
                        </div>
                        <ChevronRight
                          className={`h-3 w-3 flex-shrink-0 transition-transform duration-200 ${
                            isProductsSubOpen ? "rotate-90" : ""
                          }`}
                        />
                      </button>

                      {isProductsSubOpen && (
                        <div className="pl-3 mt-1 space-y-1 border-l border-indigo-500/30 ml-2">
                          <Link
                            href="/catalog/products/hub"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products/hub" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Products Hub
                          </Link>
                          <Link
                            href="/catalog/products"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Products Table
                          </Link>
                          <Link
                            href="/catalog/products/create"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products/create" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Create Product
                          </Link>
                          <Link
                            href="/catalog/products/new"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products/new" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Quick New
                          </Link>
                          <Link
                            href="/catalog/products/variants"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products/variants" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Variants Manager
                          </Link>
                          <Link
                            href="/catalog/products/cross-sell"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products/cross-sell" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Cross-Sell Rules
                          </Link>
                          <Link
                            href="/catalog/products/import"
                            className={`block px-2 py-1 text-[10px] rounded hover:text-white whitespace-nowrap ${pathname === "/catalog/products/import" ? "text-indigo-400 font-bold" : "text-slate-400"}`}
                          >
                            &gt; Import / Export CSV
                          </Link>
                        </div>
                      )}
                    </div>

                    <Link
                      href="/catalog/categories"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/categories" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Categories & Brands</span>
                    </Link>
                    <Link
                      href="/catalog/collections"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/collections" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Collections</span>
                    </Link>
                    <Link
                      href="/catalog/media"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/media" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Media Management</span>
                    </Link>
                    <Link
                      href="/catalog/skus"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/skus" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">SKU & Barcodes</span>
                    </Link>
                    <Link
                      href="/catalog/qr-tags"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/qr-tags" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Physical QR Tags</span>
                    </Link>
                    <Link
                      href="/catalog/inventory/linkage"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/inventory/linkage" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Inventory Linkage</span>
                    </Link>
                    <Link
                      href="/catalog/transfers"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/transfers" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Stock Transfers</span>
                    </Link>
                    <Link
                      href="/catalog/grn"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/grn" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Goods Received (GRN)</span>
                    </Link>
                    <Link
                      href="/catalog/batches"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/batches" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Batches & Write-Offs</span>
                    </Link>
                    <Link
                      href="/catalog/warehouses"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/warehouses" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Warehouses Hub</span>
                    </Link>
                    <Link
                      href="/catalog/suppliers"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/suppliers" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Suppliers & POs</span>
                    </Link>
                    <Link
                      href="/catalog/alerts"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/alerts" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Low-Stock Alerts</span>
                    </Link>
                    <Link
                      href="/catalog/audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/catalog/audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">System Audit Logs</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 11. MARKETING & PROMOTIONS */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={handleMarketingClick}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isMarketingOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Megaphone className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Marketing & Promo
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isMarketingOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isMarketingOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/marketing/coupons"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/coupons" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Coupon & Promo Rules</span>
                    </Link>
                    <Link
                      href="/marketing/popups"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/popups" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Announcement & Pop-Ups</span>
                    </Link>
                    <Link
                      href="/marketing/targeting"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/targeting" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Audience Targeting</span>
                    </Link>
                    <Link
                      href="/marketing/abandoned-carts"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/abandoned-carts" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Cart Recovery</span>
                    </Link>
                    <Link
                      href="/marketing/web-push"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/web-push" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Web Push Dispatcher</span>
                    </Link>
                    <Link
                      href="/marketing/analytics"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/analytics" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Promotional Analytics</span>
                    </Link>
                    <Link
                      href="/marketing/audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/marketing/audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Integration Audit</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 12. CUSTOMERS */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsCustomersOpen(!isCustomersOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isCustomersOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Users className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isSidebarOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Customers
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isCustomersOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isCustomersOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/customers"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/customers" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Customer Directory</span>
                    </Link>
                    <Link
                      href="/customers/tiers"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/customers/tiers" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">VIP & Tier Studio</span>
                    </Link>
                    <Link
                      href="/customers/segments"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/customers/segments" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Segmentation Builder</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 13. ORDERS */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsOrdersOpen(!isOrdersOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isOrdersOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Receipt className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isOrdersOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Orders
                      </span>
                    )}
                  </div>
                  {isSidebarOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isOrdersOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isOrdersOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/orders/pos"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/orders/pos" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">POS & Draft Orders</span>
                    </Link>
                    <Link
                      href="/orders/fulfillment"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/orders/fulfillment" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Fulfillment & Pick-Pack</span>
                    </Link>
                    <Link
                      href="/orders/returns"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/orders/returns" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Returns & RMA Engine</span>
                    </Link>
                    <Link
                      href="/orders/refunds"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/orders/refunds" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Gateway Refunds</span>
                    </Link>
                    <Link
                      href="/orders/ord-9281"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/orders/ord-9281" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Order Activity Timeline</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 14. HR & WORKFORCE */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsHrOpen(!isHrOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isHrOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <Briefcase className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isHrOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        HR & Workforce
                      </span>
                    )}
                  </div>
                  {isHrOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isHrOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isHrOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/hr/employees"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/hr/employees" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Employee Directory</span>
                    </Link>
                    <Link
                      href="/hr/attendance"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/hr/attendance" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Attendance & Shifts</span>
                    </Link>
                    <Link
                      href="/hr/payroll"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/hr/payroll" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Payroll Processing</span>
                    </Link>
                    <Link
                      href="/hr/departments"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/hr/departments" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Departments & Roles</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* 15. ANALYTICS & REPORTS */}
              <div className="pt-2 flex-shrink-0">
                <button
                  onClick={() => setIsAnalyticsOpen(!isAnalyticsOpen)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    isAnalyticsOpen
                      ? "text-indigo-300 bg-slate-800/80 border border-indigo-500/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  } ${!isSidebarOpen && "justify-center px-0"}`}
                >
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <BarChart3 className="h-4 w-4 flex-shrink-0 text-indigo-400" />
                    {isAnalyticsOpen && (
                      <span className="uppercase tracking-wider min-w-0 flex-1 whitespace-nowrap text-left">
                        Analytics & Reports
                      </span>
                    )}
                  </div>
                  {isAnalyticsOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-200 ${
                        isAnalyticsOpen ? "" : "-rotate-90"
                      }`}
                    />
                  )}
                </button>

                {isAnalyticsOpen && isSidebarOpen && (
                  <div className="pl-3 mt-1 space-y-1 border-l-2 border-indigo-500/30 ml-3">
                    <Link
                      href="/analytics/dashboard"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/dashboard" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Executive BI Dashboard</span>
                    </Link>
                    <Link
                      href="/analytics/velocity"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/velocity" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Revenue Velocity</span>
                    </Link>
                    <Link
                      href="/analytics/profitability"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/profitability" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Product Profitability</span>
                    </Link>
                    <Link
                      href="/analytics/cohorts"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/cohorts" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Cohort Retention</span>
                    </Link>
                    <Link
                      href="/analytics/funnel"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/funnel" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Conversion Funnel</span>
                    </Link>
                    <Link
                      href="/analytics/heatmap"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/heatmap" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Geospatial Heatmap</span>
                    </Link>
                    <Link
                      href="/analytics/inventory-health"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/inventory-health" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Inventory Health</span>
                    </Link>
                    <Link
                      href="/analytics/workforce"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/workforce" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Workforce Performance</span>
                    </Link>
                    <Link
                      href="/analytics/attribution"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/attribution" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Marketing Attribution</span>
                    </Link>
                    <Link
                      href="/analytics/cogs-profit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/cogs-profit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">COGS & Net Profit</span>
                    </Link>
                    <Link
                      href="/analytics/demand-forecast"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/demand-forecast" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Demand Forecast</span>
                    </Link>
                    <Link
                      href="/analytics/reports"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/reports" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Executive Reports</span>
                    </Link>
                    <Link
                      href="/analytics/bi-audit"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/bi-audit" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">BI Suite Audit</span>
                    </Link>
                    <Link
                      href="/analytics/revenue"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/revenue" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Revenue & GST Taxes</span>
                    </Link>
                    <Link
                      href="/analytics/reconciliation"
                      className={`flex items-center space-x-2 px-2.5 py-1.5 text-[11px] rounded-lg transition-colors ${pathname === "/analytics/reconciliation" ? "text-indigo-300 font-bold bg-indigo-600/15 border border-indigo-500/30" : "text-slate-400 hover:text-white"}`}
                    >
                      <span className="text-amber-400 font-bold">&gt;</span>{" "}
                      <span className="whitespace-nowrap">Ledger Reconciliation</span>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>

          <div className="pt-4 border-t border-indigo-500/20 space-y-3 flex-shrink-0">
            <div
              className={`flex items-center space-x-2 ${!isSidebarOpen && "justify-center w-full"}`}
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 shadow-md">
                VG
              </div>
              {isSidebarOpen && (
                <div className="truncate">
                  <p className="text-xs font-bold text-white leading-none truncate">
                    Vignesh Gaddamidhi
                  </p>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Super Admin</span>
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

        <div className="flex-1 min-h-screen overflow-y-auto bg-[#0b1120] p-8">{children}</div>
      </body>
    </html>
  );
}
