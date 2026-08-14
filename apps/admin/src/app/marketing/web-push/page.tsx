"use client";

import React, { useState, useEffect } from "react";
import {
  BellRing,
  Send,
  Sparkles,
  Loader2,
  CheckCircle2,
  Users,
  Flame,
  Zap,
  Globe,
  Radio,
} from "lucide-react";

export default function AdminWebPushStudio() {
  const [subscriberCount, setSubscriberCount] = useState<number>(0);
  const [loadingCount, setLoadingCount] = useState<boolean>(true);

  // Form State
  const [title, setTitle] = useState<string>("🔥 Festive Flash Sale Live! 30% OFF");
  const [body, setBody] = useState<string>(
    "Limited collection drop is now live. Use code FESTIVE30 at checkout before stock runs out!"
  );
  const [url, setUrl] = useState<string>("http://localhost:3000/collections");

  const [dispatching, setDispatching] = useState<boolean>(false);
  const [resultMessage, setResultMessage] = useState<string>("");

  const fetchSubscribers = async () => {
    setLoadingCount(true);
    try {
      const res = await fetch("http://localhost:4001/api/marketing/push/subscribers");
      const json = await res.json();
      if (json.success) {
        setSubscriberCount(json.subscriberCount);
      }
    } catch (err) {
      console.error("Subscriber fetch error:", err);
    } finally {
      setLoadingCount(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleBroadcastPush = async (e: React.FormEvent) => {
    e.preventDefault();
    setDispatching(true);
    setResultMessage("");

    try {
      const res = await fetch("http://localhost:4001/api/marketing/push/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          title,
          body,
          url,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setResultMessage(json.data.message);
        await fetchSubscribers();
      } else {
        alert(`Dispatch failed: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setDispatching(false);
    }
  };

  // Helper to seed a demo push subscription into PostgreSQL
  const handleSeedDemoSubscriber = async () => {
    try {
      const res = await fetch("http://localhost:4001/api/marketing/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          userId: "22222222-2222-2222-2222-222222222222",
          endpoint: `https://fcm.googleapis.com/fcm/send/demo-${Date.now()}`,
          keys: {
            p256dh: "BEl62iUYgUivxIkv69yViEuiBIa-Ib9-skVEunx-demo-p256dh",
            auth: "demo-auth-secret-key",
          },
        }),
      });

      if (res.ok) {
        await fetchSubscribers();
      }
    } catch (err: any) {
      alert(`Seed failed: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-700/60 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Radio className="h-4 w-4" />
              <span>Real-Time Browser Outreach</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Web Push Notification Dispatcher
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Broadcast instant browser alerts to subscribed customers for flash sales, exclusive
              product drops, and promo launches.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSeedDemoSubscriber}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
            >
              + Seed Demo Subscriber
            </button>
          </div>
        </div>

        {/* Metrics Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Active Push Subscribers</span>
              <Users className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-white">
              {loadingCount ? (
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              ) : (
                subscriberCount
              )}
            </div>
            <p className="text-[11px] text-slate-400">Opted-in desktop & mobile browser targets.</p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Delivery Protocol</span>
              <Globe className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-xl font-extrabold font-mono text-emerald-400">
              W3C Push / VAPID
            </div>
            <p className="text-[11px] text-slate-400">Encrypted payload delivery standard.</p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
              <span>Average Click Rate</span>
              <Zap className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-amber-400">18.4%</div>
            <p className="text-[11px] text-slate-400">Instant customer engagement on web.</p>
          </div>
        </div>

        {/* Dispatcher Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column (7 Cols) */}
          <form
            onSubmit={handleBroadcastPush}
            className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-5 shadow-xl"
          >
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Flame className="h-4 w-4 text-indigo-400" />
              <span>Compose Web Push Broadcast</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Notification Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Push Body Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Target CTA URL</label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={dispatching}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                {dispatching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Dispatch Push Broadcast Now</span>
                  </>
                )}
              </button>

              {resultMessage && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-bold flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                  <span>{resultMessage}</span>
                </div>
              )}
            </div>
          </form>

          {/* Device Mockup Column (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Live Browser Preview</span>
            </h3>

            {/* Desktop Notification OS Mockup */}
            <div className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-4 space-y-2 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[10px] text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <BellRing className="h-3 w-3 text-indigo-400" />
                  <span className="font-bold text-slate-300">SASSTY CLOTHING</span>
                </div>
                <span>Just Now</span>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-sm text-white">{title || "Notification Title"}</h4>
                <p className="text-xs text-slate-300 leading-snug">
                  {body || "Notification body text..."}
                </p>
              </div>

              <div className="pt-2 text-[10px] font-mono text-indigo-400 flex items-center gap-1">
                <span>Clicking opens:</span>
                <span className="underline truncate">{url}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
