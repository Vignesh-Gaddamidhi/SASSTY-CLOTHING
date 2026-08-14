"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Banknote,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  Loader2,
  ChevronRight,
  MapPin,
  BellRing,
  QrCode,
  Copy,
  Check,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useOrderStore } from "@/store/useOrderStore";

type PaymentMethod = "UPI_QR" | "SBI_WIRE" | "COD";

const MERCHANT_PAYMENT_CONFIG = {
  accountName: "VIGNESH GADDAMIDHI / SASSTY CLOTHING",
  bankName: "State Bank of India (SBI)",
  accountNumber: "40982311452",
  ifscCode: "SBIN0001234",
  branch: "Jubilee Hills, Hyderabad",
  upiId: "9618955691@ybl",
};

export default function CheckoutPage() {
  const { getSubtotal, clearCart, items } = useCartStore();
  const { addOrder } = useOrderStore();

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [activeStep, setActiveStep] = useState<1 | 2>(1);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: "Vignesh Gaddamidhi",
    email: "vignesh@example.com",
    phone: "9618955691",
    addressLine: "Flat 402, Jubilee Hills",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500033",
  });

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("UPI_QR");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [utrRefNo, setUtrRefNo] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  const rawSubtotal = getSubtotal();
  const subtotal = rawSubtotal > 0 ? rawSubtotal : 2499;
  const tax = Math.round(subtotal * 0.18);
  const shippingFee = 0;
  const grandTotal = subtotal + tax + shippingFee;

  const upiPayUrl = `upi://pay?pa=${MERCHANT_PAYMENT_CONFIG.upiId}&pn=${encodeURIComponent(
    MERCHANT_PAYMENT_CONFIG.accountName
  )}&am=${grandTotal}&cu=INR&tn=SASSTY%20Clothing%20Order`;

  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
    upiPayUrl
  )}`;

  const copyUpiId = () => {
    navigator.clipboard.writeText(MERCHANT_PAYMENT_CONFIG.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingInfo.fullName || !shippingInfo.addressLine || !shippingInfo.phone) {
      setErrorMessage("Please complete all required delivery fields.");
      return;
    }
    setErrorMessage("");
    setActiveStep(2);
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage("");

    try {
      if ((selectedMethod === "UPI_QR" || selectedMethod === "SBI_WIRE") && !utrRefNo.trim()) {
        throw new Error("Please enter your 12-digit UTR / Bank Reference Number after paying.");
      }

      // POST TO DAY 65 ONLINE ORDER CAPTURE PIPELINE (PORT 4001)
      const res = await fetch("http://localhost:4001/api/orders/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: shippingInfo.fullName,
          customerEmail: shippingInfo.email,
          customerPhone: shippingInfo.phone,
          shippingAddress: {
            addressLine: shippingInfo.addressLine,
            city: shippingInfo.city,
            state: shippingInfo.state,
            postalCode: shippingInfo.postalCode,
          },
          items: items.map((i) => ({
            productId: i.productId,
            title: i.title,
            price: i.price,
            quantity: i.quantity,
            size: i.size || "L",
            color: i.color || "Standard",
          })),
          paymentMethod: selectedMethod,
          gatewayTxId: utrRefNo || `COD-${Date.now().toString().slice(-4)}`,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Order capture failed on server.");
      }

      const orderRef = json.data.id;

      addOrder({
        orderId: orderRef,
        date: new Date().toISOString(),
        status: "PENDING",
        paymentMethod:
          selectedMethod === "UPI_QR"
            ? "Instant UPI (PhonePe / GPay / Paytm)"
            : selectedMethod === "SBI_WIRE"
              ? "SBI Direct Bank Transfer"
              : "Cash on Delivery",
        gatewayTxId: utrRefNo || `COD-${Date.now().toString().slice(-4)}`,
        totalAmount: grandTotal,
        items: items.map((i) => ({
          id: i.productId,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
      });

      setPaymentSuccess({
        transactionRef: orderRef,
        gatewayTxId: utrRefNo || `COD-${Date.now().toString().slice(-4)}`,
        amount: grandTotal,
        method:
          selectedMethod === "UPI_QR"
            ? "Instant UPI Transfer"
            : selectedMethod === "SBI_WIRE"
              ? "SBI Direct Wire"
              : "Cash on Delivery",
        email: shippingInfo.email,
      });

      clearCart();
    } catch (err: any) {
      setErrorMessage(err.message || "Payment authorization failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white py-12 px-4 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-6 gap-4">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1.5 transition-colors mb-1 font-mono"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Menswear Storefront</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-[#D4AF37]" />
              <h1 className="font-serif text-2xl font-bold uppercase tracking-wider text-white">
                SASSTY <span className="text-[#D4AF37] font-light">MENSWEAR CHECKOUT</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono font-bold uppercase tracking-wider">
            <span className={activeStep === 1 ? "text-[#D4AF37]" : "text-slate-500"}>
              1. Delivery
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className={activeStep === 2 ? "text-[#D4AF37]" : "text-slate-500"}>
              2. Real-Time Payment & Direct Bank
            </span>
          </div>
        </div>

        {errorMessage && (
          <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-400 text-xs font-bold uppercase tracking-wider flex items-center gap-3 rounded-xl font-mono">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {paymentSuccess ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-slate-800 p-8 space-y-6 max-w-2xl mx-auto text-center shadow-2xl rounded-3xl"
          >
            <div className="h-16 w-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                PAYMENT RECORDED & ORDER PENDING FULFILLMENT
              </span>
              <h2 className="font-serif text-2xl font-bold text-white uppercase">
                Order #{paymentSuccess.transactionRef} Confirmed
              </h2>
              <p className="text-xs text-slate-400">
                Your inventory reservation has been locked and recorded in store management history.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-5 text-xs space-y-2.5 text-left font-mono rounded-2xl">
              <div className="flex justify-between">
                <span className="text-slate-400">Order Reference:</span>
                <span className="text-white font-bold">{paymentSuccess.transactionRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Bank / UTR Ref No:</span>
                <span className="text-[#D4AF37] font-bold">{paymentSuccess.gatewayTxId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Payment Mode:</span>
                <span className="text-white font-bold">{paymentSuccess.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Amount:</span>
                <span className="text-emerald-400 font-bold">
                  ₹{paymentSuccess.amount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 font-mono">
              <Link
                href="/account"
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all shadow-md"
              >
                View Order History
              </Link>
              <Link
                href="/"
                className="bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all shadow-md"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              {activeStep === 1 && (
                <form
                  onSubmit={handleProceedToPayment}
                  className="bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4 rounded-3xl text-xs font-sans"
                >
                  <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                    <MapPin className="h-4 w-4 text-[#D4AF37]" />
                    <h2 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                      1. Delivery Address Details
                    </h2>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400 block text-[11px] font-mono">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.fullName}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, fullName: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37] rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold uppercase tracking-wider text-slate-400 block text-[11px] font-mono">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={shippingInfo.email}
                        onChange={(e) =>
                          setShippingInfo({ ...shippingInfo, email: e.target.value })
                        }
                        className="w-full bg-slate-950 border border-slate-800 p-3 text-xs text-white rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold uppercase tracking-wider text-slate-400 block text-[11px] font-mono">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.phone}
                        onChange={(e) =>
                          setShippingInfo({ ...shippingInfo, phone: e.target.value })
                        }
                        className="w-full bg-slate-950 border border-slate-800 p-3 text-xs text-white rounded-xl font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold uppercase tracking-wider text-slate-400 block text-[11px] font-mono">
                      Address Line
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.addressLine}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, addressLine: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 p-3 text-xs text-white rounded-xl"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-widest py-4 transition-all mt-4 rounded-2xl flex items-center justify-center space-x-2 font-mono shadow-lg"
                  >
                    <span>Proceed to Real-Time Payment</span>
                    <ArrowLeft className="h-4 w-4 rotate-180" />
                  </button>
                </form>
              )}

              {activeStep === 2 && (
                <div className="bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-6 rounded-3xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center space-x-2">
                      <Building2 className="h-4 w-4 text-[#D4AF37]" />
                      <h2 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                        2. Select Payment & Transfer Account
                      </h2>
                    </div>
                    <button
                      onClick={() => setActiveStep(1)}
                      className="text-[10px] uppercase text-[#D4AF37] hover:underline font-mono"
                    >
                      Edit Address
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedMethod("UPI_QR")}
                      className={`p-3 border text-left space-y-1 rounded-2xl transition-all ${
                        selectedMethod === "UPI_QR"
                          ? "bg-slate-950 border-[#D4AF37] text-white font-bold shadow-md"
                          : "bg-slate-900 border-slate-800 text-slate-400"
                      }`}
                    >
                      <QrCode className="h-4 w-4 text-[#D4AF37]" />
                      <div className="text-[11px] font-bold uppercase">Instant UPI QR</div>
                      <div className="text-[9px] text-emerald-400 font-sans">PhonePe / GPay</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("SBI_WIRE")}
                      className={`p-3 border text-left space-y-1 rounded-2xl transition-all ${
                        selectedMethod === "SBI_WIRE"
                          ? "bg-slate-950 border-[#D4AF37] text-white font-bold shadow-md"
                          : "bg-slate-900 border-slate-800 text-slate-400"
                      }`}
                    >
                      <Building2 className="h-4 w-4 text-[#D4AF37]" />
                      <div className="text-[11px] font-bold uppercase">SBI Direct</div>
                      <div className="text-[9px] text-slate-400 font-sans">Bank Transfer</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMethod("COD")}
                      className={`p-3 border text-left space-y-1 rounded-2xl transition-all ${
                        selectedMethod === "COD"
                          ? "bg-slate-950 border-[#D4AF37] text-white font-bold shadow-md"
                          : "bg-slate-900 border-slate-800 text-slate-400"
                      }`}
                    >
                      <Banknote className="h-4 w-4 text-[#D4AF37]" />
                      <div className="text-[11px] font-bold uppercase">Cash On Delivery</div>
                      <div className="text-[9px] text-slate-400 font-sans">Pay on Arrival</div>
                    </button>
                  </div>

                  <form onSubmit={handleProcessPayment} className="space-y-4 pt-2">
                    {selectedMethod === "UPI_QR" && (
                      <div className="p-5 bg-slate-950 border border-[#D4AF37]/40 rounded-2xl space-y-4 text-xs font-mono">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <span className="font-bold text-[#D4AF37] uppercase flex items-center gap-1.5">
                            <QrCode className="h-4 w-4" /> SCAN TO PAY VIA UPI (INSTANT CREDIT)
                          </span>
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                            ZERO FEE
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-6">
                          <div className="bg-white p-3 rounded-2xl shadow-lg border border-slate-200">
                            <img
                              src={qrImageSrc}
                              alt="UPI Payment QR Code"
                              className="h-44 w-44 object-contain"
                            />
                          </div>

                          <div className="space-y-3 flex-1 text-slate-300">
                            <div className="space-y-1">
                              <span className="text-[10px] text-slate-400 block uppercase">
                                UPI ID / VPA
                              </span>
                              <div className="flex items-center space-x-2">
                                <span className="text-amber-400 font-bold text-sm tracking-wider bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                                  {MERCHANT_PAYMENT_CONFIG.upiId}
                                </span>
                                <button
                                  type="button"
                                  onClick={copyUpiId}
                                  className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all"
                                  title="Copy UPI ID"
                                >
                                  {copiedUpi ? (
                                    <Check className="h-4 w-4 text-emerald-400" />
                                  ) : (
                                    <Copy className="h-4 w-4" />
                                  )}
                                </button>
                              </div>
                            </div>

                            <div className="text-[11px] space-y-1 border-t border-slate-800 pt-2">
                              <div>
                                Account Holder:{" "}
                                <strong className="text-white">
                                  {MERCHANT_PAYMENT_CONFIG.accountName}
                                </strong>
                              </div>
                              <div>
                                Payable Amount:{" "}
                                <strong className="text-emerald-400 text-sm">
                                  ₹{grandTotal.toLocaleString("en-IN")}
                                </strong>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-800 space-y-1">
                          <label className="font-bold uppercase tracking-wider text-slate-400 block text-[11px]">
                            Enter 12-Digit UPI Transaction Ref / UTR No. *
                          </label>
                          <input
                            type="text"
                            required
                            value={utrRefNo}
                            onChange={(e) => setUtrRefNo(e.target.value)}
                            placeholder="e.g. 409812345678"
                            className="w-full bg-slate-900 border border-slate-800 p-3 text-xs text-white font-mono rounded-xl focus:border-[#D4AF37]"
                          />
                        </div>
                      </div>
                    )}

                    {selectedMethod === "SBI_WIRE" && (
                      <div className="p-5 bg-slate-950 border border-[#D4AF37]/40 rounded-2xl space-y-4 text-xs font-mono">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <span className="font-bold text-[#D4AF37] uppercase flex items-center gap-1.5">
                            <Building2 className="h-4 w-4" /> DIRECT BANK ACCOUNT DETAILS
                          </span>
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                            IMPS / NEFT / RTGS
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-300">
                          <div>
                            Bank Name:{" "}
                            <strong className="text-white block">
                              {MERCHANT_PAYMENT_CONFIG.bankName}
                            </strong>
                          </div>
                          <div>
                            Account Name:{" "}
                            <strong className="text-white block">
                              {MERCHANT_PAYMENT_CONFIG.accountName}
                            </strong>
                          </div>
                          <div>
                            Account No:{" "}
                            <strong className="text-amber-400 text-sm block tracking-widest">
                              {MERCHANT_PAYMENT_CONFIG.accountNumber}
                            </strong>
                          </div>
                          <div>
                            IFSC Code:{" "}
                            <strong className="text-amber-400 text-sm block tracking-widest">
                              {MERCHANT_PAYMENT_CONFIG.ifscCode}
                            </strong>
                          </div>
                          <div>
                            Branch:{" "}
                            <strong className="text-white block">
                              {MERCHANT_PAYMENT_CONFIG.branch}
                            </strong>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-800 space-y-1">
                          <label className="font-bold uppercase tracking-wider text-slate-400 block text-[11px]">
                            Enter UTR / Bank Reference Number *
                          </label>
                          <input
                            type="text"
                            required
                            value={utrRefNo}
                            onChange={(e) => setUtrRefNo(e.target.value)}
                            placeholder="e.g. UTR-SBI-987654321"
                            className="w-full bg-slate-900 border border-slate-800 p-3 text-xs text-white font-mono rounded-xl focus:border-[#D4AF37]"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-widest py-4 transition-all rounded-2xl flex items-center justify-center space-x-2 shadow-xl font-mono"
                    >
                      {isProcessing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <BellRing className="h-4 w-4" />
                          <span>
                            Confirm Order & Complete Payment (₹{grandTotal.toLocaleString("en-IN")})
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6 font-mono">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-3">
                  Order Payable Breakdown
                </h2>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span className="text-white">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>GST (18%):</span>
                    <span className="text-white">₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-white pt-2 border-t border-slate-800">
                    <span>Total Payable:</span>
                    <span className="text-emerald-400 text-lg">
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2 text-[10px] text-slate-400">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase">
                    <ShieldCheck className="h-4 w-4" /> Direct Settlement Guarantee
                  </div>
                  <p>
                    All payments made via Instant UPI QR or SBI Wire transfer settle directly into
                    your linked bank account.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
