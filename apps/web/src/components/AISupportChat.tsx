"use client";

import React, { useState } from "react";
import { Bot, Send, Loader2, Truck, RotateCcw } from "lucide-react";

interface Message {
  sender: "USER" | "BOT";
  text: string;
  orderSummary?: {
    orderNumber: string;
    status: string;
    trackingNumber: string;
    courierName: string;
  };
}

export default function AISupportChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "BOT",
      text: "Hello! I am SASSTY AI Customer Care. Ask me about your order status, tracking, or return policies.",
    },
  ]);
  const [inputQuery, setInputQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSendQuery = async (queryText?: string) => {
    const text = queryText || inputQuery;
    if (!text) return;

    const newMessages: Message[] = [...messages, { sender: "USER", text }];
    setMessages(newMessages);
    setInputQuery("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4001/api/ai/customer-support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          userQuery: text,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setMessages([
          ...newMessages,
          {
            sender: "BOT",
            text: json.data.replyText,
            orderSummary: json.data.orderSummary,
          },
        ]);
      }
    } catch (err) {
      console.error("Support bot error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm max-w-2xl mx-auto font-sans">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center space-x-2 text-foreground font-semibold text-xs uppercase tracking-luxury">
          <Bot className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <span>SASSTY Care Representative</span>
        </div>
        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          ● 24/7 Active
        </span>
      </div>

      {/* Chat Messages */}
      <div className="space-y-3 min-h-[220px] max-h-[340px] overflow-y-auto text-xs p-1">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${m.sender === "USER" ? "items-end" : "items-start"}`}
          >
            <div
              className={`p-3.5 rounded-xl max-w-[85%] leading-relaxed ${
                m.sender === "USER"
                  ? "bg-primary text-primary-foreground font-medium"
                  : "bg-secondary text-secondary-foreground border border-border"
              }`}
            >
              {m.text}

              {/* Embedded Order Tracking Card */}
              {m.orderSummary && (
                <div className="mt-3 p-3 bg-background rounded-lg border border-border text-[11px] space-y-1 font-mono">
                  <div className="flex justify-between items-center font-bold text-foreground">
                    <span>Order #{m.orderSummary.orderNumber}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 uppercase">
                      {m.orderSummary.status}
                    </span>
                  </div>
                  <div className="text-muted-foreground">Carrier: {m.orderSummary.courierName}</div>
                  <div className="text-muted-foreground text-[10px]">
                    Tracking #: {m.orderSummary.trackingNumber}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-muted-foreground text-xs py-2">
            <Loader2 className="h-4 w-4 animate-spin text-amber-600 dark:text-amber-400" />
            <span>AI Care Assistant is looking up records...</span>
          </div>
        )}
      </div>

      {/* Quick Option Pills */}
      <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
        <button
          onClick={() => handleSendQuery("Where is my order?")}
          className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-3 py-1.5 rounded-lg border border-border flex items-center gap-1.5 transition-all font-medium"
        >
          <Truck className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <span>Track Order</span>
        </button>
        <button
          onClick={() => handleSendQuery("What is your return policy?")}
          className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-3 py-1.5 rounded-lg border border-border flex items-center gap-1.5 transition-all font-medium"
        >
          <RotateCcw className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <span>Return Policy</span>
        </button>
      </div>

      {/* Input Field */}
      <div className="flex items-center space-x-2 pt-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask about orders, tracking, or returns..."
          onKeyDown={(e) => e.key === "Enter" && handleSendQuery()}
          className="flex-1 bg-background border border-border rounded-xl px-4 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        />
        <button
          onClick={() => handleSendQuery()}
          disabled={loading}
          className="bg-primary text-primary-foreground p-2.5 rounded-xl hover:opacity-90 transition-opacity"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
