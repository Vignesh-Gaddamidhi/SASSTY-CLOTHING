"use client";

import React, { useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Building2,
  ShieldCheck,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Clock,
  ArrowLeft,
  CheckCircle2,
  X,
  ChevronRight,
  Filter,
  Briefcase,
} from "lucide-react";
import Link from "next/link";

interface StaffRecord {
  id: string;
  employeeCode: string;
  fullName: string;
  email: string;
  phone: string;
  role: "SUPER_ADMIN" | "TENANT_ADMIN" | "VENDOR_ADMIN" | "HR_MANAGER" | "EMPLOYEE";
  department:
    | "Management"
    | "Warehouse & Fulfillment"
    | "Customer Support"
    | "Store Operations"
    | "Atelier Tailoring";
  shiftName:
    | "Morning Shift (09:00 - 18:00)"
    | "Evening Shift (14:00 - 23:00)"
    | "Night Shift (22:00 - 07:00)";
  designation: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";
  status: "ACTIVE" | "ON_LEAVE" | "SUSPENDED" | "TERMINATED";
  baseSalary: number;
  joiningDate: string;
}

const INITIAL_STAFF_DIRECTORY: StaffRecord[] = [
  {
    id: "emp-101",
    employeeCode: "SST-EMP-001",
    fullName: "Vignesh Gaddamidhi",
    email: "vignesh@sassty.com",
    phone: "+91 98765 43210",
    role: "SUPER_ADMIN",
    department: "Management",
    shiftName: "Morning Shift (09:00 - 18:00)",
    designation: "Chief Executive Officer & Founder",
    employmentType: "FULL_TIME",
    status: "ACTIVE",
    baseSalary: 250000,
    joiningDate: "2025-01-01",
  },
  {
    id: "emp-102",
    employeeCode: "SST-EMP-014",
    fullName: "Rajesh Kumar",
    email: "rajesh.k@sassty.com",
    phone: "+91 98123 45678",
    role: "TENANT_ADMIN",
    department: "Warehouse & Fulfillment",
    shiftName: "Morning Shift (09:00 - 18:00)",
    designation: "Central Fulfillment Manager",
    employmentType: "FULL_TIME",
    status: "ACTIVE",
    baseSalary: 85000,
    joiningDate: "2025-03-15",
  },
  {
    id: "emp-103",
    employeeCode: "SST-EMP-028",
    fullName: "Priya Sharma",
    email: "priya.s@sassty.com",
    phone: "+91 97654 32109",
    role: "HR_MANAGER",
    department: "Management",
    shiftName: "Morning Shift (09:00 - 18:00)",
    designation: "Head of People & Culture",
    employmentType: "FULL_TIME",
    status: "ACTIVE",
    baseSalary: 95000,
    joiningDate: "2025-05-10",
  },
  {
    id: "emp-104",
    employeeCode: "SST-EMP-042",
    fullName: "Anil Verma",
    email: "anil.v@sassty.com",
    phone: "+91 95432 10987",
    role: "EMPLOYEE",
    department: "Customer Support",
    shiftName: "Evening Shift (14:00 - 23:00)",
    designation: "Senior VIP Support Executive",
    employmentType: "FULL_TIME",
    status: "ACTIVE",
    baseSalary: 48000,
    joiningDate: "2025-09-01",
  },
  {
    id: "emp-105",
    employeeCode: "SST-EMP-055",
    fullName: "Sunita Reddy",
    email: "sunita.r@sassty.com",
    phone: "+91 91234 56789",
    role: "EMPLOYEE",
    department: "Atelier Tailoring",
    shiftName: "Morning Shift (09:00 - 18:00)",
    designation: "Master Tailor & Pattern Cutter",
    employmentType: "FULL_TIME",
    status: "ACTIVE",
    baseSalary: 62000,
    joiningDate: "2026-01-10",
  },
];

