"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Download,
  Mail,
  Send,
  Loader2,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  FileSpreadsheet,
} from "lucide-react";

interface GeneratedReport {
  reportId: string;
  timestamp: string;
  reportType: string;
  csvContent: string;
  summaryDigest: string;
}

export default function AdminExecutiveReportsStudio() {
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [dispatching, setDispatching] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("vignesh@sassty.com");
  const [dispatchStatus, setDispatchStatus] = useState<string>("");

  const fetchReportData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/reports/generate");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch report error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCsv = () => {
    if (!report) return;
    const blob = new Blob([report.csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `SASSTY_Executive_Report_${report.reportId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDispatchEmail = async () => {
    if (!email) return alert("Please enter a valid executive email recipient.");
    setDispatching(true);
    setDispatchStatus("");

    try {
      const res = await fetch("http://localhost:4001/api/analytics/reports/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: "11111111-1111-1111-1111-111111111111",
          recipients: [email],
        }),
      });

      const json = await res.json();
      if (json.success) {
        setDispatchStatus(json.data.status);
      } else {
        alert(`Dispatch error: ${json.error}`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setDispatching(false);
    }
  };

  useEffect(() => {
    fetchReportData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <FileText className="h-4 w-4" />
              <span>Automated Board & Leadership Intelligence</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Automated Financial & Executive Reports
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleDownloadCsv}
              disabled={!report}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all"
            >
              <Download className="h-4 w-4" />
              <span>Download CSV Report</span>
            </button>

            <button
              onClick={fetchReportData}
              className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
              <span>Compile Fresh Brief</span>
            </button>
          </div>
        </div>

        {/* Email Dispatch Control Card */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
            <Mail className="h-4 w-4 text-indigo-400" />
            <span>Automated Weekly Dispatch Control</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="executive@sassty.com"
              className="w-full sm:w-80 bg-[#0f172a] border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
            />

            <button
              onClick={handleDispatchEmail}
              disabled={dispatching}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all"
            >
              {dispatching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Email Executive Brief</span>
                </>
              )}
            </button>
          </div>

          {dispatchStatus && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-mono flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
              <span>{dispatchStatus}</span>
            </div>
          )}
        </div>

        {/* Executive Summary Brief Visual Container */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Executive Brief Preview</span>
            </h2>
            {report && (
              <span className="text-xs font-mono text-indigo-400 font-bold">
                ID: {report.reportId}
              </span>
            )}
          </div>

          {loading || !report ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Compiling Executive Financial Brief...
              </span>
            </div>
          ) : (
            <pre className="bg-[#0f172a] border border-slate-700/80 rounded-2xl p-6 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner">
              {report.summaryDigest}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
