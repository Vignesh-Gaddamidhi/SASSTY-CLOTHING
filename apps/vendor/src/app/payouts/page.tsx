"use client";

import React, { useState, useEffect } from "react";
import {
  DollarSign,
  CreditCard,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Receipt,
  FileSpreadsheet,
  Download,
  Building2,
  PieChart,
  Zap,
} from "lucide-react";

interface Transaction {
  id: string;
  orderId: string;
  grossSalesInr: number;
  commissionFeeInr: number;
  tdsTaxWithheldInr: number;
  netVendorPayoutInr: number;
  payoutStatus: "SETTLED" | "PENDING_SETTLEMENT" | "PROCESSING";
  settledAt?: string;
  payoutReference?: string;
  createdAt: string;
}

export default function VendorPayoutsPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [settling, setSettling] = useState<boolean>(false);

  const fetchLedger = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/vendor/payouts");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch vendor ledger report error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLedger();
  }, []);

  const handleSettlePending = async () => {
    setSettling(true);
    try {
      const res = await fetch("http://localhost:4001/api/vendor/payouts/settle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendorId: "vendor-8821" }),
      });
      const json = await res.json();
      if (json.success) {
        alert(json.message);
        fetchLedger();
      }
    } catch (err) {
      console.error("Settle payout error:", err);
    } finally {
      setSettling(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/20 pb-5 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <DollarSign className="h-6 w-6 font-bold" />
          </div>
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest block">
              AUTOMATED COMMISSION & TAX LEDGER
            </label>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Vendor Payouts & Revenue Share Workspace
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleSettlePending}
            disabled={settling || !report?.pendingBalanceInr}
            className={`p-2.5 rounded-xl font-bold text-xs transition-all flex items-center space-x-2 shadow-lg ${
              report?.pendingBalanceInr
                ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                : "bg-slate-800 text-slate-500 cursor-not-allowed"
            }`}
          >
            {settling ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Zap className="h-4 w-4 text-amber-300" />
            )}
            <span>
              Settle Pending Balance (₹{report?.pendingBalanceInr?.toLocaleString() || "0"})
            </span>
          </button>

          <button
            onClick={fetchLedger}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Ledger</span>
          </button>
        </div>
      </div>

      {/* Overview Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Pending Payout Balance
          </label>
          <div className="text-2xl font-bold font-mono text-[#D4AF37] flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-[#D4AF37]" />
            <span>₹{report?.pendingBalanceInr?.toLocaleString() || "22,249"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Ready for next NEFT/RTGS batch transfer.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">Total Net Settled</label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span>₹{report?.settledBalanceInr?.toLocaleString() || "37,377"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Transferred to {report?.bankAccountMasked || "HDFC Bank (****8821)"}.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Marketplace Commission (10%)
          </label>
          <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
            <PieChart className="h-5 w-5 text-indigo-400" />
            <span>₹{report?.totalCommissionPaidInr?.toLocaleString() || "6,699"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Automated platform revenue share fee.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            TDS Tax Withheld (1% u/s 194-O)
          </label>
          <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
            <Receipt className="h-5 w-5 text-amber-400" />
            <span>₹{report?.totalTdsWithheldInr?.toLocaleString() || "669.95"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Form 16A tax credit deposited with IT department.
          </p>
        </div>
      </div>

      {/* Payout Transactions Table */}
      <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
          <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-[#D4AF37]" />
            <span>
              Commission Breakdown & Payout Transaction Ledger ({report?.transactions?.length || 0})
            </span>
          </label>

          <button
            onClick={() => alert("Downloading Form 16A & Tax Settled Statement CSV...")}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[#D4AF37] rounded-lg text-[10px] font-bold flex items-center space-x-1.5 transition-all"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Statement CSV</span>
          </button>
        </div>

        {loading || !report ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="space-y-4 font-mono text-xs">
            {report.transactions.map((tx: Transaction) => (
              <div
                key={tx.id}
                className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-2.5 py-0.5 border font-bold rounded text-[10px] ${
                        tx.payoutStatus === "SETTLED"
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-amber-500/10 border-amber-500/30 text-[#D4AF37]"
                      }`}
                    >
                      {tx.payoutStatus}
                    </span>
                    <span className="font-bold text-white text-sm">{tx.id}</span>
                    <span className="text-muted-foreground text-[11px]">(Order: {tx.orderId})</span>
                  </div>

                  <span className="text-emerald-400 font-bold text-sm">
                    Net Payout: ₹{tx.netVendorPayoutInr.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-0.5">
                    <span className="text-muted-foreground block text-[10px]">
                      Gross Sale Amount
                    </span>
                    <div className="text-white font-bold">₹{tx.grossSalesInr.toLocaleString()}</div>
                  </div>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-0.5">
                    <span className="text-muted-foreground block text-[10px]">
                      Commission (10%)
                    </span>
                    <div className="text-indigo-400 font-bold">
                      - ₹{tx.commissionFeeInr.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-0.5">
                    <span className="text-muted-foreground block text-[10px]">
                      TDS u/s 194-O (1%)
                    </span>
                    <div className="text-amber-400 font-bold">
                      - ₹{tx.tdsTaxWithheldInr.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl space-y-0.5">
                    <span className="text-muted-foreground block text-[10px]">
                      Bank UTR Reference
                    </span>
                    <div className="text-slate-300 font-bold truncate">
                      {tx.payoutReference || "Pending Batch"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
