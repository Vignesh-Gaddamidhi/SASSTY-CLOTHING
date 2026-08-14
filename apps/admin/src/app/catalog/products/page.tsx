"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Check,
  Trash2,
  Eye,
  EyeOff,
  Plus,
  ArrowLeft,
  FileSpreadsheet,
  RefreshCw,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface CatalogProductItem {
  id: string;
  title: string;
  sku: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  status: "PUBLISHED" | "DRAFT";
  image: string;
}

export default function CatalogBatchTablePage() {
  const [products, setProducts] = useState<CatalogProductItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [actionMessage, setActionMessage] = useState("");

  const fetchProductsFromApi = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/catalog/all");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setProducts(json.data);
      }
    } catch (err) {
      console.error("Fetch products error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsFromApi();
  }, []);

  // Filtering
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      (p.title && p.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.brand && p.brand.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Multi-Select Handlers
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map((p) => p.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Delete Selected Products via API
  const handleBatchDelete = async () => {
    if (selectedIds.length === 0) return;
    if (
      !confirm(
        `Are you sure you want to permanently delete ${selectedIds.length} selected products?`
      )
    )
      return;

    try {
      const res = await fetch("http://localhost:4001/api/catalog/delete-selected", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });
      const json = await res.json();
      if (json.success) {
        triggerNotification(`Successfully deleted ${selectedIds.length} items from database.`);
        setSelectedIds([]);
        fetchProductsFromApi();
      }
    } catch (err) {
      console.error("Delete products error:", err);
    }
  };

  // Clear All Products via API
  const handleClearAllCatalog = async () => {
    if (!confirm("CRITICAL WARNING: Delete ALL products from the database catalog?")) return;

    try {
      const res = await fetch("http://localhost:4001/api/catalog/clear-all", {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        triggerNotification("All catalog items cleared from database.");
        setSelectedIds([]);
        fetchProductsFromApi();
      }
    } catch (err) {
      console.error("Clear all error:", err);
    }
  };

  const triggerNotification = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(""), 3500);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-slate-100 font-sans p-6">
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
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block font-mono">
            PERSISTENT CATALOG MANAGEMENT
          </span>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
            CATALOG BATCH MANAGEMENT
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={fetchProductsFromApi}
            disabled={loading}
            className="border border-slate-700 bg-[#1e293b] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-slate-800 text-slate-300 transition-colors flex items-center gap-1.5 rounded-lg"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleClearAllCatalog}
            className="border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-red-500/20 text-red-400 transition-colors flex items-center gap-1.5 rounded-lg"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear All Catalog</span>
          </button>

          <Link
            href="/catalog/products/import"
            className="border border-slate-700 bg-[#1e293b] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-slate-800 text-slate-300 transition-colors flex items-center gap-1.5 rounded-lg"
          >
            <FileSpreadsheet className="h-4 w-4 text-indigo-400" />
            <span>Import CSV / JSON</span>
          </Link>
        </div>
      </div>

      {actionMessage && (
        <div className="bg-amber-500/10 border border-amber-500/30 p-4 text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <Check className="h-4 w-4" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Filters & Batch Action Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog title, SKU, brand..."
                className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#0f172a] border border-slate-700 p-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-lg cursor-pointer"
            >
              <option value="ALL">ALL STATUSES ({products.length})</option>
              <option value="PUBLISHED">PUBLISHED ONLY</option>
              <option value="DRAFT">DRAFT ONLY</option>
            </select>
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
            {selectedIds.length} of {filteredProducts.length} Items Selected
          </span>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-indigo-600 text-white p-3.5 rounded-xl flex items-center justify-between shadow-lg border border-indigo-500/30">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-100 font-mono">
              BATCH ACTIONS ({selectedIds.length} SELECTED)
            </span>

            <button
              onClick={handleBatchDelete}
              className="px-4 py-1.5 bg-red-600 text-white hover:bg-red-500 font-bold uppercase tracking-wider flex items-center gap-1.5 rounded-lg transition-colors text-xs"
            >
              <Trash2 className="h-4 w-4" /> Delete Selected ({selectedIds.length})
            </button>
          </div>
        )}
      </div>

      {/* Catalog Table */}
      <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-x-auto text-xs font-mono">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
            <span className="text-slate-400 text-xs font-bold">LOADING DATABASE CATALOG...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-2">
            <p className="text-slate-400 font-bold text-sm">NO PRODUCTS FOUND IN CATALOG</p>
            <p className="text-slate-500 text-xs font-sans">
              Use 'Import CSV / JSON' to upload your own custom inventory.
            </p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase tracking-wider font-bold">
                <th className="p-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={
                      filteredProducts.length > 0 && selectedIds.length === filteredProducts.length
                    }
                    onChange={toggleSelectAll}
                    className="accent-indigo-500 h-4 w-4 cursor-pointer rounded"
                  />
                </th>
                <th className="p-4">Item & Brand</th>
                <th className="p-4">SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4">Base Price (₹)</th>
                <th className="p-4">Stock Level</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {filteredProducts.map((p) => {
                const isSelected = selectedIds.includes(p.id);

                return (
                  <tr
                    key={p.id}
                    className={`hover:bg-slate-800/50 transition-colors ${
                      isSelected ? "bg-indigo-600/10" : ""
                    }`}
                  >
                    <td className="p-4 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectRow(p.id)}
                        className="accent-indigo-500 h-4 w-4 cursor-pointer rounded"
                      />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        {p.image && (
                          <img
                            src={p.image}
                            alt={p.title}
                            className="h-12 w-10 object-cover bg-[#0f172a] border border-slate-700/60 rounded-lg flex-shrink-0"
                          />
                        )}
                        <div>
                          <span className="text-[10px] font-mono text-indigo-400 block">
                            {p.brand}
                          </span>
                          <p className="font-bold uppercase tracking-wider text-white font-sans">
                            {p.title}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-mono font-semibold text-indigo-400">{p.sku}</td>

                    <td className="p-4 font-semibold text-slate-300 font-sans">{p.category}</td>

                    <td className="p-4 font-bold text-white">₹{p.price.toLocaleString("en-IN")}</td>

                    <td className="p-4">
                      <span
                        className={`font-bold ${p.stock < 10 ? "text-amber-400" : "text-white"}`}
                      >
                        {p.stock} Units
                      </span>
                    </td>

                    <td className="p-4 text-center">
                      <span
                        className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest border rounded-full ${
                          p.status === "PUBLISHED"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : "bg-slate-800 text-slate-400 border-slate-700"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
