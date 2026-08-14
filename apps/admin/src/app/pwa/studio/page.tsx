"use client";

import React, { useState } from "react";
import {
  Smartphone,
  CheckCircle2,
  Wifi,
  WifiOff,
  Layers,
  Sparkles,
  Download,
  ShieldCheck,
} from "lucide-react";

export default function PWAStudioPage() {
  const [swRegistered, setSwRegistered] = useState(true);
  const [manifestActive, setManifestActive] = useState(true);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Smartphone className="h-4 w-4" />
              <span>Progressive Web App & Service Worker Studio</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              PWA Config & Mobile Audit Suite
            </h1>
          </div>

          <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-xl text-emerald-400 text-xs font-mono font-bold">
            <CheckCircle2 className="h-4 w-4" />
            <span>PWA Service Worker Active</span>
          </div>
        </div>

        {/* Feature Verification Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Workbox Service Worker</span>
              <Layers className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">sw.js</div>
            <div className="text-[11px] text-slate-400">Auto-precaching enabled</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Web App Manifest</span>
              <Download className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">Standalone</div>
            <div className="text-[11px] text-slate-400">Installable mobile app prompt</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Offline Fallback</span>
              <WifiOff className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">/offline</div>
            <div className="text-[11px] text-slate-400">Network loss recovery view</div>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Theme Color</span>
              <Sparkles className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">#1e293b</div>
            <div className="text-[11px] text-slate-400">Translucent status bar</div>
          </div>
        </div>
      </div>
    </div>
  );
}
