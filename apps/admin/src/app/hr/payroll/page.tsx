"use client";

import React, { useState } from "react";
import {
  DollarSign,
  FileSpreadsheet,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Users,
  Search,
  Building2,
  X,
  CreditCard,
  Printer,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

interface PayslipEntry {
  id: string;
  employeeCode: string;
  employeeName: string;
  department: string;
  monthYear: string;
  baseSalary: number;
  overtimePay: number;
  allowances: number;
  leaveDeduction: number;
  statutoryDeductions: number;
  netPay: number;
  status: "DRAFT" | "PROCESSING" | "APPROVED" | "PAID";
  paymentDate?: string;
}

const INITIAL_PAYSLIPS: PayslipEntry[] = [
  {
    id: "pay-101",
    employeeCode: "SST-EMP-001",
    employeeName: "Vignesh Gaddamidhi",
    department: "Management",
    monthYear: "July 2026",
    baseSalary: 250000,
    overtimePay: 0,
    allowances: 15000,
    leaveDeduction: 0,
    statutoryDeductions: 2000,
    netPay: 263000,
    status: "PAID",
    paymentDate: "2026-07-31",
  },
  {
    id: "pay-102",
    employeeCode: "SST-EMP-014",
    employeeName: "Rajesh Kumar",
    department: "Warehouse & Fulfillment",
    monthYear: "July 2026",
    baseSalary: 85000,
    overtimePay: 6140, // 10 hrs OT
    allowances: 5000,
    leaveDeduction: 0,
    statutoryDeductions: 2000,
    netPay: 94140,
    status: "PAID",
    paymentDate: "2026-07-31",
  },
  {
    id: "pay-103",
    employeeCode: "SST-EMP-042",
    employeeName: "Anil Verma",
    department: "Customer Support",
    monthYear: "July 2026",
    baseSalary: 48000,
    overtimePay: 0,
    allowances: 2000,
    leaveDeduction: 1846, // 1 day unpaid leave
    statutoryDeductions: 1800,
    netPay: 46354,
    status: "APPROVED",
  },
];

export default function AdminPayrollManagementPage() {
  const [payslips, setPayslips] = useState<PayslipEntry[]>(INITIAL_PAYSLIPS);
  const [selectedPayslip, setSelectedPayslip] = useState<PayslipEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [notification, setNotification] = useState("");

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleDisburseSalary = (id: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setPayslips((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "PAID", paymentDate: today } : p))
    );
    if (selectedPayslip && selectedPayslip.id === id) {
      setSelectedPayslip((prev) => (prev ? { ...prev, status: "PAID", paymentDate: today } : null));
    }
    triggerNotification("Salary disbursed successfully via Bank NEFT transfer.");
  };

  const totalMonthlyOutflow = payslips.reduce((acc, p) => acc + p.netPay, 0);
  const paidOutflow = payslips
    .filter((p) => p.status === "PAID")
    .reduce((acc, p) => acc + p.netPay, 0);

  const filteredPayslips = payslips.filter((p) => {
    const matchesSearch =
      p.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.employeeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto text-slate-100 font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-4">
        <div className="space-y-1">
          <Link
            href="/hr/employees"
            className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Employee Directory</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block">
            HUMAN CAPITAL FINANCIAL DISBURSEMENT
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            PAYROLL & SALARY CALCULATION ENGINE
          </h1>
        </div>

        <button
          onClick={() =>
            triggerNotification("Bulk automated payroll calculation completed for July 2026 cycle.")
          }
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Run Bulk Payroll Execution</span>
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* KPI Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5 text-emerald-400" /> Total Net Payroll
          </span>
          <p className="text-xl font-bold text-emerald-400 font-mono">
            ₹{totalMonthlyOutflow.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-slate-400">July 2026 Cycle</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" /> Disbursed Amount
          </span>
          <p className="text-xl font-bold text-white font-mono">
            ₹{paidOutflow.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-slate-400">NEFT Bank Transfer Confirmed</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-amber-400" /> Pending Disbursal
          </span>
          <p className="text-xl font-bold text-amber-400 font-mono">
            ₹{(totalMonthlyOutflow - paidOutflow).toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-slate-400">Awaiting Super Admin Release</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" /> Statutory Deductions
          </span>
          <p className="text-xl font-bold text-white font-mono">
            ₹{payslips.reduce((acc, p) => acc + p.statutoryDeductions, 0).toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-slate-400">PF + Professional Tax</p>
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
            placeholder="Search code, name, department..."
            className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
        >
          <option value="ALL">All Disbursal Statuses</option>
          <option value="APPROVED">Approved / Ready</option>
          <option value="PAID">Disbursed (Paid)</option>
        </select>
      </div>

      {/* Payslips Data Table */}
      <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-hidden text-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
              <th className="p-4">Staff Member</th>
              <th className="p-4">Department</th>
              <th className="p-4 text-right">Base Salary</th>
              <th className="p-4 text-right">Overtime / Perks</th>
              <th className="p-4 text-right">Deductions</th>
              <th className="p-4 text-right">Net Payable</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/60">
            {filteredPayslips.map((pay) => (
              <tr
                key={pay.id}
                onClick={() => setSelectedPayslip(pay)}
                className="hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <td className="p-4">
                  <div className="font-bold text-white uppercase">{pay.employeeName}</div>
                  <span className="text-[10px] text-slate-400 font-mono">{pay.employeeCode}</span>
                </td>

                <td className="p-4 text-slate-300 font-semibold">{pay.department}</td>

                <td className="p-4 text-right font-mono text-slate-300">
                  ₹{pay.baseSalary.toLocaleString("en-IN")}
                </td>

                <td className="p-4 text-right font-mono text-emerald-400">
                  +₹{(pay.overtimePay + pay.allowances).toLocaleString("en-IN")}
                </td>

                <td className="p-4 text-right font-mono text-red-400">
                  -₹{(pay.leaveDeduction + pay.statutoryDeductions).toLocaleString("en-IN")}
                </td>

                <td className="p-4 text-right font-mono font-bold text-emerald-400 text-sm">
                  ₹{pay.netPay.toLocaleString("en-IN")}
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                      pay.status === "PAID"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {pay.status}
                  </span>
                </td>

                <td className="p-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPayslip(pay);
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

      {/* Digital Payslip Modal */}
      {selectedPayslip && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-lg w-full space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedPayslip(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="border-b border-slate-700/60 pb-3 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono text-indigo-400 uppercase block">
                  SASSTY Enterprise OS Payslip
                </span>
                <h2 className="font-serif text-lg font-bold uppercase text-white">
                  {selectedPayslip.employeeName}
                </h2>
                <p className="text-xs text-slate-400">
                  {selectedPayslip.department} • {selectedPayslip.employeeCode}
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-slate-300 bg-[#0f172a] px-3 py-1 rounded-lg border border-slate-700">
                {selectedPayslip.monthYear}
              </span>
            </div>

            {/* Payslip Breakdown Table */}
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Monthly Pay:</span>
                  <span className="font-mono text-white font-bold">
                    ₹{selectedPayslip.baseSalary.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Overtime & Perks:</span>
                  <span className="font-mono text-emerald-400 font-bold">
                    +₹
                    {(selectedPayslip.overtimePay + selectedPayslip.allowances).toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Unpaid Leave Deductions:</span>
                  <span className="font-mono text-red-400 font-bold">
                    -₹{selectedPayslip.leaveDeduction.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">PF + Professional Tax:</span>
                  <span className="font-mono text-red-400 font-bold">
                    -₹{selectedPayslip.statutoryDeductions.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex justify-between items-center text-sm">
                <span className="font-bold text-white uppercase">Net Disbursable Salary:</span>
                <span className="font-mono font-bold text-emerald-400 text-base">
                  ₹{selectedPayslip.netPay.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/60 flex justify-end gap-2">
              {selectedPayslip.status !== "PAID" && (
                <button
                  onClick={() => handleDisburseSalary(selectedPayslip.id)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 text-xs font-bold uppercase rounded-xl shadow-lg flex items-center gap-1.5"
                >
                  <CreditCard className="h-4 w-4" /> Disburse Salary
                </button>
              )}
              <button
                onClick={() => setSelectedPayslip(null)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 text-xs font-bold uppercase rounded-xl"
              >
                Close Payslip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