export default function AdminStaffDirectoryPage() {
  const [staffList, setStaffList] = useState<StaffRecord[]>(INITIAL_STAFF_DIRECTORY);
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("ALL");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [selectedStaff, setSelectedStaff] = useState<StaffRecord | null>(null);
  const [isOnboardingModalOpen, setIsOnboardingModalOpen] = useState(false);
  const [notification, setNotification] = useState("");

  // Onboarding Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<StaffRecord["role"]>("EMPLOYEE");
  const [department, setDepartment] =
    useState<StaffRecord["department"]>("Warehouse & Fulfillment");
  const [shiftName, setShiftName] = useState<StaffRecord["shiftName"]>(
    "Morning Shift (09:00 - 18:00)"
  );
  const [designation, setDesignation] = useState("");
  const [employmentType, setEmploymentType] = useState<StaffRecord["employmentType"]>("FULL_TIME");
  const [baseSalary, setBaseSalary] = useState<number>(45000);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    const codeNum = String(staffList.length + 1).padStart(3, "0");
    const newStaff: StaffRecord = {
      id: `emp-${Date.now()}`,
      employeeCode: `SST-EMP-${codeNum}`,
      fullName,
      email,
      phone: phone || "+91 90000 00000",
      role,
      department,
      shiftName,
      designation: designation || "Staff Member",
      employmentType,
      status: "ACTIVE",
      baseSalary: Number(baseSalary),
      joiningDate: new Date().toISOString().slice(0, 10),
    };

    setStaffList([...staffList, newStaff]);
    setSelectedStaff(newStaff);
    setIsOnboardingModalOpen(false);

    // Reset Form
    setFullName("");
    setEmail("");
    setPhone("");
    setDesignation("");
    setBaseSalary(45000);

    triggerNotification(`Successfully onboarded ${newStaff.fullName} (${newStaff.employeeCode})`);
  };

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch =
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.employeeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.designation.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = deptFilter === "ALL" || s.department === deptFilter;
    const matchesRole = roleFilter === "ALL" || s.role === roleFilter;

    return matchesSearch && matchesDept && matchesRole;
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
            HUMAN RESOURCES & RBAC SECURITY
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            EMPLOYEE DIRECTORY & ONBOARDING
          </h1>
        </div>

        <button
          onClick={() => setIsOnboardingModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
        >
          <UserPlus className="h-4 w-4" />
          <span>Onboard New Staff</span>
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-indigo-400" /> Total Active Staff
          </span>
          <p className="text-xl font-bold text-white font-mono">{staffList.length}</p>
          <p className="text-[10px] text-slate-400">Multi-Tenant Personnel</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5 text-amber-400" /> Departments
          </span>
          <p className="text-xl font-bold text-amber-400 font-mono">5 Active</p>
          <p className="text-[10px] text-slate-400">Warehouse, Support, Atelier, Mgmt</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> RBAC Admin Roles
          </span>
          <p className="text-xl font-bold text-emerald-400 font-mono">
            {staffList.filter((s) => s.role !== "EMPLOYEE").length} Admins
          </p>
          <p className="text-[10px] text-slate-400">Super, Tenant & HR Managers</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5 text-indigo-400" /> Monthly Payroll Base
          </span>
          <p className="text-xl font-bold text-white font-mono">
            ₹{staffList.reduce((acc, s) => acc + s.baseSalary, 0).toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-slate-400">Gross Monthly Outflow</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search code, name, email, designation..."
            className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            <option value="Management">Management</option>
            <option value="Warehouse & Fulfillment">Warehouse & Fulfillment</option>
            <option value="Customer Support">Customer Support</option>
            <option value="Store Operations">Store Operations</option>
            <option value="Atelier Tailoring">Atelier Tailoring</option>
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
          >
            <option value="ALL">All RBAC Roles</option>
            <option value="SUPER_ADMIN">Super Admin</option>
            <option value="TENANT_ADMIN">Tenant Admin</option>
            <option value="HR_MANAGER">HR Manager</option>
            <option value="EMPLOYEE">Standard Employee</option>
          </select>
        </div>
      </div>

      {/* Staff Directory Table */}
      <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-hidden text-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
              <th className="p-4">Staff Member</th>
              <th className="p-4">Department</th>
              <th className="p-4">RBAC Role</th>
              <th className="p-4">Shift Schedule</th>
              <th className="p-4 text-right">Base Salary</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/60">
            {filteredStaff.map((staff) => (
              <tr
                key={staff.id}
                onClick={() => setSelectedStaff(staff)}
                className="hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 font-bold flex items-center justify-center text-xs flex-shrink-0">
                      {staff.fullName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xs uppercase">{staff.fullName}</h3>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {staff.employeeCode} • {staff.designation}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-4 text-slate-300 font-semibold">{staff.department}</td>

                <td className="p-4">
                  <span
                    className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      staff.role === "SUPER_ADMIN"
                        ? "bg-purple-500/10 text-purple-400 border-purple-500/30"
                        : staff.role === "TENANT_ADMIN"
                          ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/30"
                          : staff.role === "HR_MANAGER"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : "bg-slate-400/10 text-slate-300 border-slate-400/30"
                    }`}
                  >
                    {staff.role}
                  </span>
                </td>

                <td className="p-4 text-slate-300 text-[11px] font-mono">{staff.shiftName}</td>

                <td className="p-4 text-right font-bold text-emerald-400">
                  ₹{staff.baseSalary.toLocaleString("en-IN")}
                </td>

                <td className="p-4 text-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                    {staff.status}
                  </span>
                </td>

                <td className="p-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedStaff(staff);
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

      {/* Staff Detail Drawer Modal */}
      {selectedStaff && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-xl w-full space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedStaff(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center space-x-4 border-b border-slate-700/60 pb-4">
              <div className="h-12 w-12 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 font-bold flex items-center justify-center text-sm flex-shrink-0">
                {selectedStaff.fullName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="text-[10px] font-mono text-indigo-400 uppercase block">
                  {selectedStaff.employeeCode}
                </span>
                <h2 className="font-serif text-lg font-bold uppercase text-white">
                  {selectedStaff.fullName}
                </h2>
                <p className="text-xs text-slate-400">{selectedStaff.designation}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  Contact & Auth
                </span>
                <p className="text-white flex items-center gap-1.5">
                  <Mail className="h-3 w-3 text-indigo-400" /> {selectedStaff.email}
                </p>
                <p className="text-white flex items-center gap-1.5 font-mono">
                  <Phone className="h-3 w-3 text-indigo-400" /> {selectedStaff.phone}
                </p>
              </div>

              <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  Employment Info
                </span>
                <p className="text-emerald-400 font-bold">
                  Base Pay: ₹{selectedStaff.baseSalary.toLocaleString("en-IN")} / mo
                </p>
                <p className="text-slate-300">Joined: {selectedStaff.joiningDate}</p>
              </div>
            </div>

            <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-1 text-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">
                Assigned Shift & Department
              </span>
              <p className="text-white font-semibold">{selectedStaff.department}</p>
              <p className="text-indigo-400 font-mono text-[11px]">{selectedStaff.shiftName}</p>
            </div>

            <div className="pt-4 border-t border-slate-700/60 flex justify-end">
              <button
                onClick={() => setSelectedStaff(null)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Onboard New Staff Modal */}
      {isOnboardingModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-lg w-full space-y-5 relative shadow-2xl">
            <button
              onClick={() => setIsOnboardingModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-serif text-lg font-bold uppercase text-white border-b border-slate-700/60 pb-3">
              Onboard New Staff Member
            </h2>

            <form onSubmit={handleOnboardSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Work Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ramesh@sassty.com"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as any)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl"
                  >
                    <option value="Warehouse & Fulfillment">Warehouse & Fulfillment</option>
                    <option value="Customer Support">Customer Support</option>
                    <option value="Management">Management</option>
                    <option value="Store Operations">Store Operations</option>
                    <option value="Atelier Tailoring">Atelier Tailoring</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">RBAC Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl"
                  >
                    <option value="EMPLOYEE">Standard Employee</option>
                    <option value="HR_MANAGER">HR Manager</option>
                    <option value="TENANT_ADMIN">Tenant Admin</option>
                    <option value="SUPER_ADMIN">Super Admin</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Designation</label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Senior Inventory Associate"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">
                    Base Monthly Salary (₹)
                  </label>
                  <input
                    type="number"
                    value={baseSalary}
                    onChange={(e) => setBaseSalary(Number(e.target.value))}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Assigned Work Shift
                </label>
                <select
                  value={shiftName}
                  onChange={(e) => setShiftName(e.target.value as any)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl font-mono"
                >
                  <option value="Morning Shift (09:00 - 18:00)">
                    Morning Shift (09:00 - 18:00)
                  </option>
                  <option value="Evening Shift (14:00 - 23:00)">
                    Evening Shift (14:00 - 23:00)
                  </option>
                  <option value="Night Shift (22:00 - 07:00)">Night Shift (22:00 - 07:00)</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-700/60 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsOnboardingModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 text-slate-300 font-bold uppercase rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 font-bold uppercase rounded-xl transition-colors shadow-lg"
                >
                  Complete Onboarding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
