"use client";

import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Building2,
  Users,
  Plus,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  X,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

interface ShiftAssignment {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeCode: string;
  department: string;
  location: string;
  shiftName:
    | "Morning Shift (09:00 - 18:00)"
    | "Evening Shift (14:00 - 23:00)"
    | "Night Shift (22:00 - 07:00)";
  dayOfWeek: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
}

const LOCATIONS = [
  "Central Fulfillment Hub (Hyd)",
  "Jubilee Hills Flagship Storefront",
  "Bengaluru Atelier & Store",
  "Gandhinagar Regional Warehouse",
];

const DAYS_OF_WEEK: Array<ShiftAssignment["dayOfWeek"]> = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

const INITIAL_ROSTER: ShiftAssignment[] = [
  {
    id: "rst-1",
    employeeId: "emp-101",
    employeeName: "Vignesh Gaddamidhi",
    employeeCode: "SST-EMP-001",
    department: "Management",
    location: "Jubilee Hills Flagship Storefront",
    shiftName: "Morning Shift (09:00 - 18:00)",
    dayOfWeek: "Mon",
  },
  {
    id: "rst-2",
    employeeId: "emp-102",
    employeeName: "Rajesh Kumar",
    employeeCode: "SST-EMP-014",
    department: "Warehouse & Fulfillment",
    location: "Central Fulfillment Hub (Hyd)",
    shiftName: "Morning Shift (09:00 - 18:00)",
    dayOfWeek: "Mon",
  },
  {
    id: "rst-3",
    employeeId: "emp-104",
    employeeName: "Anil Verma",
    employeeCode: "SST-EMP-042",
    department: "Customer Support",
    location: "Central Fulfillment Hub (Hyd)",
    shiftName: "Evening Shift (14:00 - 23:00)",
    dayOfWeek: "Tue",
  },
  {
    id: "rst-4",
    employeeId: "emp-105",
    employeeName: "Sunita Reddy",
    employeeCode: "SST-EMP-055",
    department: "Atelier Tailoring",
    location: "Bengaluru Atelier & Store",
    shiftName: "Morning Shift (09:00 - 18:00)",
    dayOfWeek: "Wed",
  },
];

