"use client";

import React, { useState } from "react";
import { Download, Filter, CheckCircle2, ArrowLeft, Search } from "lucide-react";
import Link from "next/link";

interface ExportProductItem {
  id: string;
  title: string;
  sku: string;
  brand: string;
  category: string;
  basePrice: number;
  fabricDetails: string;
  status: string;
}

const CATALOG_DATA: ExportProductItem[] = [
  {
    id: "p1",
    title: "Double-Breasted Cashmere Overcoat",
    sku: "SST-DBCO-2026",
    brand: "ATELIER SASSTY",
    category: "Outerwear",
    basePrice: 28500,
    fabricDetails: "100% Cashmere Wool",
    status: "PUBLISHED",
  },
  {
    id: "p2",
    title: "Heavyweight 320 GSM Drop-Shoulder Tee",
    sku: "SST-TEE-320-2026",
    brand: "SASSTY STREET",
    category: "Tees",
    basePrice: 4200,
    fabricDetails: "100% Heavy Cotton",
    status: "PUBLISHED",
  },
  {
    id: "p3",
    title: "Structured Silk Tuxedo Blazer",
    sku: "SST-TUX-SILK-2026",
    brand: "SASSTY COUTURE",
    category: "Suits",
    basePrice: 22400,
    fabricDetails: "Mulberry Silk",
    status: "DRAFT",
  },
  {
    id: "p4",
    title: "Japanese 14oz Raw Selvedge Denim",
    sku: "NOM-DEN-14OZ-2026",
    brand: "NOMAD TAILORS",
    category: "Denim",
    basePrice: 14500,
    fabricDetails: "14oz Shuttle Loom Denim",
    status: "PUBLISHED",
  },
];

