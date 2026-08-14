"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  UserCheck,
  AlertTriangle,
  Building2,
  Lock,
  Globe,
  RefreshCw,
  Search,
  Filter,
} from "lucide-react";
import Link from "next/link";

interface AttendanceEntry {
  id: string;
  employeeCode: string;
  employeeName: string;
  department: string;
  locationName: string;
  date: string;
  checkInTime: string;
  checkOutTime?: string;
  status: "PRESENT" | "LATE" | "HALF_DAY" | "ABSENT" | "ON_LEAVE";
  ipAddress: string;
  geoCoords: string;
  isIpWhitelisted: boolean;
  workHours?: number;
}

const INITIAL_ATTENDANCE_LOGS: AttendanceEntry[] = [
  {
    id: "att-101",
    employeeCode: "SST-EMP-001",
    employeeName: "Vignesh Gaddamidhi",
    department: "Management",
    locationName: "Jubilee Hills Flagship Storefront",
    date: "Aug 06, 2026",
    checkInTime: "08:52 AM",
    checkOutTime: "06:05 PM",
    status: "PRESENT",
    ipAddress: "103.152.220.14",
    geoCoords: "17.4319° N, 78.4072° E",
    isIpWhitelisted: true,
    workHours: 9.2,
  },
  {
    id: "att-102",
    employeeCode: "SST-EMP-014",
    employeeName: "Rajesh Kumar",
    department: "Warehouse & Fulfillment",
    locationName: "Central Fulfillment Hub (Hyd)",
    date: "Aug 06, 2026",
    checkInTime: "09:05 AM",
    checkOutTime: "06:12 PM",
    status: "LATE",
    ipAddress: "49.207.180.92",
    geoCoords: "17.4483° N, 78.3915° E",
    isIpWhitelisted: true,
    workHours: 9.1,
  },
  {
    id: "att-103",
    employeeCode: "SST-EMP-042",
    employeeName: "Anil Verma",
    department: "Customer Support",
    locationName: "Central Fulfillment Hub (Hyd)",
    date: "Aug 06, 2026",
    checkInTime: "02:00 PM",
    status: "PRESENT",
    ipAddress: "182.73.101.5",
    geoCoords: "17.4483° N, 78.3915° E",
    isIpWhitelisted: true,
  },
];

