"use client";

import React, { useState } from "react";
import { Bell, X, CheckCircle2, ShieldCheck, Send, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NotificationDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  const notifications = [
    {
      id: "n1",
      title: "SBI Direct Wire Verification System Active",
      description:
        "SBI A/C: 40982311452 (IFSC: SBIN0001234) is live for direct customer checkout payments.",
      time: "Just now",
      icon: ShieldCheck,
      color: "text-emerald-600",
    },
    {
      id: "n2",
      title: "Store Owner Instant Order Alerts Enabled",
      description: "Automated notification dispatches trigger upon new menswear order placement.",
      time: "2 mins ago",
      icon: Send,
      color: "text-[#D4AF37]",
    },
    {
      id: "n3",
      title: "Express Delivery Worldwide Active",
      description: "Complimentary worldwide shipping unlocked for all orders above ₹5,000.",
      time: "1 hour ago",
      icon: Truck,
      color: "text-indigo-600",
    },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2 text-slate-800 hover:text-[#D4AF37] transition-colors"
        aria-label="Order Notifications"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#D4AF37] animate-ping" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-white border-l border-slate-200 shadow-2xl p-6 flex flex-col justify-between font-sans"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center space-x-2 font-serif">
                    <Bell className="h-5 w-5 text-[#D4AF37]" />
                    <h3 className="font-bold text-slate-900 uppercase">
                      Order Alerts & System Activity
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-900 rounded-lg"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {notifications.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <IconComp className={`h-4 w-4 ${item.color}`} />
                            <span className="font-bold text-slate-900 text-xs font-sans">
                              {item.title}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400">{item.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 font-sans leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 text-center font-mono text-[10px] text-slate-500">
                SASSTY CLOTHING PRIVATE LIMITED • STORE NOTIFICATIONS
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