export default function AdminRosterManagementPage() {
  const [roster, setRoster] = useState<ShiftAssignment[]>(INITIAL_ROSTER);
  const [selectedLocation, setSelectedLocation] = useState<string>("ALL");
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [notification, setNotification] = useState("");

  // New Shift Assignment Form State
  const [employeeName, setEmployeeName] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [department, setDepartment] = useState("Warehouse & Fulfillment");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [shiftName, setShiftName] = useState<ShiftAssignment["shiftName"]>(
    "Morning Shift (09:00 - 18:00)"
  );
  const [dayOfWeek, setDayOfWeek] = useState<ShiftAssignment["dayOfWeek"]>("Mon");

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleAssignShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeName.trim()) return;

    const newAssignment: ShiftAssignment = {
      id: `rst-${Date.now()}`,
      employeeId: `emp-${Date.now()}`,
      employeeName,
      employeeCode: employeeCode || `SST-EMP-099`,
      department,
      location,
      shiftName,
      dayOfWeek,
    };

    setRoster([...roster, newAssignment]);
    setIsAssignModalOpen(false);

    // Reset Form
    setEmployeeName("");
    setEmployeeCode("");
    triggerNotification(
      `Assigned shift for ${newAssignment.employeeName} on ${newAssignment.dayOfWeek}`
    );
  };

  const filteredRoster = roster.filter((r) => {
    return selectedLocation === "ALL" || r.location === selectedLocation;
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
            HUMAN CAPITAL & SHIFT SCHEDULING
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            SHIFT & ROSTER MANAGEMENT STUDIO
          </h1>
        </div>

        <button
          onClick={() => setIsAssignModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
        >
          <Plus className="h-4 w-4" />
          <span>Assign Shift Schedule</span>
        </button>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-indigo-400" /> Active Roster Shifts
          </span>
          <p className="text-xl font-bold text-white font-mono">{roster.length} Assigned</p>
          <p className="text-[10px] text-slate-400">Weekly Staff Roster</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-amber-400" /> Operating Locations
          </span>
          <p className="text-xl font-bold text-amber-400 font-mono">
            {LOCATIONS.length} Vaults & Stores
          </p>
          <p className="text-[10px] text-slate-400">Central & Regional Outlets</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-emerald-400" /> Morning Shift Coverage
          </span>
          <p className="text-xl font-bold text-emerald-400 font-mono">
            {roster.filter((r) => r.shiftName.includes("Morning")).length} Staff
          </p>
          <p className="text-[10px] text-slate-400">09:00 - 18:00 Slot</p>
        </div>

        <div className="border border-slate-700/60 bg-[#1e293b] p-4 rounded-2xl shadow-md space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-indigo-400" /> Evening/Night Coverage
          </span>
          <p className="text-xl font-bold text-white font-mono">
            {roster.filter((r) => !r.shiftName.includes("Morning")).length} Staff
          </p>
          <p className="text-[10px] text-slate-400">Late Shift Operations</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl text-xs font-semibold">
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-indigo-400" />
          <span className="text-slate-400 uppercase tracking-wider">Filter Location:</span>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
          >
            <option value="ALL">All Physical Outlets & Warehouses</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="text-slate-400 text-[11px] font-mono">
          Week of: <strong className="text-white">Aug 03 - Aug 09, 2026</strong>
        </div>
      </div>

      {/* Weekly Roster Grid Matrix */}
      <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-hidden text-xs">
        <div className="grid grid-cols-7 border-b border-slate-700/60 bg-[#0f172a] text-center font-bold text-slate-300 py-3 uppercase tracking-wider">
          {DAYS_OF_WEEK.map((day) => (
            <div key={day} className="border-r border-slate-700/60 last:border-r-0">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 min-h-[450px] divide-x divide-slate-700/60">
          {DAYS_OF_WEEK.map((day) => {
            const dayAssignments = filteredRoster.filter((r) => r.dayOfWeek === day);

            return (
              <div key={day} className="p-2 space-y-2 bg-[#0b1120]/40">
                {dayAssignments.length === 0 ? (
                  <div className="text-[10px] text-slate-600 text-center py-8 italic">
                    No Shifts
                  </div>
                ) : (
                  dayAssignments.map((assignment) => (
                    <div
                      key={assignment.id}
                      className="p-2.5 bg-[#1e293b] border border-slate-700/80 rounded-xl space-y-1.5 shadow-sm hover:border-indigo-500 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold text-indigo-400">
                          {assignment.employeeCode}
                        </span>
                        <span className="text-[9px] font-bold text-slate-400">
                          {assignment.department.split(" ")[0]}
                        </span>
                      </div>

                      <p className="font-bold text-white text-[11px] leading-tight">
                        {assignment.employeeName}
                      </p>

                      <div className="text-[9px] text-slate-300 font-mono bg-[#0f172a] p-1.5 rounded border border-slate-800">
                        <span className="text-amber-400 block font-semibold truncate">
                          {assignment.shiftName.split(" ")[0]}
                        </span>
                        <span className="text-slate-400 block truncate">{assignment.location}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Assign Shift Schedule Modal */}
      {isAssignModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e293b] border border-slate-700/60 p-6 rounded-2xl max-w-lg w-full space-y-5 relative shadow-2xl">
            <button
              onClick={() => setIsAssignModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-serif text-lg font-bold uppercase tracking-tight text-white border-b border-slate-700/60 pb-3">
              Assign Staff Shift Schedule
            </h2>

            <form onSubmit={handleAssignShift} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Employee Name</label>
                  <input
                    type="text"
                    required
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                    placeholder="e.g. Anil Verma"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Employee Code</label>
                  <input
                    type="text"
                    value={employeeCode}
                    onChange={(e) => setEmployeeCode(e.target.value)}
                    placeholder="SST-EMP-042"
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold uppercase text-slate-400 block">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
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
                  <label className="font-bold uppercase text-slate-400 block">Roster Day</label>
                  <select
                    value={dayOfWeek}
                    onChange={(e) => setDayOfWeek(e.target.value as any)}
                    className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl font-bold"
                  >
                    {DAYS_OF_WEEK.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Primary Store / Warehouse Outlet
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Shift Timing Slot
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
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 text-slate-300 font-bold uppercase rounded-xl hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 font-bold uppercase rounded-xl transition-colors shadow-lg"
                >
                  Save Shift Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
