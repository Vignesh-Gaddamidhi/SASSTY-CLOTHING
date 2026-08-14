"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Plus,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  Users,
  AlertCircle,
  FileText,
  X,
  Search,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

interface LeaveRequest {
  id: string;
  employeeCode: string;
  employeeName: string;
  department: string;
  leaveType: "SICK" | "VACATION" | "CASUAL" | "MATERNITY_PATERNITY";
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  appliedOn: string;
  reviewedBy?: string;
  managerNotes?: string;
}

const INITIAL_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: "lve-101",
    employeeCode: "SST-EMP-042",
    employeeName: "Anil Verma",
    department: "Customer Support",
    leaveType: "VACATION",
    startDate: "2026-08-10",
    endDate: "2026-08-14",
    totalDays: 5,
    reason: "Annual family vacation to Kerala.",
    status: "PENDING",
    appliedOn: "2026-08-05",
  },
  {
    id: "lve-102",
    employeeCode: "SST-EMP-055",
    employeeName: "Sunita Reddy",
    department: "Atelier Tailoring",
    leaveType: "SICK",
    startDate: "2026-08-07",
    endDate: "2026-08-08",
    totalDays: 2,
    reason: "Fever and medical rest advised.",
    status: "PENDING",
    appliedOn: "2026-08-06",
  },
  {
    id: "lve-103",
    employeeCode: "SST-EMP-014",
    employeeName: "Rajesh Kumar",
    department: "Warehouse & Fulfillment",
    leaveType: "CASUAL",
    startDate: "2026-07-20",
    endDate: "2026-07-21",
    totalDays: 2,
    reason: "Personal household work.",
    status: "APPROVED",
    appliedOn: "2026-07-15",
    reviewedBy: "Vignesh Gaddamidhi",
    managerNotes: "Approved. Coverage arranged.",
  },
];

