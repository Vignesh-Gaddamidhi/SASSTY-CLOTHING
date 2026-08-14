"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Store,
  Search,
  Plus,
  Minus,
  Trash2,
  DollarSign,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Receipt,
  User,
} from "lucide-react";

export default function PosTerminalPage() {
  const [catalog, setCatalog] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Cart & Discount State
  const [cart, setCart] = useState<any[]>([]);
  const [discountType, setDiscountType] = useState<"FLAT" | "PERCENTAGE">("FLAT");
  const [discountValue, setDiscountValue] = useState<number>(0);

  // Customer State
  const [customerName, setCustomerName] = useState("Walk-in Customer");
  const [customerPhone, setCustomerPhone] = useState("+91 96189 55691");
  const [customerEmail, setCustomerEmail] = useState("walkin@sassty.com");

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "CARD_POS" | "MANUAL_UPI">("CASH");
  const [cashReceived, setCashReceived] = useState<number>(3000);
  const [terminalNotes, setTerminalNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setCatalog(json.data);
        }
      } catch (err) {
        console.error("Error loading catalog for POS:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, []);

  const addToCart = (prod: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === prod.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === prod.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: prod.id,
          title: prod.title,
          price: prod.price || 1999,
          quantity: 1,
          size: "L",
        },
      ];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  // Pricing calculations
  const rawSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  let computedDiscount =
    discountType === "PERCENTAGE" ? Math.round((rawSubtotal * discountValue) / 100) : discountValue;
  computedDiscount = Math.min(rawSubtotal, computedDiscount);

  const taxableSubtotal = rawSubtotal - computedDiscount;
  const gstTax = Math.round(taxableSubtotal * 0.18);
  const grandTotal = taxableSubtotal + gstTax;
  const changeDue = paymentMethod === "CASH" ? Math.max(0, cashReceived - grandTotal) : 0;

  const handleCheckoutPos = async () => {
    if (cart.length === 0) {
      setErrorMsg("POS Cart is empty. Add garments to complete order.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/orders/pos/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          items: cart,
          customDiscountType: discountType,
          customDiscountValue: discountValue,
          paymentMethod,
          cashReceived: paymentMethod === "CASH" ? cashReceived : grandTotal,
          terminalNotes,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "POS Transaction failed.");
      }

      setReceipt(json.data);
      setCart([]);
      setDiscountValue(0);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to process POS checkout.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCatalog = catalog.filter(
    (p) =>
      (p.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.sku || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4 font-mono">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Dashboard</span>
            </Link>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Store className="h-4 w-4 text-[#D4AF37]" />
              <span>PHYSICAL STORE & PHONE ORDER TERMINAL</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              POS & Draft Order Studio
            </h1>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Modal Receipt */}
        {receipt && (
          <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-3xl font-mono text-xs space-y-3">
            <div className="flex justify-between items-center border-b border-emerald-500/30 pb-2">
              <span className="font-bold text-sm uppercase flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" /> POS Transaction Successful #{receipt.id}
              </span>
              <button onClick={() => setReceipt(null)} className="text-white hover:underline">
                Close Receipt
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px] text-slate-300">
              <div>
                Customer: <strong className="text-white block">{receipt.customerName}</strong>
              </div>
              <div>
                Payment Mode: <strong className="text-white block">{receipt.paymentMethod}</strong>
              </div>
              <div>
                Total Paid:{" "}
                <strong className="text-emerald-400 block text-sm">
                  ₹{receipt.totalAmount.toLocaleString("en-IN")}
                </strong>
              </div>
              <div>
                Change Returned:{" "}
                <strong className="text-amber-400 block text-sm">
                  ₹{receipt.changeDue.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          {/* Left Column: Product Search & Grid */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog by product title or SKU..."
                className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-3 rounded-2xl text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>

            {loading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[550px] overflow-y-auto pr-1">
                {filteredCatalog.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => addToCart(prod)}
                    className="p-3 bg-[#0f172a] border border-slate-700/60 hover:border-indigo-500 rounded-2xl text-left transition-all space-y-2 group"
                  >
                    <img
                      src={
                        prod.image ||
                        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&q=80"
                      }
                      alt={prod.title}
                      className="h-28 w-full object-cover rounded-xl bg-slate-900"
                    />
                    <div>
                      <h4 className="font-bold text-white text-xs font-sans line-clamp-1 group-hover:text-indigo-400">
                        {prod.title}
                      </h4>
                      <div className="text-emerald-400 font-bold text-xs mt-1">
                        ₹{prod.price?.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Cart, Discount & Payment Checkout */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-indigo-400" />
                <span>POS Order Cart ({cart.length})</span>
              </span>
              <button
                onClick={() => setCart([])}
                className="text-[10px] text-red-400 hover:underline"
              >
                Clear
              </button>
            </h2>

            {/* Cart Items List */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {cart.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-xs">
                  Tap garments on the left to add to POS order.
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.productId}
                    className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-2xl flex items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5 flex-1">
                      <div className="font-bold text-white text-xs font-sans line-clamp-1">
                        {item.title}
                      </div>
                      <div className="text-emerald-400 font-bold text-[10px]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.productId, -1)}
                        className="p-1 bg-slate-800 hover:bg-slate-700 rounded-lg"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-bold text-white px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, 1)}
                        className="p-1 bg-slate-800 hover:bg-slate-700 rounded-lg"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="p-1 text-red-400 hover:bg-red-500/10 rounded-lg ml-1"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Discounts & Customer Details */}
            <div className="space-y-3 pt-3 border-t border-slate-700/60">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                    Discount Mode
                  </label>
                  <select
                    value={discountType}
                    onChange={(e: any) => setDiscountType(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2 rounded-xl text-white focus:outline-none"
                  >
                    <option value="FLAT">Flat ₹ Discount</option>
                    <option value="PERCENTAGE">Percentage % Off</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                    Discount Value
                  </label>
                  <input
                    type="number"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(Number(e.target.value))}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2 rounded-xl text-amber-400 font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-bold block">
                  Customer Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-white font-sans text-xs focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Mode Selector */}
            <div className="space-y-3 pt-3 border-t border-slate-700/60">
              <label className="text-[10px] text-slate-400 uppercase font-bold block">
                Select Payment Tender
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("CASH")}
                  className={`p-2.5 border rounded-2xl flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "CASH"
                      ? "bg-slate-950 border-[#D4AF37] text-white"
                      : "bg-[#0f172a] border-slate-700 text-slate-400"
                  }`}
                >
                  <Banknote className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-[10px] font-bold">CASH</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("CARD_POS")}
                  className={`p-2.5 border rounded-2xl flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "CARD_POS"
                      ? "bg-slate-950 border-[#D4AF37] text-white"
                      : "bg-[#0f172a] border-slate-700 text-slate-400"
                  }`}
                >
                  <CreditCard className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-[10px] font-bold">CARD POS</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("MANUAL_UPI")}
                  className={`p-2.5 border rounded-2xl flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === "MANUAL_UPI"
                      ? "bg-slate-950 border-[#D4AF37] text-white"
                      : "bg-[#0f172a] border-slate-700 text-slate-400"
                  }`}
                >
                  <QrCode className="h-4 w-4 text-[#D4AF37]" />
                  <span className="text-[10px] font-bold">MANUAL UPI</span>
                </button>
              </div>

              {paymentMethod === "CASH" && (
                <div className="space-y-1 pt-1">
                  <label className="text-[10px] text-slate-400 uppercase font-bold block">
                    Cash Tendered (₹)
                  </label>
                  <input
                    type="number"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(Number(e.target.value))}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 rounded-xl text-emerald-400 font-bold focus:outline-none text-sm"
                  />
                </div>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Cart Subtotal:</span>
                <span className="text-white">₹{rawSubtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Discount Applied:</span>
                <span className="text-amber-400">-₹{computedDiscount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>GST Tax (18%):</span>
                <span className="text-white">₹{gstTax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold text-white pt-2 border-t border-slate-800">
                <span>Total Payable:</span>
                <span className="text-emerald-400 text-base">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
              {paymentMethod === "CASH" && (
                <div className="flex justify-between text-xs font-bold text-amber-400 pt-1 border-t border-slate-800/60">
                  <span>Change Due to Customer:</span>
                  <span>₹{changeDue.toLocaleString("en-IN")}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleCheckoutPos}
              disabled={isSubmitting || cart.length === 0}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-2xl transition-all shadow-xl flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Store className="h-4 w-4" />
              )}
              <span>Complete POS Order & Issue Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
