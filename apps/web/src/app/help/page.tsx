"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  Truck,
  RotateCcw,
  Ruler,
  CreditCard,
  HelpCircle,
  Mail,
  MessageSquare,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

interface FaqItem {
  id: string;
  category: "shipping" | "returns" | "sizing" | "payments";
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  // Shipping & Delivery
  {
    id: "f-1",
    category: "shipping",
    question: "How long does express worldwide shipping take?",
    answer:
      "All domestic orders are delivered within 2–4 business days via DHL Express or FedEx International Priority. International deliveries typically take 3–5 business days depending on customs clearance.",
  },
  {
    id: "f-2",
    category: "shipping",
    question: "Is shipping free on luxury orders?",
    answer:
      "We offer complimentary express worldwide shipping on all orders over ₹5,000. For orders under ₹5,000, a flat express shipping fee of ₹350 applies.",
  },
  {
    id: "f-3",
    category: "shipping",
    question: "How do I track my live shipment status?",
    answer:
      "Once your order is dispatched from our atelier, you will receive an email with your DHL/FedEx waybill tracking ID. You can also track your package anytime on our public /track-order page.",
  },

  // Returns & Exchanges
  {
    id: "f-4",
    category: "returns",
    question: "What is the SASSTY return & exchange policy?",
    answer:
      "We offer a 14-day complimentary return and exchange window from the date of package delivery. Items must be unworn, unwashed, and in original condition with all security tags intact.",
  },
  {
    id: "f-5",
    category: "returns",
    question: "How do I initiate a return pickup?",
    answer:
      "To request a return or size exchange, navigate to your Account Dashboard under 'Order History' or contact our concierge team at support@sassty.com. We will arrange a door-step courier pickup.",
  },

  // Sizing & Fit Predictor
  {
    id: "f-6",
    category: "sizing",
    question: "How do I choose the correct garment size?",
    answer:
      "Each product page includes a dedicated 'Size Guide & Fit Predictor' modal with precise measurements in CM and Inches across chest, waist, hips, and shoulders. You can also view our relaxed vs. tailored fit notes.",
  },
  {
    id: "f-7",
    category: "sizing",
    question: "What does 'GSM' mean in tee and hoodie product descriptions?",
    answer:
      "GSM stands for 'Grams per Square Meter'—a measure of fabric density and weight. Our streetwear tees feature heavyweight 320 GSM organic cotton, while our hoodies use dense 450 GSM French terry fleece.",
  },

  // Payments & Security
  {
    id: "f-8",
    category: "payments",
    question: "Which payment methods are accepted?",
    answer:
      "We accept all major international Credit & Debit cards (Visa, Mastercard, American Express), UPI payments, Net Banking, and Apple Pay. All transactions are protected by 256-Bit SSL Encryption.",
  },
  {
    id: "f-9",
    category: "payments",
    question: "Are customs duties and import taxes included?",
    answer:
      "Yes! For all international destinations, import duties and taxes are pre-calculated at checkout so there are zero surprise charges upon delivery.",
  },
];

type CategoryFilter = "all" | "shipping" | "returns" | "sizing" | "payments";

export default function HelpCenterPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>("f-1");

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  // Filter FAQ items by active category & search query
  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12 sm:px-8 max-w-5xl text-foreground">
      {/* Header Banner */}
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <div className="inline-flex items-center space-x-2 bg-amber-400 text-black px-3 py-1 text-[10px] font-bold uppercase tracking-luxury">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>SASSTY CONCIERGE & HELP CENTER</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-tight">
          FREQUENTLY ASKED QUESTIONS
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-lg font-light leading-relaxed">
          Search our comprehensive luxury guide covering express shipping, worldwide returns,
          garment sizing, and secure checkout.
        </p>

        {/* Search Input Bar */}
        <div className="relative w-full max-w-md pt-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground mt-1" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs (e.g. shipping time, size, return)..."
            className="w-full bg-secondary border border-border pl-10 pr-4 py-3 text-xs font-semibold text-foreground focus:outline-none focus:border-primary transition-colors shadow-sm"
          />
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-xs font-bold uppercase tracking-wider">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-5 py-2.5 border transition-all ${
            activeCategory === "all"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-background text-foreground hover:bg-secondary"
          }`}
        >
          All Topics ({FAQ_DATA.length})
        </button>

        <button
          onClick={() => setActiveCategory("shipping")}
          className={`px-5 py-2.5 border transition-all flex items-center gap-2 ${
            activeCategory === "shipping"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-background text-foreground hover:bg-secondary"
          }`}
        >
          <Truck className="h-3.5 w-3.5" />
          <span>Shipping & Delivery</span>
        </button>

        <button
          onClick={() => setActiveCategory("returns")}
          className={`px-5 py-2.5 border transition-all flex items-center gap-2 ${
            activeCategory === "returns"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-background text-foreground hover:bg-secondary"
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Returns & Exchanges</span>
        </button>

        <button
          onClick={() => setActiveCategory("sizing")}
          className={`px-5 py-2.5 border transition-all flex items-center gap-2 ${
            activeCategory === "sizing"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-background text-foreground hover:bg-secondary"
          }`}
        >
          <Ruler className="h-3.5 w-3.5" />
          <span>Sizing & Fit</span>
        </button>

        <button
          onClick={() => setActiveCategory("payments")}
          className={`px-5 py-2.5 border transition-all flex items-center gap-2 ${
            activeCategory === "payments"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-background text-foreground hover:bg-secondary"
          }`}
        >
          <CreditCard className="h-3.5 w-3.5" />
          <span>Payments & Duties</span>
        </button>
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-4 max-w-3xl mx-auto mb-16">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="border border-border bg-background shadow-sm overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left flex justify-between items-center hover:bg-secondary/40 transition-colors"
                >
                  <span className="font-bold text-xs sm:text-sm uppercase tracking-wider text-foreground pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-border/60 bg-secondary/20 p-5 text-xs text-muted-foreground leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 space-y-3">
            <p className="text-sm font-bold uppercase tracking-wider text-foreground">
              No matching help topics found
            </p>
            <p className="text-xs text-muted-foreground">
              Try searching for "shipping", "size", or "return", or contact our 24/7 Concierge team.
            </p>
          </div>
        )}
      </div>

      {/* Concierge Support Block */}
      <div className="border border-border bg-secondary/30 p-8 sm:p-10 text-center max-w-3xl mx-auto space-y-6">
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400">
            NEED PERSONAL ASSISTANCE?
          </span>
          <h3 className="font-serif text-2xl font-bold uppercase tracking-tight text-foreground">
            24/7 PRIVATE CLIENT CONCIERGE
          </h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
            Our luxury styling and support specialists are available round-the-clock for personal
            fit advice and order inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold uppercase tracking-wider">
          <a
            href="mailto:support@sassty.com"
            className="flex items-center justify-center space-x-2 bg-background border border-border p-4 hover:border-primary transition-colors"
          >
            <Mail className="h-4 w-4 text-amber-500" />
            <span>Email Support</span>
          </a>

          <Link
            href="/track-order"
            className="flex items-center justify-center space-x-2 bg-background border border-border p-4 hover:border-primary transition-colors"
          >
            <Truck className="h-4 w-4 text-amber-500" />
            <span>Track Order</span>
          </Link>

          <a
            href="tel:+919876543210"
            className="flex items-center justify-center space-x-2 bg-background border border-border p-4 hover:border-primary transition-colors"
          >
            <PhoneCall className="h-4 w-4 text-amber-500" />
            <span>VIP Hotline</span>
          </a>
        </div>
      </div>
    </div>
  );
}
