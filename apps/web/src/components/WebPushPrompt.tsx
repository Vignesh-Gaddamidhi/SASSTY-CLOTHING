"use client";

import React, { useState, useEffect } from "react";
import { Bell, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";

export function WebPushPrompt() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window) {
      setSupported(true);
      if (Notification.permission === "granted") {
        setIsSubscribed(true);
      }
    }
  }, []);

  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/\-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        alert("Push notification permissions were denied.");
        setLoading(false);
        return;
      }

      const vapidRes = await fetch("http://localhost:4001/api/notifications/push/vapid-key");
      const vapidJson = await vapidRes.json();
      const publicVapidKey = vapidJson.vapidKey;

      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicVapidKey),
        });
      }

      await fetch("http://localhost:4001/api/notifications/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "default-user",
          subscription,
        }),
      });

      setIsSubscribed(true);
    } catch (err: any) {
      console.error("Web push subscription error:", err);
      alert(`Subscription Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (!supported) return null;

  return (
    <div className="bg-card border border-border p-6 rounded-2xl space-y-3 shadow-sm font-sans">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bell className="h-5 w-5 text-amber-500" />
          <span className="font-serif font-bold uppercase text-sm text-foreground">
            Mobile & Lock-Screen Push Notifications
          </span>
        </div>

        {isSubscribed && (
          <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            <span>PUSH ACTIVE</span>
          </span>
        )}
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        Receive instant lock-screen alerts for flash drop announcements, back-in-stock
        notifications, and live courier tracking.
      </p>

      {!isSubscribed ? (
        <button
          onClick={handleSubscribe}
          disabled={loading}
          className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold uppercase text-xs tracking-wider flex items-center space-x-2 hover:opacity-90 shadow-sm"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              <span>Enable Mobile Lock-Screen Push</span>
            </>
          )}
        </button>
      ) : (
        <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
          Your browser is currently registered to receive native SASSTY push notifications.
        </p>
      )}
    </div>
  );
}
