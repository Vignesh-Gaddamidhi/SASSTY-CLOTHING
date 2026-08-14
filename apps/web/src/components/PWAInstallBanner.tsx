"use client";

import React, { useState, useEffect } from "react";
import { Download, X, Sparkles } from "lucide-react";

export function PWAInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 max-w-sm bg-card text-card-foreground border border-amber-500/40 p-4 rounded-2xl shadow-2xl space-y-3 font-sans">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center flex-shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-xs uppercase text-foreground">
              Install SASSTY App
            </h4>
            <p className="text-[11px] text-muted-foreground leading-tight">
              Add to home screen for offline catalog browsing & instant drop alerts.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowBanner(false)}
          className="text-muted-foreground hover:text-foreground p-1"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <button
        onClick={handleInstallClick}
        className="w-full bg-primary text-primary-foreground py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md hover:opacity-90"
      >
        <Download className="h-4 w-4" />
        <span>Install App Free</span>
      </button>
    </div>
  );
}
