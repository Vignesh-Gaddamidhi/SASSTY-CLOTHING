"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Sparkles, Loader2 } from "lucide-react";

function InvoiceContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams?.get("orderId") || "SST-ORD-100201";

  const [pdfUrl, setPdfUrl] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (orderId) {
      setLoading(true);
      const url = `http://localhost:4001/api/orders/invoice/${encodeURIComponent(orderId)}`;
      setPdfUrl(url);
      setLoading(false);
    }
  }, [orderId]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-black/10 pb-6 gap-4 font-mono">
        <div className="space-y-1">
          <Link
            href="/account"
            className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:underline inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Account Hub</span>
          </Link>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#D4AF37] uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>GST TAX INVOICE GENERATOR</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold uppercase tracking-tight text-black">
            INVOICE #{orderId}
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href={pdfUrl}
            download={`Invoice-${orderId}.pdf`}
            className="px-5 py-3 bg-black text-[#D4AF37] font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-neutral-800 transition-all flex items-center gap-2 border border-black shadow-md"
          >
            <Download className="h-4 w-4 text-[#D4AF37]" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="bg-neutral-50 border border-black/10 rounded-3xl p-4 shadow-xl min-h-[650px] flex flex-col items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center space-y-3 font-mono text-xs text-neutral-500">
            <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
            <span>Rendering GST Tax Invoice PDF...</span>
          </div>
        ) : (
          <iframe
            src={pdfUrl}
            className="w-full h-[700px] rounded-2xl border border-black/10 shadow-inner bg-white"
            title={`Invoice PDF for ${orderId}`}
          />
        )}
      </div>
    </div>
  );
}

export default function StorefrontInvoicePage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-5xl mx-auto">
        <Suspense
          fallback={
            <div className="py-20 flex flex-col items-center justify-center space-y-3 font-mono text-xs text-neutral-500">
              <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
              <span>Loading Invoice Reader...</span>
            </div>
          }
        >
          <InvoiceContent />
        </Suspense>
      </div>
    </div>
  );
}
