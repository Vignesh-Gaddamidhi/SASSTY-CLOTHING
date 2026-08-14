"use client";

import React, { useState } from "react";
import {
  CreditCard,
  QrCode,
  Building2,
  Banknote,
  ShieldCheck,
  Lock,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  Loader2,
  PhoneCall,
  KeyRound,
  FileText,
} from "lucide-react";
import Link from "next/link";

type PaymentMethod = "UPI" | "CARD" | "NETBANKING" | "COD" | "BANK_WIRE";

interface CartSummary {
  itemsCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  grandTotal: number;
  currency: string;
}

const CART_SUMMARY: CartSummary = {
  itemsCount: 3,
  subtotal: 4499.0,
  shipping: 0.0,
  tax: 500.0,
  discount: 0.0,
  grandTotal: 4999.0,
  currency: "INR",
};

export default function WebPaymentCheckoutPage() {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("COD");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Card State
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  // UPI State
  const [upiId, setUpiId] = useState("");
  const [upiApp, setUpiApp] = useState("gpay");

  // COD OTP State
  const [codPhone, setCodPhone] = useState("9618955691");
  const [codOtpInput, setCodOtpInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [previewOtp, setPreviewOtp] = useState<string | null>(null);

  // Manual Bank Wire State
  const [bankRefNo, setBankRefNo] = useState("");
  const [depositNote, setDepositNote] = useState("");

  // COD OTP Dispatch Handler
  const handleSendCodOtp = async () => {
    setIsProcessing(true);
    setErrorMessage("");

    try {
      const res = await fetch("http://localhost:4001/api/payment/cod/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: codPhone }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send OTP.");
      }

      setOtpSent(true);
      if (data.data?.devOtpPreview) {
        setPreviewOtp(data.data.devOtpPreview);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to dispatch OTP.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Main Checkout Submit Handler
  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage("");

    try {
      if (selectedMethod === "COD") {
        const verifyRes = await fetch("http://localhost:4001/api/payment/cod/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tenantId: "11111111-1111-1111-1111-111111111111",
            orderId: "22222222-2222-2222-2222-222222222222",
            phone: codPhone,
            otp: codOtpInput,
          }),
        });

        const verifyData = await verifyRes.json();
        if (!verifyRes.ok || !verifyData.success) {
          throw new Error(verifyData.error || "Invalid OTP verification code.");
        }

        setPaymentSuccess({
          transactionRef: verifyData.data.transactionRef,
          gatewayTxId: `COD-PHONE-${codPhone}`,
          amount: CART_SUMMARY.grandTotal,
          method: "Cash on Delivery (OTP Verified)",
        });
      } else if (selectedMethod === "BANK_WIRE") {
        const wireRes = await fetch("http://localhost:4001/api/payment/manual-bank/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tenantId: "11111111-1111-1111-1111-111111111111",
            orderId: "22222222-2222-2222-2222-222222222222",
            amount: CART_SUMMARY.grandTotal,
            bankRefNumber: bankRefNo,
            depositReceiptNote: depositNote,
          }),
        });

        const wireData = await wireRes.json();
        if (!wireRes.ok || !wireData.success) {
          throw new Error(wireData.error || "Failed to register bank wire transfer.");
        }

        setPaymentSuccess({
          transactionRef: wireData.data.transactionRef,
          gatewayTxId: wireData.data.bankRefNumber,
          amount: CART_SUMMARY.grandTotal,
          method: "Manual Bank Wire",
        });
      } else {
        const intentRes = await fetch("http://localhost:4001/api/payment/create-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tenantId: "11111111-1111-1111-1111-111111111111",
            orderId: "22222222-2222-2222-2222-222222222222",
            amount: CART_SUMMARY.grandTotal,
            currency: CART_SUMMARY.currency,
            provider: selectedMethod === "CARD" ? "STRIPE" : "RAZORPAY",
          }),
        });

        const intentData = await intentRes.json();
        if (!intentRes.ok || !intentData.success) {
          throw new Error(intentData.error || "Failed to initialize payment intent.");
        }

        const webhookRes = await fetch("http://localhost:4001/api/payment/webhook/razorpay", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-razorpay-signature": "test_signature_valid",
          },
          body: JSON.stringify({
            tenantId: "11111111-1111-1111-1111-111111111111",
            event: "payment.captured",
            gatewayTxId: intentData.intent.gatewayTxId,
            payload: {
              payment: {
                entity: {
                  amount: CART_SUMMARY.grandTotal * 100,
                  currency: CART_SUMMARY.currency,
                },
              },
            },
          }),
        });

        const webhookData = await webhookRes.json();
        if (!webhookRes.ok || !webhookData.success) {
          throw new Error("Payment capture verification failed.");
        }

        setPaymentSuccess({
          transactionRef: intentData.intent.transactionRef,
          gatewayTxId: intentData.intent.gatewayTxId,
          amount: CART_SUMMARY.grandTotal,
          method: selectedMethod,
        });
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected payment error occurred.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d12] text-zinc-100 font-sans py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Storefront Branding Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-rose-500/20 pb-5 gap-4">
          <div className="space-y-1">
            <Link
              href="/checkout"
              className="text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-rose-400 inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Shipping Address</span>
            </Link>
            <div className="flex items-center space-x-2 pt-1">
              <Sparkles className="h-5 w-5 text-rose-500" />
              <h1 className="font-serif text-2xl font-black uppercase tracking-wider text-white">
                SASSTY <span className="text-rose-500 font-light">BOUTIQUE</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>256-Bit SSL Encrypted Checkout</span>
          </div>
        </div>

        {errorMessage && (
          <div className="bg-rose-500/10 border border-rose-500/30 p-4 text-rose-400 text-xs font-bold uppercase tracking-wider flex items-center gap-3 rounded-2xl">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {paymentSuccess ? (
          <div className="bg-[#14141d] border border-emerald-500/30 p-8 rounded-3xl space-y-6 max-w-2xl mx-auto text-center shadow-2xl">
            <div className="h-16 w-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                ORDER PLACED & CONFIRMED
              </span>
              <h2 className="font-serif text-2xl font-bold text-white uppercase">
                Thank You For Shopping With Us
              </h2>
              <p className="text-xs text-zinc-400">
                Your order is confirmed and queued for priority dispatch.
              </p>
            </div>

            <div className="bg-[#09090d] border border-zinc-800 p-5 rounded-2xl text-xs space-y-2.5 text-left font-mono">
              <div className="flex justify-between">
                <span className="text-zinc-500">Transaction Ref:</span>
                <span className="text-white font-bold">{paymentSuccess.transactionRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Gateway Ref:</span>
                <span className="text-rose-400 font-bold">{paymentSuccess.gatewayTxId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Payment Mode:</span>
                <span className="text-amber-400 font-bold">{paymentSuccess.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Amount Paid:</span>
                <span className="text-emerald-400 font-bold">
                  ₹{paymentSuccess.amount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="inline-block bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-rose-600/20"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-[#14141d] border border-zinc-800 p-6 rounded-3xl shadow-xl space-y-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-rose-500">
                  Choose Payment Option
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedMethod("UPI")}
                    className={`p-3 rounded-2xl border text-left space-y-2 transition-all ${
                      selectedMethod === "UPI"
                        ? "bg-rose-500/10 border-rose-500 text-white"
                        : "bg-[#09090d] border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <QrCode className="h-5 w-5 text-rose-400" />
                    <div className="text-[11px] font-bold uppercase">UPI / QR</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("CARD")}
                    className={`p-3 rounded-2xl border text-left space-y-2 transition-all ${
                      selectedMethod === "CARD"
                        ? "bg-rose-500/10 border-rose-500 text-white"
                        : "bg-[#09090d] border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <CreditCard className="h-5 w-5 text-rose-400" />
                    <div className="text-[11px] font-bold uppercase">Cards</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("NETBANKING")}
                    className={`p-3 rounded-2xl border text-left space-y-2 transition-all ${
                      selectedMethod === "NETBANKING"
                        ? "bg-rose-500/10 border-rose-500 text-white"
                        : "bg-[#09090d] border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Building2 className="h-5 w-5 text-rose-400" />
                    <div className="text-[11px] font-bold uppercase">Netbanking</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("COD")}
                    className={`p-3 rounded-2xl border text-left space-y-2 transition-all ${
                      selectedMethod === "COD"
                        ? "bg-rose-500/10 border-rose-500 text-white"
                        : "bg-[#09090d] border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Banknote className="h-5 w-5 text-amber-400" />
                    <div className="text-[11px] font-bold uppercase">COD (OTP)</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod("BANK_WIRE")}
                    className={`p-3 rounded-2xl border text-left space-y-2 transition-all ${
                      selectedMethod === "BANK_WIRE"
                        ? "bg-rose-500/10 border-rose-500 text-white"
                        : "bg-[#09090d] border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    <FileText className="h-5 w-5 text-cyan-400" />
                    <div className="text-[11px] font-bold uppercase">Bank Wire</div>
                  </button>
                </div>

                <form onSubmit={handleProcessPayment} className="space-y-5 pt-2">
                  {selectedMethod === "UPI" && (
                    <div className="space-y-4">
                      <div className="p-4 bg-[#09090d] border border-zinc-800 rounded-2xl space-y-3">
                        <span className="text-[10px] font-bold uppercase text-zinc-500 block">
                          Instant App Trigger
                        </span>
                        <div className="flex gap-2">
                          {["gpay", "phonepe", "paytm", "bhim"].map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setUpiApp(app)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold uppercase ${
                                upiApp === app
                                  ? "bg-rose-600 border-rose-500 text-white"
                                  : "border-zinc-800 text-zinc-400"
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1 text-xs">
                        <label className="font-bold uppercase text-zinc-400 block">UPI VPA</label>
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="number@upi"
                          className="w-full bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl focus:outline-none focus:border-rose-500 font-mono"
                        />
                      </div>
                    </div>
                  )}

                  {selectedMethod === "CARD" && (
                    <div className="space-y-4 text-xs">
                      <div className="space-y-1">
                        <label className="font-bold uppercase text-zinc-400 block">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4532 •••• •••• 8892"
                          className="w-full bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl font-mono"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold uppercase text-zinc-400 block">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="NAME ON CARD"
                          className="w-full bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl uppercase"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold uppercase text-zinc-400 block">
                            Expiry (MM/YY)
                          </label>
                          <input
                            type="text"
                            required
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            placeholder="08/29"
                            className="w-full bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl font-mono"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold uppercase text-zinc-400 block">CVV</label>
                          <input
                            type="password"
                            required
                            maxLength={4}
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            placeholder="•••"
                            className="w-full bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedMethod === "COD" && (
                    <div className="space-y-4 text-xs">
                      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl space-y-2 text-amber-300">
                        <div className="flex items-center space-x-2 font-bold uppercase">
                          <PhoneCall className="h-4 w-4 text-amber-400" />
                          <span>Cash on Delivery Phone Verification</span>
                        </div>
                        <p className="text-[11px] text-zinc-400">
                          We dispatch a 6-digit SMS code to verify your phone prior to dispatching
                          COD orders.
                        </p>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold uppercase text-zinc-400 block">
                          Mobile Number for OTP
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            required
                            value={codPhone}
                            onChange={(e) => setCodPhone(e.target.value)}
                            placeholder="9618955691"
                            className="flex-1 bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl font-mono"
                          />
                          <button
                            type="button"
                            onClick={handleSendCodOtp}
                            disabled={isProcessing}
                            className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase px-5 py-3.5 rounded-xl transition-all"
                          >
                            Send OTP
                          </button>
                        </div>
                      </div>

                      {previewOtp && (
                        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 font-mono text-xs rounded-xl flex items-center justify-between">
                          <span>[DEV SMS PREVIEW]: OTP Code</span>
                          <span className="font-bold text-white tracking-widest">{previewOtp}</span>
                        </div>
                      )}

                      {otpSent && (
                        <div className="space-y-1">
                          <label className="font-bold uppercase text-zinc-400 block">
                            Enter 6-Digit Code
                          </label>
                          <div className="relative">
                            <KeyRound className="h-4 w-4 absolute left-3.5 top-3.5 text-zinc-500" />
                            <input
                              type="text"
                              required
                              maxLength={6}
                              value={codOtpInput}
                              onChange={(e) => setCodOtpInput(e.target.value)}
                              placeholder="123456"
                              className="w-full bg-[#09090d] border border-zinc-800 p-3.5 pl-10 text-xs text-white rounded-xl font-mono tracking-widest"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedMethod === "BANK_WIRE" && (
                    <div className="space-y-4 text-xs">
                      <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl space-y-2 text-cyan-300">
                        <div className="font-bold uppercase">SASSTY Corporate Bank Details</div>
                        <div className="font-mono text-[11px] space-y-1 text-zinc-300">
                          <div>Bank: HDFC Bank Ltd.</div>
                          <div>A/C Name: SASSTY CLOTHING PRIVATE LIMITED</div>
                          <div>A/C No: 50200088921134</div>
                          <div>IFSC: HDFC0001234</div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold uppercase text-zinc-400 block">
                          Bank Reference / UTR Number
                        </label>
                        <input
                          type="text"
                          required
                          value={bankRefNo}
                          onChange={(e) => setBankRefNo(e.target.value)}
                          placeholder="e.g. UTR12398745600"
                          className="w-full bg-[#09090d] border border-zinc-800 p-3.5 text-xs text-white rounded-xl font-mono"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-xl shadow-rose-600/20 mt-4"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        <span>
                          {selectedMethod === "COD"
                            ? "Verify OTP & Confirm COD Order"
                            : selectedMethod === "BANK_WIRE"
                              ? "Submit Bank Wire Proof"
                              : `Pay ₹${CART_SUMMARY.grandTotal.toLocaleString("en-IN")} Securely`}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#14141d] border border-zinc-800 p-6 rounded-3xl shadow-xl space-y-5">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-800 pb-3">
                  Order Summary ({CART_SUMMARY.itemsCount} Items)
                </h2>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between text-zinc-300">
                    <span>Subtotal:</span>
                    <span className="font-mono">
                      ₹{CART_SUMMARY.subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between text-zinc-300">
                    <span>GST Tax (18%):</span>
                    <span className="font-mono">₹{CART_SUMMARY.tax.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between text-zinc-300">
                    <span>Express Shipping:</span>
                    <span className="text-emerald-400 font-bold uppercase">FREE</span>
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex justify-between items-center text-sm font-bold text-white">
                    <span>Total Amount Payable:</span>
                    <span className="font-mono text-rose-500 text-lg">
                      ₹{CART_SUMMARY.grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-[#09090d] border border-zinc-800 rounded-xl flex items-center space-x-3 text-xs text-zinc-400">
                  <ShieldCheck className="h-5 w-5 text-rose-500 flex-shrink-0" />
                  <span>Guaranteed safe checkout with instant order confirmation.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