export default function AdminAttendancePortalPage() {
  const [logs, setLogs] = useState<AttendanceEntry[]>(INITIAL_ATTENDANCE_LOGS);
  const [activeClockIn, setActiveClockIn] = useState<AttendanceEntry | null>(null);
  const [employeeCodeInput, setEmployeeCodeInput] = useState("");
  const [pinCodeInput, setPinCodeInput] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [currentLocation, setCurrentLocation] = useState("Central Fulfillment Hub (Hyd)");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [notification, setNotification] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleClockIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeCodeInput.trim() || !pinCodeInput.trim()) {
      alert("Please enter Employee Code and 4-digit Security PIN.");
      return;
    }

    const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    const isLate = new Date().getHours() >= 9 && new Date().getMinutes() > 15;

    const newLog: AttendanceEntry = {
      id: `att-${Date.now()}`,
      employeeCode: employeeCodeInput.toUpperCase(),
      employeeName:
        employeeCodeInput.toUpperCase() === "SST-EMP-001"
          ? "Vignesh Gaddamidhi"
          : "Warehouse Operator",
      department: "Warehouse & Fulfillment",
      locationName: currentLocation,
      date: "Aug 06, 2026",
      checkInTime: timeStr,
      status: isLate ? "LATE" : "PRESENT",
      ipAddress: "103.152.220.14",
      geoCoords: "17.4483° N, 78.3915° E",
      isIpWhitelisted: true,
    };

    setLogs([newLog, ...logs]);
    setActiveClockIn(newLog);
    setEmployeeCodeInput("");
    setPinCodeInput("");

    triggerNotification(`SUCCESS: Clocked IN ${newLog.employeeName} at ${timeStr}`);
  };

  const handleClockOut = () => {
    if (!activeClockIn) return;

    const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    setLogs((prev) =>
      prev.map((log) =>
        log.id === activeClockIn.id ? { ...log, checkOutTime: timeStr, workHours: 8.5 } : log
      )
    );

    triggerNotification(`SUCCESS: Clocked OUT ${activeClockIn.employeeName} at ${timeStr}`);
    setActiveClockIn(null);
  };

  const filteredLogs = logs.filter((l) => {
    const matchesSearch =
      l.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.employeeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.locationName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || l.status === statusFilter;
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
            HUMAN CAPITAL & SECURE TIMEKEEPING
          </span>
          <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">
            TIME & ATTENDANCE TRACKING PORTAL
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-[#1e293b] border border-slate-700 px-4 py-2 rounded-xl text-xs flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="font-mono text-emerald-400 font-bold">IP RESTRICTION: ACTIVE</span>
          </div>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2 rounded-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Split Layout: Terminal Clock-In Kiosk (5 Cols) & Daily Attendance Logs (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Clock-In/Clock-Out Terminal Kiosk (5 Cols) */}
        <div className="lg:col-span-5 border border-slate-700/60 bg-[#1e293b] p-6 rounded-2xl shadow-md space-y-6">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Clock className="h-4 w-4 text-indigo-400" />
              <span>Biometric / PIN Clock Kiosk</span>
            </span>
            <span className="text-xs font-mono text-indigo-400 font-bold">
              {currentTime || "10:15:00 AM"}
            </span>
          </div>

          {/* Location & Security Metadata */}
          <div className="p-3 bg-[#0f172a] border border-slate-700/60 rounded-xl space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Station Location:</span>
              <strong className="text-white text-right">{currentLocation}</strong>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Terminal IP Address:</span>
              <strong className="font-mono text-emerald-400">103.152.220.14 (Whitelisted)</strong>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">GPS Coordinates:</span>
              <strong className="font-mono text-slate-300">17.4483° N, 78.3915° E</strong>
            </div>
          </div>

          {/* Clock-In / Clock-Out Control Form */}
          {activeClockIn ? (
            <div className="p-4 bg-indigo-600/10 border border-indigo-500/30 rounded-xl space-y-4 text-center">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                  ACTIVE SHIFT SESSION
                </span>
                <h3 className="font-serif text-lg font-bold text-white uppercase">
                  {activeClockIn.employeeName}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Clocked In at:{" "}
                  <strong className="text-emerald-400">{activeClockIn.checkInTime}</strong>
                </p>
              </div>

              <button
                onClick={handleClockOut}
                className="w-full bg-red-600 hover:bg-red-500 text-white py-3 font-bold uppercase tracking-widest rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2 text-xs"
              >
                <XCircle className="h-4 w-4" /> Clock Out Shift Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleClockIn} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">Employee Code</label>
                <input
                  type="text"
                  required
                  value={employeeCodeInput}
                  onChange={(e) => setEmployeeCodeInput(e.target.value)}
                  placeholder="e.g. SST-EMP-001"
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500 font-mono uppercase"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold uppercase text-slate-400 block">
                  Security PIN Code
                </label>
                <input
                  type="password"
                  required
                  maxLength={4}
                  value={pinCodeInput}
                  onChange={(e) => setPinCodeInput(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-[#0f172a] border border-slate-700 p-2.5 text-white rounded-xl focus:outline-none focus:border-indigo-500 font-mono tracking-widest text-center text-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 font-bold uppercase tracking-widest rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2 text-xs"
              >
                <UserCheck className="h-4 w-4" /> Verify & Clock In Shift
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Today's Attendance Real-Time Log Table (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 bg-[#1e293b] border border-slate-700/60 p-3.5 rounded-2xl text-xs">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search staff, code, location..."
                className="w-full bg-[#0f172a] border border-slate-700 pl-10 pr-4 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#0f172a] border border-slate-700 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 rounded-xl cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="PRESENT">On Time</option>
              <option value="LATE">Late Arrival</option>
            </select>
          </div>

          <div className="border border-slate-700/60 bg-[#1e293b] rounded-2xl shadow-md overflow-hidden text-xs">
            <div className="p-4 border-b border-slate-700/60 flex items-center justify-between">
              <h2 className="font-serif text-xs font-bold uppercase tracking-wider text-white">
                Today's Attendance Logs ({filteredLogs.length} Records)
              </h2>
              <span className="text-[10px] text-slate-400 font-mono">Date: Aug 06, 2026</span>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/60 bg-[#0f172a] text-slate-400 uppercase font-bold text-[10px]">
                  <th className="p-3.5">Staff Member</th>
                  <th className="p-3.5">Station Location</th>
                  <th className="p-3.5 text-center">Clock In</th>
                  <th className="p-3.5 text-center">Clock Out</th>
                  <th className="p-3.5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-white uppercase">{log.employeeName}</div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {log.employeeCode}
                      </span>
                    </td>

                    <td className="p-3.5 text-slate-300 leading-snug">{log.locationName}</td>

                    <td className="p-3.5 text-center font-mono font-bold text-emerald-400">
                      {log.checkInTime}
                    </td>

                    <td className="p-3.5 text-center font-mono font-bold text-amber-400">
                      {log.checkOutTime || "--:--"}
                    </td>

                    <td className="p-3.5 text-center">
                      <span
                        className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                          log.status === "PRESENT"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
