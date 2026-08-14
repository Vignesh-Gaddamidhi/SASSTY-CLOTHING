"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Search,
  Filter,
  ArrowLeft,
  Clock,
  User,
  CheckCircle2,
  Lock,
  Globe,
  FileText,
  ChevronRight,
  X,
  Sparkles,
  Database,
} from "lucide-react";
import Link from "next/link";

interface AuditLogEntry {
  id: string;
  action: string;
  entity: string;
  entityId: string;
  userEmail: string;
  userName: string;
  ipAddress: string;
  timestamp: string;
  status: "SUCCESS" | "FAILED";
  details: any;
}

const SAMPLE_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "log-901",
    action: "POST_PAYROLL",
    entity: "Payroll",
    entityId: "pay-101",
    userEmail: "vignesh@sassty.com",
    userName: "Vignesh Gaddamidhi",
    ipAddress: "103.152.220.14",
    timestamp: "2026-08-06 14:10:02",
    status: "SUCCESS",
    details: { method: "POST", path: "/api/payroll/execute", netPay: 263000 },
  },
  {
    id: "log-902",
    action: "POST_WALLET",
    entity: "Wallet",
    entityId: "wlt-882",
    userEmail: "vignesh@sassty.com",
    userName: "Vignesh Gaddamidhi",
    ipAddress: "103.152.220.14",
    timestamp: "2026-08-06 13:45:18",
    status: "SUCCESS",
    details: { method: "POST", path: "/api/wallet/credit", amount: 2500, type: "CREDIT_REFUND" },
  },
  {
    id: "log-903",
    action: "POST_TIER_OVERRIDE",
    entity: "CustomerProfile",
    entityId: "cust-101",
    userEmail: "priya.s@sassty.com",
    userName: "Priya Sharma",
    ipAddress: "182.73.101.5",
    timestamp: "2026-08-06 11:20:45",
    status: "SUCCESS",
    details: { method: "POST", path: "/api/tiers/override", newTier: "VIP" },
  },
  {
    id: "log-904",
    action: "POST_ORDER_CAPTURE",
    entity: "Orders",
    entityId: "ORD-20260805-9281",
    userEmail: "pos-terminal-01@sassty.com",
    userName: "POS Checkout Kiosk",
    ipAddress: "49.207.180.92",
    timestamp: "2026-08-05 18:30:12",
    status: "SUCCESS",
    details: { method: "POST", path: "/api/orders/capture", grandTotal: 38736 },
  },
];

export default function AdminAuditLogsPage() {
  const [logs] = useState<AuditLogEntry[]>(SAMPLE_AUDIT_LOGS);
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [entityFilter, setEntityFilter] = useState("ALL");

  const filteredLogs = logs.filter((l) => {
    const matchesSearch =
      l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.ipAddress.includes(searchQuery);

    const matchesEntity = entityFilter === "ALL" || l.entity === entityFilter;
    return matchesSearch && matchesEntity;
  });

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto text-slate-100 font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-4">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
            GOVERNANCE, RISK & AUDIT COMPLIANCE
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            GLOBAL ACTIVITY & SECURITY LOGS
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-[#1e293b] border border-slate-700 px-4 py-2 rounded-xl text-xs flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="font-mono text-emerald-400 font-bold">MUTATION AUDIT: ENABLED</span>
          </div>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" /> Audit Log Entries
          </span>
          <p className="text-xl font-bold text-white font-mono">{logs.length} Logged</p>
          <p className="text-[10px] text-slate-400">100% Write Accountability</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <User className="h-3.5 w-3.5 text-amber-400 text-amber-400" /> Unique Actuators
          </span>
          <p className="text-xl font-bold text-amber-400 font-mono">3 Staff / Terminals</p>
          <p className="text-[10px] text-slate-400">RBAC Verified Users</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-emerald-400" /> IP Whitelist Compliance
          </span>
          <p className="text-xl font-bold text-emerald-400 font-mono">100% Verified</p>
          <p className="text-[10px] text-slate-400">No Unauthorized Tries</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Database className="h-3.5 w-3.5 text-indigo-400" /> Database Engine
          </span>
          <p className="text-xl font-bold text-white font-mono">Prisma ORM</p>
          <p className="text-[10px] text-slate-400">PostgreSQL Immutable Table</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl text-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search action, email, user, IP address..."
            className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl"
          />
        </div>

        <select
          value={entityFilter}
          onChange={(e) => setEntityFilter(e.target.value)}
          className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
        >
          <option value="ALL">All Entity Modules</option>
          <option value="Payroll">Payroll Engine</option>
          <option value="Wallet">Digital Store Wallet</option>
          <option value="CustomerProfile">Customer CRM</option>
          <option value="Orders">Orders & POS</option>
        </select>
      </div>

      {/* Audit Logs Table */}
      <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-hidden text-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
              <th className="p-4">Timestamp & ID</th>
              <th className="p-4">Action & Entity</th>
              <th className="p-4">Actuator / User</th>
              <th className="p-4">IP Address</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Payload Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/60">
            {filteredLogs.map((log) => (
              <tr
                key={log.id}
                onClick={() => setSelectedLog(log)}
                className="hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <td className="p-4 font-mono">
                  <div className="text-white font-bold">{log.timestamp}</div>
                  <span className="text-[10px] text-slate-400">{log.id}</span>
                </td>

                <td className="p-4">
                  <div className="font-mono font-bold text-indigo-400">{log.action}</div>
                  <span className="text-[10px] text-slate-300 font-semibold">
                    {log.entity} • ID: {log.entityId}
                  </span>
                </td>

                <td className="p-4">
                  <div className="font-bold text-white uppercase">{log.userName}</div>
                  <span className="text-[10px] text-slate-400 font-mono">{log.userEmail}</span>
                </td>

                <td className="p-4 font-mono text-emerald-400">{log.ipAddress}</td>

                <td className="p-4 text-center">
                  <span className="text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                    {log.status}
                  </span>
                </td>

                <td className="p-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLog(log);
                    }}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* JSON Payload Inspector Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-xl w-full space-y-5 relative shadow-2xl">
            <button
              onClick={() => setSelectedLog(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="border-b border-slate-700/60 pb-3">
              <span className="text-[10px] font-mono text-indigo-400 uppercase block">
                Audit Entry: {selectedLog.id}
              </span>
              <h2 className="font-serif text-lg font-bold uppercase text-white">
                {selectedLog.action}
              </h2>
              <p className="text-xs text-slate-400">
                {selectedLog.userName} ({selectedLog.userEmail})
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Sanitized Mutation JSON Payload
              </span>
              <pre className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-xl text-emerald-400 font-mono text-xs overflow-x-auto">
                {JSON.stringify(selectedLog.details, null, 2)}
              </pre>
            </div>

            <div className="pt-4 border-t border-slate-700/60 flex justify-end">
              <button
                onClick={() => setSelectedLog(null)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 text-xs font-bold uppercase rounded-xl"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
