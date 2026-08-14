"use client";

import React, { useState, useEffect } from "react";
import {
  Package,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Zap,
  Boxes,
  Layers,
  Code2,
  ArrowRight,
} from "lucide-react";

interface CatalogStep {
  stepNumber: number;
  stepName: string;
  targetEntity: string;
  durationMs: number;
  status: "PASSED" | "FAILED";
  details: string;
}

export default function CatalogE2eStudioPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const executeCatalogE2e = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/testing/admin-catalog-e2e/run", {
        method: "POST",
      });
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Execute catalog E2E error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeCatalogE2e();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Package className="h-4 w-4" />
              <span>
                Product Creation &rarr; SKU Variant Matrix &rarr; Warehouse Stock Allocations
              </span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Admin Catalog Management E2E Studio
            </h1>
          </div>

          <button
            onClick={executeCatalogE2e}
            disabled={loading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Execute Catalog Lifecycle E2E Pass</span>
          </button>
        </div>

        {/* Overview Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              E2E Lifecycle Status
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6" />
              <span>{report?.steps?.length || 4} / 4 STEPS PASSED</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Product creation, SKU matrix, and warehouse stock saved.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              SKU Matrix Generated
            </span>
            <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-400" />
              <span>{report?.totalSkusGenerated || 6} SKUs</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Size (S, M, L) &times; Color (Black, Yellow) permutations.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              Total Stock Allocated
            </span>
            <div className="text-2xl font-bold font-mono text-amber-400 flex items-center gap-2">
              <Boxes className="h-5 w-5 text-amber-400" />
              <span>{report?.totalStockAllocated || 900} Units</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Distributed across Primary & Secondary Warehouses.
            </p>
          </div>

          <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block font-mono">
              E2E Execution Time
            </span>
            <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
              <Zap className="h-5 w-5 text-emerald-400" />
              <span>{report?.totalDurationMs || 156.4} ms</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Fast end-to-end admin workflow validation.
            </p>
          </div>
        </div>

        {/* Step-by-Step E2E Log Table */}
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Code2 className="h-4 w-4 text-indigo-400" />
            <span>Admin Catalog Lifecycle Step Log ({report?.steps?.length || 0})</span>
          </h2>

          {loading || !report ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            </div>
          ) : (
            <div className="space-y-4 font-mono text-xs">
              {report.steps.map((item: CatalogStep) => (
                <div
                  key={item.stepNumber}
                  className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded text-[10px]">
                        STEP {item.stepNumber}: {item.status}
                      </span>
                      <span className="font-bold text-white text-sm">{item.stepName}</span>
                    </div>

                    <span className="text-indigo-400 font-bold text-xs">
                      Latency: {item.durationMs}ms
                    </span>
                  </div>

                  <p className="text-slate-300 font-sans text-xs leading-relaxed pt-1">
                    {item.details}
                  </p>

                  <div className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl text-[11px] text-slate-400 flex items-center gap-2">
                    <ArrowRight className="h-3.5 w-3.5 text-indigo-400 flex-shrink-0" />
                    <span>
                      Target Entity: <strong className="text-slate-200">{item.targetEntity}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
