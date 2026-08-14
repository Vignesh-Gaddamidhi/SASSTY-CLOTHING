"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  PhoneCall,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  Building2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  orderNumber: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    subject: "general",
    orderNumber: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName || !formData.email || !formData.message) {
      setErrorMessage("Please complete all required fields (*).");
      return;
    }

    setIsSubmitting(true);

    // Simulate inquiry submission API dispatch
    setTimeout(() => {
      const generatedTicket = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketId(generatedTicket);
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        subject: "general",
        orderNumber: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-8 max-w-6xl text-foreground">
      {/* Header Banner */}
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <div className="inline-flex items-center space-x-2 bg-amber-400 text-black px-3 py-1 text-[10px] font-bold uppercase tracking-luxury">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>PRIVATE CLIENT CONCIERGE</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold uppercase tracking-tight">
          GET IN TOUCH WITH US
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-lg font-light leading-relaxed">
          Have a question regarding custom tailoring, shipment status, or private runway viewings?
          Our concierge team is at your service.
        </p>
      </div>

      {/* Main Grid: Left = Contact Info & Map, Right = Inquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Direct Channels & Atelier Map (5 Cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Concierge Channels Card */}
          <div className="border border-border bg-secondary/30 p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold uppercase tracking-wider border-b border-border pb-3">
              ATELIER CONTACT DIRECTORY
            </h2>

            <div className="space-y-5 text-xs">
              {/* Email Channel */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-background border border-border text-amber-500 rounded-none">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-muted-foreground">
                    Client Services Email
                  </p>
                  <a
                    href="mailto:support@sassty.com"
                    className="font-bold text-foreground hover:text-amber-500 transition-colors"
                  >
                    support@sassty.com
                  </a>
                  <p className="text-[11px] text-muted-foreground">
                    Response within 2 business hours
                  </p>
                </div>
              </div>

              {/* VIP Hotline */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-background border border-border text-amber-500 rounded-none">
                  <PhoneCall className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-muted-foreground">
                    VIP Hotline & WhatsApp
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="font-bold text-foreground hover:text-amber-500 transition-colors"
                  >
                    +91 98765 43210
                  </a>
                  <p className="text-[11px] text-muted-foreground">24/7 Dedicated Concierge</p>
                </div>
              </div>

              {/* Flagship Address */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-background border border-border text-amber-500 rounded-none">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-muted-foreground">
                    Flagship Atelier & HQ
                  </p>
                  <p className="font-bold text-foreground leading-relaxed">
                    Plot No. 42, Jubilee Hills, Road No. 36
                    <br />
                    Hyderabad, Telangana - 500033
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-background border border-border text-amber-500 rounded-none">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider text-muted-foreground">
                    Bespoke Suite Hours
                  </p>
                  <p className="font-bold text-foreground">
                    Monday – Saturday: 10:00 AM – 8:00 PM IST
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    By appointment or private invitation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Visual Preview */}
          <div className="border border-border bg-background p-4 space-y-3 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-amber-500" />
                Flagship Location Map
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400">
                Hyderabad Atelier
              </span>
            </div>

            <div className="relative aspect-video w-full bg-secondary overflow-hidden border border-border group">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop"
                alt="SASSTY Flagship Location Map"
                className="h-full w-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4 text-center">
                <a
                  href="https://maps.google.com/?q=Jubilee+Hills+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-amber-400 hover:text-black transition-colors shadow-md flex items-center gap-1.5"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry Submission Form (7 Cols) */}
        <div className="lg:col-span-7 border border-border bg-background p-6 sm:p-10 shadow-sm space-y-6">
          <div className="border-b border-border pb-4">
            <span className="text-[10px] font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400">
              DIRECT INQUIRY FORM
            </span>
            <h2 className="font-serif text-2xl font-bold uppercase tracking-tight text-foreground">
              SUBMIT AN INQUIRY
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12 space-y-6"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400">
                    REFERENCE #{ticketId}
                  </span>
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-tight">
                    INQUIRY DISPATCHED
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Thank you for reaching out. A private concierge specialist has been assigned to
                    your ticket and will respond within 2 hours.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-primary text-primary-foreground px-8 py-3 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-muted-foreground">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full bg-secondary border border-border p-3 font-semibold text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-muted-foreground">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full bg-secondary border border-border p-3 font-semibold text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-muted-foreground">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-secondary border border-border p-3 font-semibold text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  {/* Subject Selector */}
                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-muted-foreground">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-secondary border border-border p-3 font-semibold text-foreground focus:outline-none focus:border-primary cursor-pointer"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="order">Order & Shipment Tracking</option>
                      <option value="tailoring">Bespoke Fitting & Sizing</option>
                      <option value="returns">Returns & Exchanges</option>
                      <option value="press">Press & VIP Partnerships</option>
                    </select>
                  </div>
                </div>

                {/* Optional Order Number */}
                <div className="space-y-1 text-xs">
                  <label className="font-bold uppercase tracking-wider text-muted-foreground">
                    Order Reference Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    placeholder="e.g. SASSTY-8842"
                    className="w-full bg-secondary border border-border p-3 font-semibold text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1 text-xs">
                  <label className="font-bold uppercase tracking-wider text-muted-foreground">
                    Message Details *
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can our concierge assist you today?"
                    className="w-full bg-secondary border border-border p-3 font-semibold text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {errorMessage && (
                  <p className="text-xs font-bold text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-4 w-4" />
                    <span>{errorMessage}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 shadow-md"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? "DISPATCHING TICKETS..." : "SEND CONCIERGE MESSAGE"}</span>
                </button>

                <p className="text-[10px] text-center text-muted-foreground font-semibold uppercase tracking-widest pt-2">
                  Protected by 256-Bit SSL Concierge Encrypted Gateway
                </p>
              </form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
