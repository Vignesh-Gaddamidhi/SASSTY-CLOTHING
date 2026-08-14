"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bell,
  ArrowLeft,
  Mail,
  Smartphone,
  MessageSquare,
  SendHorizontal,
  Save,
  Loader2,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { WebPushPrompt } from "@/components/WebPushPrompt";

interface CustomerPreferences {
  emailTransactional: boolean;
  emailMarketing: boolean;
  smsTransactional: boolean;
  smsMarketing: boolean;
  whatsappTransactional: boolean;
  whatsappMarketing: boolean;
  telegramTransactional: boolean;
  pushMarketing: boolean;
}

export default function CustomerPreferenceCenterPage() {
  const [prefs, setPrefs] = useState<CustomerPreferences>({
    emailTransactional: true,
    emailMarketing: true,
    smsTransactional: true,
    smsMarketing: false,
    whatsappTransactional: true,
    whatsappMarketing: true,
    telegramTransactional: false,
    pushMarketing: true,
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const fetchPreferences = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/notifications/preferences");
      const json = await res.json();
      if (json.success && json.data) {
        setPrefs(json.data);
      }
    } catch (err) {
      console.error("Fetch preferences error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPreferences();
  }, []);

  const handleToggle = (key: keyof CustomerPreferences) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSavePreferences = async () => {
    setSaving(true);
    setStatusMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/notifications/preferences/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "default-user",
          preferences: prefs,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatusMsg("Communication preferences and channel opt-outs saved successfully!");
      }
    } catch (err: any) {
      alert(`Save Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full bg-background text-foreground min-h-screen font-sans py-12">
      <div className="container mx-auto px-4 sm:px-8 max-w-4xl space-y-8">
        <Link
          href="/account"
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Account Dashboard</span>
        </Link>

        <div className="border-b border-border pb-6 space-y-2">
          <span className="text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-luxury flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" />
            <span>Granular Channel Consent & Privacy Controls</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-luxury text-foreground">
            Notification & Communication Preferences
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Manage your channel consent opt-ins and opt-outs across Email, SMS, WhatsApp, Telegram,
            and Web Push notifications.
          </p>
        </div>

        {statusMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Web Push Permission Prompt Component */}
        <WebPushPrompt />

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email Options */}
              <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm">
                <div className="flex items-center space-x-2 border-b border-border pb-3">
                  <Mail className="h-5 w-5 text-amber-500" />
                  <span className="font-serif font-bold uppercase text-sm text-foreground">
                    Email Channels
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-foreground block">
                        Order & Transaction Updates
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        Order confirmed, AWB tracking & invoice
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.emailTransactional}
                      onChange={() => handleToggle("emailTransactional")}
                      className="accent-amber-500 h-4 w-4 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-border/60 pt-3">
                    <div>
                      <span className="font-bold text-foreground block">
                        Marketing Drops & Lookbooks
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        New seasonal drops & flash sale alerts
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.emailMarketing}
                      onChange={() => handleToggle("emailMarketing")}
                      className="accent-amber-500 h-4 w-4 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* WhatsApp Options */}
              <div className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm">
                <div className="flex items-center space-x-2 border-b border-border pb-3">
                  <MessageSquare className="h-5 w-5 text-emerald-500" />
                  <span className="font-serif font-bold uppercase text-sm text-foreground">
                    WhatsApp Cloud API
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-foreground block">
                        Instant Order Tracking
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        WhatsApp order milestones & courier alerts
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.whatsappTransactional}
                      onChange={() => handleToggle("whatsappTransactional")}
                      className="accent-emerald-500 h-4 w-4 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-border/60 pt-3">
                    <div>
                      <span className="font-bold text-foreground block">VIP Flash Drops</span>
                      <span className="text-[11px] text-muted-foreground">
                        Exclusive early access via WhatsApp
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.whatsappMarketing}
                      onChange={() => handleToggle("whatsappMarketing")}
                      className="accent-emerald-500 h-4 w-4 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleSavePreferences}
                disabled={saving}
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider flex items-center space-x-2 shadow-md hover:opacity-90 transition-opacity"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Preference Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
