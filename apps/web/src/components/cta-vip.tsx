"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Mail } from "lucide-react";

export function CtaVip() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
    }
  };

  return (
    <section className="bg-primary text-primary-foreground py-20 my-12 border-y border-border/20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 relative z-10 text-center max-w-3xl space-y-6">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold tracking-luxury uppercase text-amber-300 block"
        >
          JOIN THE SASSTY PRIVATE CLUB
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-tight"
        >
          UNLOCK EXCLUSIVE DROPS & PRIVATE ACCESS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed max-w-xl mx-auto"
        >
          Be the first to receive invitations to seasonal runway viewings, early access to limited
          capsule releases, and complimentary personal styling consultations.
        </motion.p>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-4 max-w-md mx-auto"
        >
          {isSubscribed ? (
            <div className="bg-amber-300 text-black p-4 flex items-center justify-center space-x-2 font-medium text-xs uppercase tracking-widest">
              <Check className="h-4 w-4" />
              <span>Welcome to the Private Club. Check your inbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your personal email"
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 text-white pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-amber-300 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="bg-white text-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                REQUEST ACCESS
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
