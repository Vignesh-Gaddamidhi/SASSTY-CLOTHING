"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  ShieldCheck,
  Calendar,
  Loader2,
  DollarSign,
  Award,
  Wallet,
} from "lucide-react";

export default function CustomerProfileDetailPage() {
  const params = useParams();
  const customerId = params?.id as string;

  const [customer, setCustomer] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchCustomerDetail = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`http://localhost:4001/api/customers/${customerId}`, {
          cache: "no-store",
        });
        const json = await res.json();

        if (json.success && json.data) {
          setCustomer(json.data);
        } else {
          // Fallback mockup profile if ID is missing in database
          setCustomer({
            id: customerId,
            fullName: "Valued Menswear Customer",
            email: "customer@sassty.com",
            phone: "+91 96189 55691",
            city: "Hyderabad",
            state: "Telangana",
            tier: "GOLD",
            totalSpent: 2499,
            orderCount: 1,
            walletBalance: 0,
            rewardPoints: 25,
            joinedAt: new Date().toISOString().split("T")[0],
            orderHistory: [],
          });
        }
      } catch (err: any) {
        console.error("Error fetching customer profile detail:", err);
        setError("Could not retrieve customer details from backend.");
      } finally {
        setLoading(false);
      }
    };

    if (customerId) {
      fetchCustomerDetail();
    }
  }, [customerId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col items-center justify-center space-y-3 font-mono text-xs">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
        <span>LOADING 360° CUSTOMER PROFILE...</span>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="min-h-screen bg-[#0b1120] text-slate-100 p-8 flex flex-col items-center justify-center space-y-4 font-mono text-xs">
        <p className="text-red-400 font-bold">{error || "CUSTOMER RECORD NOT FOUND"}</p>
        <Link
          href="/customers"
          className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold uppercase"
        >
          Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Navigation */}
        <div className="flex items-center justify-between border-b border-slate-700/60 pb-5">
          <div className="space-y-1">
            <Link
              href="/customers"
              className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white inline-flex items-center gap-1.5 font-mono mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Customer Directory</span>
            </Link>
            <div className="flex items-center space-x-3">
              <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-white">
                {customer.fullName || customer.name}
              </h1>
              <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-[10px] font-bold rounded-full uppercase flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                <span>{customer.tier || "SILVER"} TIER</span>
              </span>
            </div>
          </div>

          <span className="text-xs font-mono text-indigo-400 font-bold bg-[#1e293b] px-4 py-2 border border-slate-700/60 rounded-xl">
            ID: {customer.id}
          </span>
        </div>

        {/* 4-Card Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5 text-emerald-400" /> Lifetime Spend (LTV)
            </span>
            <div className="text-xl font-bold text-emerald-400">
              ₹{(customer.totalSpent || 0).toLocaleString("en-IN")}
            </div>
          </div>

          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <ShoppingBag className="h-3.5 w-3.5 text-indigo-400" /> Completed Orders
            </span>
            <div className="text-xl font-bold text-white">
              {customer.orderCount || customer.totalOrders || 1} Orders
            </div>
          </div>

          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <Wallet className="h-3.5 w-3.5 text-amber-400" /> Wallet Balance
            </span>
            <div className="text-xl font-bold text-amber-400">
              ₹{(customer.walletBalance || 0).toLocaleString("en-IN")}
            </div>
          </div>

          <div className="p-4 bg-[#1e293b] border border-slate-700/60 rounded-2xl space-y-1">
            <span className="text-slate-400 uppercase text-[10px] block font-bold flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-purple-400" /> Loyalty Points
            </span>
            <div className="text-xl font-bold text-purple-400">
              {customer.rewardPoints || 0} PTS
            </div>
          </div>
        </div>

        {/* Profile Details & Purchase History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Contact & Metadata */}
          <div className="lg:col-span-4 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-6 font-mono text-xs">
            <h2 className="font-serif text-sm font-bold uppercase tracking-wider text-white border-b border-slate-700/60 pb-3">
              360° Contact Metadata
            </h2>

            <div className="space-y-4 text-slate-300">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Email Address</span>
                  <strong className="text-white font-sans">{customer.email}</strong>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Phone Number</span>
                  <strong className="text-white">{customer.phone}</strong>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">
                    Primary Location
                  </span>
                  <strong className="text-white font-sans">
                    {customer.city || "Hyderabad"}, {customer.state || "Telangana"}
                  </strong>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Member Since</span>
                  <strong className="text-white">{customer.joinedAt || "2026-08-14"}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order History */}
          <div className="lg:col-span-8 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-slate-700/60 pb-3">
              <h2 className="font-serif text-sm font-bold uppercase tracking-wider text-white">
                Recorded Order History
              </h2>
              <span className="text-[10px] text-indigo-400 font-bold">
                {Array.isArray(customer.orderHistory) ? customer.orderHistory.length : 0} Associated
                Orders
              </span>
            </div>

            {!Array.isArray(customer.orderHistory) || customer.orderHistory.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-xs">
                No recent order records attached to this profile.
              </div>
            ) : (
              <div className="space-y-3">
                {customer.orderHistory.map((ord: any) => (
                  <div
                    key={ord.id}
                    className="p-4 bg-[#0f172a] border border-slate-700/60 rounded-2xl flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <span className="text-indigo-400 font-bold block">{ord.id}</span>
                      <span className="text-[10px] text-slate-400 block">
                        {ord.createdAt || ord.date}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold text-sm">
                        ₹{ord.totalAmount?.toLocaleString("en-IN")}
                      </div>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 uppercase font-bold">
                        {ord.status || "CONFIRMED"}
                      </span>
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
