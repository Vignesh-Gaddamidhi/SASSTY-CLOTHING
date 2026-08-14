"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  RefreshCw,
  Loader2,
  Search,
  Award,
  Wallet,
  ArrowLeft,
  Mail,
  Phone,
  Sparkles,
  ArrowUpDown,
  Filter,
  Calendar,
  SlidersHorizontal,
} from "lucide-react";

export default function AdminCustomerDirectoryPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter & Search Controls
  const [searchQuery, setSearchQuery] = useState("");
  const [minSpendFilter, setMinSpendFilter] = useState<string>("0");
  const [minOrdersFilter, setMinOrdersFilter] = useState<string>("0");
  const [accountAgeFilter, setAccountAgeFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<string>("totalSpent");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const fetchDirectoryData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("search", searchQuery);
      if (minSpendFilter && minSpendFilter !== "0") params.append("minSpend", minSpendFilter);
      if (minOrdersFilter && minOrdersFilter !== "0") params.append("minOrders", minOrdersFilter);
      if (accountAgeFilter !== "ALL") params.append("accountAgeDays", accountAgeFilter);
      params.append("sortBy", sortBy);
      params.append("sortOrder", sortOrder);

      const res = await fetch(
        `http://localhost:4001/api/customers/directory?${params.toString()}`,
        { cache: "no-store" }
      );
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setCustomers(json.data);
      }
    } catch (err) {
      console.error("Error fetching customer directory:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDirectoryData();
  }, [searchQuery, minSpendFilter, minOrdersFilter, accountAgeFilter, sortBy, sortOrder]);

  const toggleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const totalLtv = customers.reduce((acc, c) => acc + (c.totalSpent || 0), 0);
  const vipCount = customers.filter((c) => c.tier === "VIP_BLACK" || c.tier === "PLATINUM").length;

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-[1600px] mx-auto space-y-8">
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
              <Users className="h-4 w-4 text-[#D4AF37]" />
              <span>HIGH-PERFORMANCE CLIENT DIRECTORY & LTV AUDIT</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              Admin Customer Directory
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchDirectoryData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold font-mono"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Directory</span>
          </button>
        </div>

        {/* Overview KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-5 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] font-bold block flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" /> Filtered Directory LTV
            </span>
            <div className="text-2xl font-bold text-emerald-400">
              ₹{totalLtv.toLocaleString("en-IN")}
            </div>
          </div>

          <div className="p-5 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] font-bold block flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-amber-400" /> High-Tier VIP Members
            </span>
            <div className="text-2xl font-bold text-amber-400">{vipCount} VIP Clients</div>
          </div>

          <div className="p-5 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] font-bold block flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-indigo-400" /> Filtered Results
            </span>
            <div className="text-2xl font-bold text-white">{customers.length} Accounts</div>
          </div>
        </div>

        {/* Advanced Filter Toolbar */}
        <div className="bg-[#1e293b] border border-slate-700/60 p-4 rounded-2xl space-y-4 font-mono text-xs">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Client Name, Email, Phone, or City..."
                className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 uppercase block font-bold mb-1">
                  Spend Threshold
                </label>
                <select
                  value={minSpendFilter}
                  onChange={(e) => setMinSpendFilter(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-bold text-white rounded-xl focus:outline-none"
                >
                  <option value="0">All Spend Levels</option>
                  <option value="50000">VIP High LTV (&gt; ₹50,000)</option>
                  <option value="25000">Platinum Tier (&gt; ₹25,000)</option>
                  <option value="10000">Gold Tier (&gt; ₹10,000)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase block font-bold mb-1">
                  Order Count
                </label>
                <select
                  value={minOrdersFilter}
                  onChange={(e) => setMinOrdersFilter(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-bold text-white rounded-xl focus:outline-none"
                >
                  <option value="0">All Order Counts</option>
                  <option value="1">At least 1 Purchase</option>
                  <option value="3">Repeat Buyers (3+ Orders)</option>
                  <option value="10">Loyal VIPs (10+ Orders)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase block font-bold mb-1">
                  Account Age
                </label>
                <select
                  value={accountAgeFilter}
                  onChange={(e) => setAccountAgeFilter(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-bold text-white rounded-xl focus:outline-none"
                >
                  <option value="ALL">All Account Ages</option>
                  <option value="30">New Accounts (&lt; 30 Days)</option>
                  <option value="180">Established (&lt; 180 Days)</option>
                  <option value="365">Veterans (&lt; 1 Year)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Data Table */}
        {loading ? (
          <div className="py-20 flex justify-center text-slate-400 font-mono text-xs">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
          </div>
        ) : customers.length === 0 ? (
          <div className="py-16 text-center text-slate-400 font-mono text-xs bg-[#1e293b] border border-slate-700/60 rounded-2xl">
            No customer accounts match the selected filters.
          </div>
        ) : (
          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl overflow-hidden font-mono text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
                  <th className="p-4">Client & Tier</th>
                  <th className="p-4">Contact Info</th>
                  <th
                    className="p-4 cursor-pointer hover:text-white"
                    onClick={() => toggleSort("totalSpent")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Total Spend (LTV)</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                  <th
                    className="p-4 cursor-pointer hover:text-white"
                    onClick={() => toggleSort("orderCount")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Orders</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                  <th
                    className="p-4 cursor-pointer hover:text-white"
                    onClick={() => toggleSort("walletBalance")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Store Wallet</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                  <th
                    className="p-4 cursor-pointer hover:text-white text-right"
                    onClick={() => toggleSort("joinedAt")}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Joined Date</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {customers.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <span className="font-bold text-white text-sm block font-sans">
                        {item.fullName}
                      </span>
                      <span
                        className={`inline-block mt-1 px-2.5 py-0.5 text-[9px] font-bold rounded-full uppercase border ${
                          item.tier === "VIP_BLACK"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : item.tier === "PLATINUM"
                              ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/30"
                              : "bg-slate-700 text-slate-300 border-slate-600"
                        }`}
                      >
                        {item.tier || "SILVER"}
                      </span>
                    </td>

                    <td className="p-4 font-sans space-y-0.5">
                      <div className="text-slate-200 text-xs flex items-center gap-1">
                        <Mail className="h-3 w-3 text-slate-400" /> {item.email}
                      </div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                        <Phone className="h-3 w-3 text-slate-400" /> {item.phone}
                      </div>
                    </td>

                    <td className="p-4 font-mono font-bold text-emerald-400 text-sm">
                      ₹{(item.totalSpent || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="p-4 font-mono text-white font-bold">
                      {item.orderCount || 1} Orders
                    </td>

                    <td className="p-4 font-mono text-amber-400 font-bold">
                      ₹{(item.walletBalance || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="p-4 text-right text-slate-400 text-[10px] font-mono">
                      {item.joinedAt
                        ? new Date(item.joinedAt).toLocaleDateString("en-IN")
                        : "Recent"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