export default function BulkProductExportPage() {
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [exportFormat, setExportFormat] = useState<"csv" | "excel">("csv");
  const [searchQuery, setSearchQuery] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Field toggles
  const [fields, setFields] = useState({
    id: true,
    title: true,
    sku: true,
    brand: true,
    category: true,
    basePrice: true,
    fabricDetails: true,
    status: true,
  });

  const toggleField = (key: keyof typeof fields) => {
    setFields((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredData = CATALOG_DATA.filter((p) => {
    const matchesStatus = selectedStatus === "ALL" || p.status === selectedStatus;
    const matchesQuery =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const handleDownloadExport = () => {
    setIsExporting(true);

    setTimeout(() => {
      // Build selected headers
      const activeFields = (Object.keys(fields) as Array<keyof typeof fields>).filter(
        (f) => fields[f]
      );
      const headers = activeFields.join(",");

      // Build CSV lines
      const csvLines = filteredData.map((item) =>
        activeFields
          .map((f) => {
            const val = item[f];
            return typeof val === "string" ? `"${val}"` : val;
          })
          .join(",")
      );

      const csvContent = [headers, ...csvLines].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `sassty_catalog_export_${selectedStatus.toLowerCase()}_${Date.now()}.${exportFormat === "csv" ? "csv" : "xlsx"}`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-6 gap-4">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
            DATA EXPORT PIPELINE
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            BULK CATALOG EXPORT ENGINE
          </h1>
        </div>

        <button
          onClick={handleDownloadExport}
          disabled={isExporting || filteredData.length === 0}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest disabled:opacity-50 transition-colors flex items-center space-x-2 shadow-md rounded-lg"
        >
          <Download className="h-4 w-4" />
          <span>
            {isExporting ? "GENERATING EXPORT..." : `EXPORT ${filteredData.length} PRODUCTS`}
          </span>
        </button>
      </div>

      {isSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>Catalog export generated and downloaded successfully!</span>
        </div>
      )}

      {/* Export Configurations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Filter & Field Selection (4 Cols) */}
        <div className="lg:col-span-4 border border-slate-700/60 p-6 bg-[#1e293b] space-y-6 shadow-md rounded-2xl h-fit">
          <div className="flex items-center space-x-2 border-b border-slate-700/60 pb-3">
            <Filter className="h-5 w-5 text-indigo-400" />
            <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-white">
              Export Filters
            </h2>
          </div>

          {/* Status Filter */}
          <div className="space-y-1 text-xs">
            <label className="font-bold uppercase tracking-wider text-slate-400">
              Product Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#0f172a] border border-slate-700 p-3 font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
            >
              <option value="ALL">ALL STATUSES ({CATALOG_DATA.length})</option>
              <option value="PUBLISHED">PUBLISHED ONLY</option>
              <option value="DRAFT">DRAFT ONLY</option>
            </select>
          </div>

          {/* Format Selector */}
          <div className="space-y-1 text-xs">
            <label className="font-bold uppercase tracking-wider text-slate-400">File Format</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setExportFormat("csv")}
                className={`py-2.5 text-xs font-bold uppercase tracking-wider border rounded-lg transition-colors ${
                  exportFormat === "csv"
                    ? "bg-indigo-600/20 text-indigo-400 border-indigo-500/30"
                    : "bg-[#0f172a] text-slate-400 border-slate-700 hover:bg-slate-800"
                }`}
              >
                CSV (.csv)
              </button>
              <button
                onClick={() => setExportFormat("excel")}
                className={`py-2.5 text-xs font-bold uppercase tracking-wider border rounded-lg transition-colors ${
                  exportFormat === "excel"
                    ? "bg-indigo-600/20 text-indigo-400 border-indigo-500/30"
                    : "bg-[#0f172a] text-slate-400 border-slate-700 hover:bg-slate-800"
                }`}
              >
                Excel (.xlsx)
              </button>
            </div>
          </div>

          {/* Active Fields Checkboxes */}
          <div className="space-y-2 pt-3 border-t border-slate-700/60 text-xs">
            <label className="font-bold uppercase tracking-wider text-slate-400 block">
              Included Columns
            </label>
            <div className="space-y-2">
              {(Object.keys(fields) as Array<keyof typeof fields>).map((key) => (
                <label
                  key={key}
                  className="flex items-center justify-between p-2.5 border border-slate-700/60 bg-[#0f172a] rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors"
                >
                  <span className="font-semibold uppercase text-slate-200">{key}</span>
                  <input
                    type="checkbox"
                    checked={fields[key]}
                    onChange={() => toggleField(key)}
                    className="accent-indigo-500 h-4 w-4 rounded"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Preview Table (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-700/60 pb-3 gap-2">
            <h2 className="font-serif text-lg font-bold uppercase tracking-wider text-white">
              EXPORT PREVIEW ({filteredData.length} RECORDS)
            </h2>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search record title..."
                className="w-full bg-[#0f172a] border border-slate-700 pl-9 pr-3 py-1.5 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
              />
            </div>
          </div>

          {/* Table */}
          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold">
                  {fields.title && <th className="p-3">Title</th>}
                  {fields.sku && <th className="p-3">SKU</th>}
                  {fields.brand && <th className="p-3">Brand</th>}
                  {fields.basePrice && <th className="p-3">Price (₹)</th>}
                  {fields.status && <th className="p-3 text-center">Status</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                    {fields.title && (
                      <td className="p-3 font-bold uppercase tracking-wider text-white">
                        {item.title}
                      </td>
                    )}
                    {fields.sku && (
                      <td className="p-3 font-mono font-semibold text-indigo-400">{item.sku}</td>
                    )}
                    {fields.brand && <td className="p-3 text-slate-300">{item.brand}</td>}
                    {fields.basePrice && (
                      <td className="p-3 font-bold text-white">
                        ₹{item.basePrice.toLocaleString("en-IN")}
                      </td>
                    )}
                    {fields.status && (
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest border rounded-full ${
                            item.status === "PUBLISHED"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                              : "bg-slate-800 text-slate-400 border-slate-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
