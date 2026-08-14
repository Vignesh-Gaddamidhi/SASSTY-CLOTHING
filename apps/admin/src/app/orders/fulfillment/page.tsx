"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  PackageCheck,
  UserCheck,
  Printer,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Barcode,
  Layers,
} from "lucide-react";

export default function FulfillmentDashboardPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state for task assignment
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [assignedEmployee, setAssignedEmployee] = useState("Ramesh Kumar (Zone A)");
  const [warehouseCode, setWarehouseCode] = useState("WH-HYD-CENTRAL");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [packingSlipModal, setPackingSlipModal] = useState<any>(null);

  const fetchFulfillmentData = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const [taskRes, orderRes] = await Promise.all([
        fetch("http://localhost:4001/api/orders/fulfillment", { cache: "no-store" }),
        fetch("http://localhost:4001/api/orders", { cache: "no-store" }),
      ]);

      const taskJson = await taskRes.json();
      const orderJson = await orderRes.json();

      if (taskJson.success && Array.isArray(taskJson.data)) {
        setTasks(taskJson.data);
      }
      if (orderJson.success && Array.isArray(orderJson.data)) {
        setOrders(orderJson.data);
        if (orderJson.data.length > 0) {
          setSelectedOrderId(orderJson.data[0].id || orderJson.data[0].orderId);
        }
      }
    } catch (err: any) {
      console.error("Error loading fulfillment data:", err);
      setErrorMsg("Failed to connect to Port 4001 API Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFulfillmentData();
  }, []);

  const handleAssignTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId || !assignedEmployee.trim()) {
      setErrorMsg("Select an Order and assign an employee.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:4001/api/orders/fulfillment/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: selectedOrderId,
          assignedEmployee,
          warehouseCode,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Task assignment failed.");
      }

      setSuccessMsg(`Assigned Order #${selectedOrderId} to ${assignedEmployee}`);
      setTimeout(() => setSuccessMsg(""), 4000);
      setTasks((prev) => [json.data, ...prev.filter((t) => t.orderId !== selectedOrderId)]);
      fetchFulfillmentData();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to assign task.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePickItem = async (taskId: string, sku: string, currentPicked: boolean) => {
    try {
      const res = await fetch(
        `http://localhost:4001/api/orders/fulfillment/${taskId}/item-status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sku, picked: !currentPicked }),
        }
      );

      if (res.ok) {
        fetchFulfillmentData();
      }
    } catch (err) {
      console.error("Error toggling pick item:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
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
              <PackageCheck className="h-4 w-4 text-[#D4AF37]" />
              <span>WAREHOUSE FULFILLMENT & PICK-PACK LOGISTICS</span>
            </div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
              Fulfillment & Packing Slip Studio
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchFulfillmentData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Sync Dispatch</span>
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

        {/* Digital Packing Slip Modal */}
        {packingSlipModal && (
          <div className="p-6 bg-white text-slate-950 rounded-3xl space-y-4 font-mono text-xs shadow-2xl border border-slate-300">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] text-slate-500 font-bold block">
                  SASSTY LOGISTICS DIGITAL PACKING SLIP
                </span>
                <strong className="text-base font-serif text-slate-900">
                  {packingSlipModal.packingSlipCode}
                </strong>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-bold flex items-center gap-1"
                >
                  <Printer className="h-3.5 w-3.5" /> Print Slip
                </button>
                <button
                  onClick={() => setPackingSlipModal(null)}
                  className="text-slate-500 hover:text-black font-bold"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-[11px]">
              <div>
                Order Ref:{" "}
                <strong className="block text-indigo-600">{packingSlipModal.orderId}</strong>
              </div>
              <div>
                Assigned Staff:{" "}
                <strong className="block">{packingSlipModal.assignedEmployee}</strong>
              </div>
              <div>
                Warehouse: <strong className="block">{packingSlipModal.warehouseCode}</strong>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-3">
              <span className="font-bold text-[10px] uppercase text-slate-500">
                Pick Checklist Items
              </span>
              {packingSlipModal.pickingList?.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
                >
                  <div>
                    <span className="font-bold block text-slate-900">{item.title}</span>
                    <span className="text-[10px] text-amber-700">
                      SKU: {item.sku} | Shelf: {item.shelfLocation}
                    </span>
                  </div>
                  <div className="font-bold text-slate-900">Qty: {item.qty}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
          {/* Assignment Panel */}
          <form
            onSubmit={handleAssignTask}
            className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-[#D4AF37]" />
              <span>Assign Pick-Pack Warehouse Task</span>
            </h2>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">
                Select Target Order *
              </label>
              <select
                value={selectedOrderId}
                onChange={(e) => setSelectedOrderId(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white font-bold focus:outline-none"
              >
                {orders.map((ord) => (
                  <option key={ord.id} value={ord.id}>
                    #{ord.id} - {ord.customerName} (₹{ord.totalAmount?.toLocaleString("en-IN")})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">
                Warehouse Pick Employee *
              </label>
              <select
                value={assignedEmployee}
                onChange={(e) => setAssignedEmployee(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-white focus:outline-none"
              >
                <option value="Ramesh Kumar (Zone A - Shelf 04)">Ramesh Kumar (Zone A)</option>
                <option value="Suresh Verma (Zone B - Outerwear)">Suresh Verma (Zone B)</option>
                <option value="Anil Reddy (Zone C - Freight)">Anil Reddy (Zone C)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold uppercase text-slate-400 block">Facility Code</label>
              <input
                type="text"
                value={warehouseCode}
                onChange={(e) => setWarehouseCode(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 p-3 rounded-xl text-amber-400 font-bold uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <PackageCheck className="h-4 w-4" />
                  <span>Assign Task & Build Packing Slip</span>
                </>
              )}
            </button>
          </form>

          {/* Active Tasks & Checklists */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 p-6 rounded-3xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3 flex items-center justify-between">
              <span>Active Warehouse Tasks ({tasks.length})</span>
            </h2>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
            ) : tasks.length === 0 ? (
              <div className="py-16 text-center text-slate-400">
                No warehouse pick tasks assigned.
              </div>
            ) : (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-2 gap-2">
                      <div>
                        <span className="text-amber-400 font-bold block">
                          Order #{task.orderId}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Staff: {task.assignedEmployee}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setPackingSlipModal(task)}
                          className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all text-[10px] font-bold uppercase flex items-center gap-1"
                        >
                          <Printer className="h-3.5 w-3.5 text-indigo-400" /> Slip
                        </button>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded border ${
                            task.status === "PACKED"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                              : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">
                        Picking Item Checklist
                      </span>
                      {task.pickingList?.map((item: any, idx: number) => (
                        <div
                          key={idx}
                          className="p-2 bg-[#1e293b] rounded-xl flex items-center justify-between text-[11px]"
                        >
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={Boolean(item.picked)}
                              onChange={() => togglePickItem(task.id, item.sku, item.picked)}
                              className="h-4 w-4 rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-0 cursor-pointer"
                            />
                            <span
                              className={
                                item.picked
                                  ? "line-through text-slate-500 font-sans"
                                  : "text-white font-sans font-bold"
                              }
                            >
                              {item.title} (Qty: {item.qty})
                            </span>
                          </div>
                          <span className="text-[10px] text-amber-400 font-mono">
                            Location: {item.shelfLocation}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
