"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  RefreshCw,
  Loader2,
  Search,
  CheckCircle2,
  Clock,
  DollarSign,
  AlertCircle,
  Eye,
} from "lucide-react";

interface OrderRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentMethod: string;
  gatewayTxId: string;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  createdAt: string;
}

export default function AdminOrdersDashboardPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchLiveOrders = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("http://localhost:4001/api/orders", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setOrders(json.data);
      }
    } catch (err) {
      console.error("Error fetching live orders:", err);
      setErrorMsg("Failed to connect to Port 4001 API server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveOrders();
  }, []);

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    setErrorMsg("");
    setSuccessMsg("");
    try {
      const res = await fetch(`http://localhost:4001/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, note: `Admin updated status to ${newStatus}` }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Transition rejected by Order State Machine.");
      }

      setSuccessMsg(json.message);
      setTimeout(() => setSuccessMsg(""), 4000);
      await fetchLiveOrders();
    } catch (err: any) {
      setErrorMsg(err.message || "State transition failed.");
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      (o.id || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.customerName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.customerEmail || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.gatewayTxId || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);
  const activeCount = orders.filter(
    (o) => o.status === "PENDING" || o.status === "PROCESSING"
  ).length;

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-[1600px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4 font-mono">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShoppingBag className="h-4 w-4" />
              <span>FULFILLMENT & ORDER STATE MACHINE</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white font-serif">
              Master Order Directory
            </h1>
          </div>

          <button
            onClick={fetchLiveOrders}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Orders</span>
          </button>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold rounded-2xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5 text-emerald-400" /> Total Revenue
            </span>
            <div className="text-2xl font-bold text-emerald-400">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </div>
          </div>

          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-amber-400" /> Active Orders
            </span>
            <div className="text-2xl font-bold text-amber-400">
              {activeCount} Pending / Processing
            </div>
          </div>

          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" /> Total Orders
            </span>
            <div className="text-2xl font-bold text-white">{orders.length} Records</div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-3 bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl">
          <div className="relative flex-1 font-mono">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Order ID, Customer Name, Email, UTR..."
              className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl"
            />
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none rounded-xl"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">PENDING</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="py-20 flex justify-center text-slate-400 font-mono text-xs">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse font-mono">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
                  <th className="p-4">Order Ref</th>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Payment & Ref</th>
                  <th className="p-4 text-right">Amount</th>
                  <th className="p-4 text-center">State Transition Control</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <Link
                        href={`/orders/${ord.id}`}
                        className="font-bold text-indigo-400 text-sm hover:underline block"
                      >
                        {ord.id}
                      </Link>
                      <span className="text-[10px] text-slate-400 font-sans">
                        {ord.createdAt
                          ? new Date(ord.createdAt).toLocaleDateString("en-IN")
                          : "Recent"}
                      </span>
                    </td>

                    <td className="p-4 font-sans">
                      <div className="font-bold text-white text-xs">{ord.customerName}</div>
                      <div className="text-[10px] text-slate-400">{ord.customerEmail}</div>
                    </td>

                    <td className="p-4">
                      <span className="text-white font-bold block">{ord.paymentMethod}</span>
                      <span className="text-[#D4AF37] text-[10px] block">{ord.gatewayTxId}</span>
                    </td>

                    <td className="p-4 text-right font-bold text-emerald-400 text-sm">
                      ₹{(ord.totalAmount || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="p-4 text-center">
                      <select
                        value={ord.status || "PENDING"}
                        onChange={(e) => handleUpdateStatus(ord.id, e.target.value)}
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-xl border bg-[#0f172a] cursor-pointer focus:outline-none ${
                          ord.status === "DELIVERED"
                            ? "text-emerald-400 border-emerald-500/30"
                            : ord.status === "SHIPPED"
                              ? "text-blue-400 border-blue-500/30"
                              : ord.status === "PROCESSING"
                                ? "text-amber-400 border-amber-500/30"
                                : ord.status === "CANCELLED"
                                  ? "text-red-400 border-red-500/30"
                                  : "text-[#D4AF37] border-[#D4AF37]/30"
                        }`}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>

                    <td className="p-4 text-right">
                      <Link
                        href={`/orders/${ord.id}`}
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all inline-flex items-center gap-1 text-[10px] font-bold uppercase"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Inspect</span>
                      </Link>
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
