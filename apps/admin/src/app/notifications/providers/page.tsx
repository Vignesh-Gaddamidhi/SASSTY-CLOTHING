"use client";

import React, { useState, useEffect } from "react";
import {
  BellRing,
  Send,
  Mail,
  MessageSquare,
  Smartphone,
  SendHorizontal,
  Loader2,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

interface LogItem {
  id: string;
  recipient: string;
  channel: string;
  templateCode: string;
  subject?: string;
  status: string;
  providerUsed: string;
  sentAt: string;
}

export default function NotificationProviderStudio() {
  const [channel, setChannel] = useState<string>("EMAIL");
  const [recipient, setRecipient] = useState<string>("vignesh@sassty.com");
  const [templateCode, setTemplateCode] = useState<string>("ORDER_CONFIRMED");
  const [subject, setSubject] = useState<string>("Order #ORD-9281 Confirmed");
  const [bodyText, setBodyText] = useState<string>(
    "Your order for Heavyweight 320 GSM Drop-Shoulder Tee has been confirmed!"
  );

  const [dispatching, setDispatching] = useState<boolean>(false);
  const [dispatchStatus, setDispatchStatus] = useState<string>("");
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [loadingLogs, setLoadingLogs] = useState<boolean>(true);

  const fetchLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await fetch("http://localhost:4001/api/notifications/logs");
      const json = await res.json();
      if (json.success) {
        setLogs(json.data || []);
      }
    } catch (err) {
      console.error("Fetch logs error:", err);
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleTestDispatch = async () => {
    if (!recipient || !bodyText) {
      alert("Recipient and message body are required.");
      return;
    }

    setDispatching(true);
    setDispatchStatus("");
    try {
      const res = await fetch("http://localhost:4001/api/notifications/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          recipient,
          channel,
          templateCode,
          subject,
          bodyText,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setDispatchStatus(
          `Message dispatched via ${json.data.providerUsed} (${json.data.externalMsgId})`
        );
        await fetchLogs();
      }
    } catch (err: any) {
      alert(`Dispatch Error: ${err.message}`);
    } finally {
      setDispatching(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <BellRing className="h-4 w-4" />
              <span>Pluggable Multi-Channel Dispatch Gateway</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Notification Infrastructure & Provider Architecture
            </h1>
          </div>
        </div>

        {dispatchStatus && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            <span>{dispatchStatus}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Dispatch Tester (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Send className="h-4 w-4 text-indigo-400" />
              <span>Multi-Channel Dispatch Tester</span>
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Channel Driver
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: "EMAIL", icon: Mail, label: "Email" },
                    { id: "SMS", icon: Smartphone, label: "SMS" },
                    { id: "WHATSAPP", icon: MessageSquare, label: "WhatsApp" },
                    { id: "TELEGRAM", icon: SendHorizontal, label: "Telegram" },
                  ].map((c) => {
                    const IconComp = c.icon;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setChannel(c.id);
                          if (c.id === "EMAIL") setRecipient("vignesh@sassty.com");
                          else if (c.id === "SMS" || c.id === "WHATSAPP")
                            setRecipient("+919876543210");
                          else if (c.id === "TELEGRAM") setRecipient("@vignesh_g");
                        }}
                        className={`p-2.5 rounded-xl border text-center font-bold text-[10px] uppercase flex flex-col items-center gap-1 transition-all ${
                          channel === c.id
                            ? "bg-indigo-600 text-white border-indigo-500"
                            : "bg-[#0f172a] text-slate-400 border-slate-700/80 hover:text-white"
                        }`}
                      >
                        <IconComp className="h-4 w-4" />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Target Recipient (Email / Phone / Chat ID)
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Template Trigger Code
                </label>
                <input
                  type="text"
                  value={templateCode}
                  onChange={(e) => setTemplateCode(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                />
              </div>

              {channel === "EMAIL" && (
                <div>
                  <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                    Email Subject Line
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white font-mono"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-400 font-bold uppercase text-[10px] mb-1">
                  Message Payload Body
                </label>
                <textarea
                  rows={4}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700/80 rounded-xl p-3 text-white font-mono leading-relaxed"
                />
              </div>

              <button
                onClick={handleTestDispatch}
                disabled={dispatching}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                {dispatching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Dispatch Multi-Channel Payload</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Real-time Audit Logs (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-6 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Real-Time Provider Dispatch Audit Logs ({logs.length})</span>
            </h2>

            {loadingLogs ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="space-y-3 font-mono text-xs">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-1.5"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white font-sans">{log.recipient}</span>
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        {log.channel} • {log.status}
                      </span>
                    </div>

                    <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                      <span>Driver: {log.providerUsed}</span>
                      <span>Template: {log.templateCode}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
