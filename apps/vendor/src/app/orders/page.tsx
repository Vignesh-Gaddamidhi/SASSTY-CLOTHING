"use client";

import React, { useState, useEffect } from "react";
import {
  Truck,
  PackageCheck,
  CheckCircle2,
  RefreshCw,
  Loader2,
  Boxes,
  Barcode,
  Clock,
  Printer,
  ChevronRight,
} from "lucide-react";

interface FulfillmentItem {
  sku: string;
  title: string;
  qty: number;
  unitPriceInr: number;
  assignedWarehouse: string;
}

interface OrderRecord {
  id: string;
  customerName: string;
  shippingAddress: string;
  items: FulfillmentItem[];
  totalPayoutInr: number;
  fulfillmentStatus: "UNFULFILLED" | "PICKED" | "PACKED" | "SHIPPED";
  trackingNumber?: string;
  orderedAt: string;
}

export default function VendorOrdersPage() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchFulfillmentReport = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/vendor/fulfillment");
      const json = await res.json();
      if (json.success && json.data) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Fetch vendor fulfillment report error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFulfillmentReport();
  }, []);

  const handleStatusUpdate = async (orderId: string, status: "PICKED" | "PACKED" | "SHIPPED") => {
    setUpdatingId(orderId);
    try {
      const res = await fetch("http://localhost:4001/api/vendor/fulfillment/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status }),
      });
      const json = await res.json();
      if (json.success) {
        fetchFulfillmentReport();
      }
    } catch (err) {
      console.error("Update fulfillment status error:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/20 pb-5 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-amber-600 via-[#D4AF37] to-amber-300 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <Truck className="h-6 w-6 font-bold" />
          </div>
          <div>
            <label className="text-[10px] font-mono font-bold uppercase tracking-widest block">
              WAREHOUSE PICK & PACK QUEUE
            </label>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Vendor Order Fulfillment Workspace
            </h1>
          </div>
        </div>

        <button
          onClick={fetchFulfillmentReport}
          disabled={loading}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-lg"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh Order Queue</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Assigned Warehouse Hub
          </label>
          <div className="text-sm font-bold font-mono text-amber-400 flex items-center gap-2">
            <Boxes className="h-4 w-4 text-[#D4AF37]" />
            <span className="truncate">{report?.assignedWarehouse || "Primary Silk Hub A"}</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Vendor-assigned physical inventory location.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Pending Dispatch Queue
          </label>
          <div className="text-2xl font-bold font-mono text-indigo-400 flex items-center gap-2">
            <Clock className="h-5 w-5 text-indigo-400" />
            <span>{report?.totalPendingOrders || 2} Orders</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Orders awaiting pick, pack, or shipping.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">Packed & Labelled</label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <PackageCheck className="h-5 w-5 text-emerald-400" />
            <span>{report?.packedCount || 1} Ready</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Shipping labels generated & ready for pickup.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
          <label className="text-xs font-bold uppercase block font-mono">
            Dispatched & Shipped
          </label>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span>{report?.shippedCount || 1} Handed Off</span>
          </div>
          <p className="text-muted-foreground text-[11px] font-sans">
            Courier barcode scanned and in transit.
          </p>
        </div>
      </div>

      {/* Orders Fulfillment Workspace Table */}
      <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 lg:p-8 space-y-4 shadow-xl">
        <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-slate-700/60 pb-3">
          <Barcode className="h-4 w-4 text-[#D4AF37]" />
          <span>
            Warehouse Assigned Items & Pick/Pack Workflow Queue ({report?.orders?.length || 0})
          </span>
        </label>

        {loading || !report ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        ) : (
          <div className="space-y-4 font-mono text-xs">
            {report.orders.map((order: OrderRecord) => (
              <div
                key={order.id}
                className="p-5 bg-[#0f172a] border border-slate-700/80 rounded-2xl space-y-4"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <span
                        className={`px-2.5 py-0.5 border font-bold rounded text-[10px] ${
                          order.fulfillmentStatus === "SHIPPED"
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : order.fulfillmentStatus === "PACKED"
                              ? "bg-amber-500/10 border-amber-500/30 text-[#D4AF37]"
                              : order.fulfillmentStatus === "PICKED"
                                ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-300"
                                : "bg-slate-800 border-slate-700 text-slate-400"
                        }`}
                      >
                        {order.fulfillmentStatus}
                      </span>
                      <span className="font-bold text-white text-sm">{order.id}</span>
                      <span className="text-muted-foreground text-[11px]">
                        ({order.customerName})
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400">
                      Address: <strong className="text-slate-200">{order.shippingAddress}</strong>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <div className="text-indigo-400 font-bold text-sm">
                      Payout: ₹{order.totalPayoutInr.toLocaleString()}
                    </div>
                    {order.trackingNumber && (
                      <div className="text-[#D4AF37] text-[10px] font-bold">
                        AWB: {order.trackingNumber}
                      </div>
                    )}
                  </div>
                </div>

                {/* Assigned Items List */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase block text-slate-400">
                    Warehouse Items Pick List
                  </label>
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#0b1120] border border-slate-800 rounded-xl flex items-center justify-between text-[11px]"
                    >
                      <div className="space-y-0.5">
                        <div className="font-bold text-white">
                          {item.title} (x{item.qty})
                        </div>
                        <div className="text-muted-foreground text-[10px]">SKU: {item.sku}</div>
                      </div>
                      <div className="text-amber-400 font-bold text-[10px]">
                        {item.assignedWarehouse}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Status Action Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleStatusUpdate(order.id, "PICKED")}
                      disabled={
                        updatingId === order.id || order.fulfillmentStatus !== "UNFULFILLED"
                      }
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                        order.fulfillmentStatus === "UNFULFILLED"
                          ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                          : "bg-slate-800 text-slate-600 cursor-not-allowed"
                      }`}
                    >
                      1. Mark Picked
                    </button>

                    <button
                      onClick={() => handleStatusUpdate(order.id, "PACKED")}
                      disabled={
                        updatingId === order.id ||
                        (order.fulfillmentStatus !== "PICKED" &&
                          order.fulfillmentStatus !== "UNFULFILLED")
                      }
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                        order.fulfillmentStatus === "PICKED" ||
                        order.fulfillmentStatus === "UNFULFILLED"
                          ? "bg-amber-600 hover:bg-amber-500 text-white"
                          : "bg-slate-800 text-slate-600 cursor-not-allowed"
                      }`}
                    >
                      2. Pack & Print Label
                    </button>

                    <button
                      onClick={() => handleStatusUpdate(order.id, "SHIPPED")}
                      disabled={updatingId === order.id || order.fulfillmentStatus === "SHIPPED"}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                        order.fulfillmentStatus !== "SHIPPED"
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                          : "bg-slate-800 text-slate-600 cursor-not-allowed"
                      }`}
                    >
                      3. Hand Off to Courier
                    </button>
                  </div>

                  {order.trackingNumber && (
                    <button
                      onClick={() =>
                        alert(
                          `Printing Shipping Label & Courier Manifest for ${order.id} (${order.trackingNumber})...`
                        )
                      }
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[#D4AF37] rounded-lg text-[10px] font-bold flex items-center space-x-1.5 transition-all"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print Manifest</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