export default function AdminLeaveManagementPage() {
  const [requests, setRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [notification, setNotification] = useState("");

  // Leave Form State
  const [employeeName, setEmployeeName] = useState("Vignesh Gaddamidhi");
  const [employeeCode, setEmployeeCode] = useState("SST-EMP-001");
  const [department, setDepartment] = useState("Management");
  const [leaveType, setLeaveType] = useState<LeaveRequest["leaveType"]>("VACATION");
  const [startDate, setStartDate] = useState("2026-08-15");
  const [endDate, setEndDate] = useState("2026-08-18");
  const [reason, setReason] = useState("");

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const newRequest: LeaveRequest = {
      id: `lve-${Date.now()}`,
      employeeCode,
      employeeName,
      department,
      leaveType,
      startDate,
      endDate,
      totalDays: totalDays > 0 ? totalDays : 1,
      reason,
      status: "PENDING",
      appliedOn: new Date().toISOString().slice(0, 10),
    };

    setRequests([newRequest, ...requests]);
    setIsApplyModalOpen(false);
    setReason("");
    triggerNotification(`Leave application submitted for ${totalDays} day(s)`);
  };

  const handleUpdateStatus = (requestId: string, newStatus: "APPROVED" | "REJECTED") => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: newStatus,
              reviewedBy: "Vignesh Gaddamidhi (Super Admin)",
              managerNotes:
                newStatus === "APPROVED"
                  ? "Approved by HR Management."
                  : "Rejected due to operational constraints.",
            }
          : r
      )
    );

    if (selectedRequest && selectedRequest.id === requestId) {
      setSelectedRequest((prev) =>
        prev
          ? {
              ...prev,
              status: newStatus,
              reviewedBy: "Vignesh Gaddamidhi (Super Admin)",
              managerNotes:
                newStatus === "APPROVED"
                  ? "Approved by HR Management."
                  : "Rejected due to operational constraints.",
            }
          : null
      );
    }

    triggerNotification(`Leave request ${newStatus.toLowerCase()} successfully`);
  };

  const filteredRequests = requests.filter((r) => {
    const matchesSearch =
      r.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.employeeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
    const matchesType = typeFilter === "ALL" || r.leaveType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const pendingCount = requests.filter((r) => r.status === "PENDING").length;
  const approvedCount = requests.filter((r) => r.status === "APPROVED").length;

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
            HUMAN RESOURCES & WORKFORCE MANAGEMENT
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            LEAVE & ABSENCE WORKFLOWS
          </h1>
        </div>

        <button
          onClick={() => setIsApplyModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
        >
          <Plus className="h-4 w-4" />
          <span>Apply for Leave</span>
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Leave Quota & Status Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-amber-400" /> Pending Approval
          </span>
          <p className="text-xl font-bold text-amber-400 font-mono">{pendingCount} Applications</p>
          <p className="text-[10px] text-slate-400">Awaiting Manager Action</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Approved Leaves
          </span>
          <p className="text-xl font-bold text-emerald-400 font-mono">{approvedCount} Sanctioned</p>
          <p className="text-[10px] text-slate-400">This Month</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5 text-indigo-400" /> Annual Vacation Balance
          </span>
          <p className="text-xl font-bold text-white font-mono">18 / 24 Days</p>
          <p className="text-[10px] text-slate-400">Remaining Paid Quota</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" /> Sick Leave Balance
          </span>
          <p className="text-xl font-bold text-white font-mono">10 / 12 Days</p>
          <p className="text-[10px] text-slate-400">Remaining Sick Quota</p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-3 bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl text-xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search staff, code, department..."
            className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending Approval</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
          >
            <option value="ALL">All Leave Types</option>
            <option value="VACATION">Vacation / Annual</option>
            <option value="SICK">Sick Leave</option>
            <option value="CASUAL">Casual Leave</option>
          </select>
        </div>
      </div>

      {/* Leave Applications Table */}
      <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-hidden text-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
              <th className="p-4">Staff Member</th>
              <th className="p-4">Department</th>
              <th className="p-4">Leave Type</th>
              <th className="p-4 text-center">Duration</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/60">
            {filteredRequests.map((req) => (
              <tr
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className="hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <td className="p-4">
                  <div className="font-bold text-white uppercase">{req.employeeName}</div>
                  <span className="text-[10px] text-slate-400 font-mono">{req.employeeCode}</span>
                </td>

                <td className="p-4 text-slate-300 font-semibold">{req.department}</td>

                <td className="p-4">
                  <span
                    className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      req.leaveType === "VACATION"
                        ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/30"
                        : req.leaveType === "SICK"
                          ? "bg-red-500/10 text-red-400 border-red-500/30"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {req.leaveType}
                  </span>
                </td>

                <td className="p-4 text-center font-mono">
                  <strong className="text-white block">{req.totalDays} Days</strong>
                  <span className="text-[10px] text-slate-400">
                    {req.startDate} → {req.endDate}
                  </span>
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                      req.status === "APPROVED"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : req.status === "REJECTED"
                          ? "bg-red-500/10 text-red-400 border-red-500/30"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>

                <td className="p-4 text-right">
                  {req.status === "PENDING" ? (
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateStatus(req.id, "APPROVED");
                        }}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase"
                      >
                        Approve
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateStatus(req.id, "REJECTED");
                        }}
                        className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRequest(req);
                      }}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Leave Detail Drawer Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-lg w-full space-y-5 relative shadow-2xl">
            <button
              onClick={() => setSelectedRequest(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center space-x-3 border-b border-slate-700/60 pb-3">
              <CalendarDays className="h-5 w-5 text-indigo-400" />
              <div>
                <h2 className="font-serif text-lg font-bold uppercase text-white">
                  Leave Application Review
                </h2>
                <span className="text-[10px] text-slate-400 font-mono">{selectedRequest.id}</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  Applicant Info
                </span>
                <p className="font-bold text-white uppercase">{selectedRequest.employeeName}</p>
                <p className="text-slate-400">
                  {selectedRequest.department} • {selectedRequest.employeeCode}
                </p>
              </div>

              <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  Reason for Leave
                </span>
                <p className="text-slate-200">{selectedRequest.reason}</p>
              </div>

              {selectedRequest.managerNotes && (
                <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Manager Remarks
                  </span>
                  <p className="text-indigo-400 font-mono">{selectedRequest.managerNotes}</p>
                  <span className="text-[10px] text-slate-500 block">
                    Reviewed By: {selectedRequest.reviewedBy}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-700/60 flex justify-end gap-2">
              {selectedRequest.status === "PENDING" && (
                <>
                  <button
                    onClick={() => handleUpdateStatus(selectedRequest.id, "REJECTED")}
                    className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 text-xs font-bold uppercase rounded-xl"
                  >
                    Reject Application
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedRequest.id, "APPROVED")}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 text-xs font-bold uppercase rounded-xl shadow-lg"
                  >
                    Approve Application
                  </button>
                </>
              )}
              {selectedRequest.status !== "PENDING" && (
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 text-xs font-bold uppercase rounded-xl"
                >
                  Close Review
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Apply Leave Modal */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-md w-full space-y-5 relative shadow-2xl">
            <button
              onClick={() => setIsApplyModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-serif text-lg font-bold uppercase text-white border-b border-slate-700/60 pb-3">
              Submit Leave Application
            </h2>

            <form onSubmit={handleApplyLeave} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Leave Category</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as any)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl"
                >
                  <option value="VACATION">Annual / Vacation Leave</option>
                  <option value="SICK">Sick Leave</option>
                  <option value="CASUAL">Casual Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Start Date</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">End Date</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Reason for Absence
                </label>
                <textarea
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="State the reason for your leave..."
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500 h-20"
                />
              </div>

              <div className="pt-4 border-t border-slate-700/60 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsApplyModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 text-slate-300 font-bold uppercase rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 font-bold uppercase rounded-xl transition-colors shadow-lg"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
