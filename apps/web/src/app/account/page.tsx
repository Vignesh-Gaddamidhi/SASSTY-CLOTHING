"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  Truck,
  Wallet,
  Award,
  Heart,
  MapPin,
  Settings,
  Bell,
  LogOut,
  RefreshCw,
  Loader2,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  User,
  Plus,
  ArrowLeft,
} from "lucide-react";
import { useOrderStore } from "@/store/useOrderStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export default function CustomerAccountPage() {
  const { orders: localOrders } = useOrderStore();
  const { items: wishlistItems } = useWishlistStore();

  const [activeTab, setActiveTab] = useState<
    "orders" | "wallet" | "loyalty" | "addresses" | "wishlist" | "preferences"
  >("orders");

  const [apiOrders, setApiOrders] = useState<any[]>([]);
  const [customerProfile, setCustomerProfile] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync profile & orders from Port 4001 API
  const fetchCustomerData = async () => {
    setLoading(true);
    try {
      const [ordRes, custRes] = await Promise.all([
        fetch("http://localhost:4001/api/orders", { cache: "no-store" }),
        fetch("http://localhost:4001/api/customers/all", { cache: "no-store" }),
      ]);

      const ordJson = await ordRes.json();
      const custJson = await custRes.json();

      if (ordJson.success && Array.isArray(ordJson.data)) {
        setApiOrders(ordJson.data);
      }

      if (custJson.success && Array.isArray(custJson.data) && custJson.data.length > 0) {
        setCustomerProfile(custJson.data[0]);
      } else {
        setCustomerProfile({
          fullName: "Vignesh Gaddamidhi",
          email: "vignesh@example.com",
          phone: "+91 96189 55691",
          tier: "VIP GOLD",
          walletBalance: 2500,
          rewardPoints: 1250,
          city: "Hyderabad",
          state: "Telangana",
        });
      }
    } catch (err) {
      console.error("Error fetching account data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerData();
  }, []);

  // Merge local Zustand orders with API orders
  const mergedOrders = apiOrders.length > 0 ? apiOrders : localOrders;

  return (
    <div className="min-h-screen bg-white text-black font-sans pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Top Breadcrumb & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-black/10 pb-6 gap-4">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37] hover:underline inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4" />
              <span>MENSWEAR VIP CLIENT HUB</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold uppercase tracking-tight text-black">
              MY CLIENT ACCOUNT
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchCustomerData}
              className="px-4 py-2.5 bg-black text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider hover:bg-neutral-800 transition-all flex items-center gap-2 border border-black"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin text-[#D4AF37]" : ""}`}
              />
              <span>Sync Orders</span>
            </button>
          </div>
        </div>

        {/* 4-Card Overview Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-5 bg-neutral-50 border border-black/10 rounded-2xl space-y-1">
            <span className="text-neutral-500 uppercase text-[10px] font-bold block flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-[#D4AF37]" /> Client Profile
            </span>
            <div className="text-base font-bold text-black font-sans">
              {customerProfile?.fullName || customerProfile?.name || "Valued Client"}
            </div>
            <span className="text-[10px] text-[#D4AF37] font-bold block uppercase">
              {customerProfile?.tier || "VIP GOLD"} TIER
            </span>
          </div>

          <div className="p-5 bg-neutral-50 border border-black/10 rounded-2xl space-y-1">
            <span className="text-neutral-500 uppercase text-[10px] font-bold block flex items-center gap-1">
              <Package className="h-3.5 w-3.5 text-[#D4AF37]" /> Active Orders
            </span>
            <div className="text-2xl font-bold text-black font-mono">
              {mergedOrders.length} Completed
            </div>
            <span className="text-[10px] text-neutral-500 block">Real-time tracked</span>
          </div>

          <div className="p-5 bg-neutral-50 border border-black/10 rounded-2xl space-y-1">
            <span className="text-neutral-500 uppercase text-[10px] font-bold block flex items-center gap-1">
              <Wallet className="h-3.5 w-3.5 text-[#D4AF37]" /> Store Wallet
            </span>
            <div className="text-2xl font-bold text-black font-mono">
              ₹{(customerProfile?.walletBalance || 2500).toLocaleString("en-IN")}
            </div>
            <span className="text-[10px] text-neutral-500 block">Instant Store Credit</span>
          </div>

          <div className="p-5 bg-neutral-50 border border-black/10 rounded-2xl space-y-1">
            <span className="text-neutral-500 uppercase text-[10px] font-bold block flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-[#D4AF37]" /> Reward Points
            </span>
            <div className="text-2xl font-bold text-black font-mono">
              {customerProfile?.rewardPoints || 1250} PTS
            </div>
            <span className="text-[10px] text-[#D4AF37] font-bold block">Redeem at Checkout</span>
          </div>
        </div>

        {/* Multi-Tab Navigation */}
        <div className="flex overflow-x-auto border-b border-black/10 text-xs font-mono font-bold uppercase tracking-wider gap-2">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-5 py-3 border-b-2 whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === "orders"
                ? "border-[#D4AF37] text-black bg-neutral-100 font-bold"
                : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            <Package className="h-4 w-4 text-[#D4AF37]" />
            <span>Orders & Live Tracking ({mergedOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("wallet")}
            className={`px-5 py-3 border-b-2 whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === "wallet"
                ? "border-[#D4AF37] text-black bg-neutral-100 font-bold"
                : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            <Wallet className="h-4 w-4 text-[#D4AF37]" />
            <span>Store Wallet & Refunds</span>
          </button>

          <button
            onClick={() => setActiveTab("loyalty")}
            className={`px-5 py-3 border-b-2 whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === "loyalty"
                ? "border-[#D4AF37] text-black bg-neutral-100 font-bold"
                : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            <Award className="h-4 w-4 text-[#D4AF37]" />
            <span>VIP Rewards</span>
          </button>

          <button
            onClick={() => setActiveTab("wishlist")}
            className={`px-5 py-3 border-b-2 whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === "wishlist"
                ? "border-[#D4AF37] text-black bg-neutral-100 font-bold"
                : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            <Heart className="h-4 w-4 text-[#D4AF37]" />
            <span>Saved Wishlist ({wishlistItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("addresses")}
            className={`px-5 py-3 border-b-2 whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === "addresses"
                ? "border-[#D4AF37] text-black bg-neutral-100 font-bold"
                : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            <MapPin className="h-4 w-4 text-[#D4AF37]" />
            <span>Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab("preferences")}
            className={`px-5 py-3 border-b-2 whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === "preferences"
                ? "border-[#D4AF37] text-black bg-neutral-100 font-bold"
                : "border-transparent text-neutral-500 hover:text-black"
            }`}
          >
            <Settings className="h-4 w-4 text-[#D4AF37]" />
            <span>Preferences</span>
          </button>
        </div>

        {/* TAB 1: ORDERS & LIVE TRACKING */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-black/10 pb-3">
              <h2 className="text-lg font-serif font-bold uppercase text-black">
                Recorded Purchase History & Dispatch Radar
              </h2>
              <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase">
                {mergedOrders.length} Total Purchases
              </span>
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center space-y-3 font-mono text-xs text-neutral-500">
                <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
                <span>Syncing Order Records...</span>
              </div>
            ) : mergedOrders.length === 0 ? (
              <div className="py-16 text-center text-xs font-mono text-neutral-500 bg-neutral-50 border border-black/10 rounded-3xl p-8 space-y-3">
                <p>No order history recorded under your account yet.</p>
                <Link
                  href="/"
                  className="inline-block px-6 py-3 bg-black text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-neutral-800 transition-all"
                >
                  Explore Collections
                </Link>
              </div>
            ) : (
              <div className="space-y-4 font-mono text-xs">
                {mergedOrders.map((ord: any) => {
                  const orderRef = ord.id || ord.orderId;
                  const total = ord.totalAmount || ord.amount || 2499;

                  return (
                    <div
                      key={orderRef}
                      className="p-6 bg-white border border-black/10 rounded-3xl shadow-sm space-y-4 hover:border-black/30 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-black/10 pb-4 gap-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-base text-black font-mono">
                              #{orderRef}
                            </span>
                            <span className="px-2.5 py-0.5 bg-black text-white text-[10px] font-bold rounded-full uppercase">
                              {ord.status || "CONFIRMED"}
                            </span>
                          </div>
                          <span className="text-[10px] text-neutral-500 block font-sans mt-0.5">
                            Placed on{" "}
                            {ord.createdAt
                              ? new Date(ord.createdAt).toLocaleString("en-IN")
                              : "Recent"}
                          </span>
                        </div>

                        <div className="flex items-center space-x-3">
                          <Link
                            href={`/track-order?orderId=${orderRef}`}
                            className="px-4 py-2.5 bg-black text-[#D4AF37] hover:bg-neutral-800 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                          >
                            <Truck className="h-4 w-4" />
                            <span>Track Live Order</span>
                          </Link>

                          <Link
                            href="/orders/invoice"
                            className="px-3 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-black font-bold text-xs uppercase rounded-xl transition-all"
                          >
                            Invoice
                          </Link>
                        </div>
                      </div>

                      {/* Purchased Items */}
                      <div className="space-y-2">
                        {Array.isArray(ord.items) && ord.items.length > 0 ? (
                          ord.items.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className="p-3 bg-neutral-50 border border-black/5 rounded-2xl flex items-center justify-between font-sans"
                            >
                              <div>
                                <span className="font-bold text-black text-xs block">
                                  {item.title}
                                </span>
                                <span className="text-[10px] text-neutral-500 font-mono">
                                  Qty: {item.quantity || 1} | Size: {item.size || "L"}
                                </span>
                              </div>
                              <span className="font-mono font-bold text-black text-xs">
                                ₹
                                {((item.price || 1999) * (item.quantity || 1)).toLocaleString(
                                  "en-IN"
                                )}
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="p-3 bg-neutral-50 border border-black/5 rounded-2xl text-neutral-600 font-sans text-xs">
                            SASSTY Menswear Premium Garment
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-black/10">
                        <span className="text-neutral-500">
                          Payment Mode:{" "}
                          <strong className="text-black">{ord.paymentMethod || "UPI"}</strong>
                        </span>
                        <span className="text-black font-bold text-sm">
                          Total Paid:{" "}
                          <strong className="text-black">₹{total.toLocaleString("en-IN")}</strong>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: STORE WALLET & REFUNDS */}
        {activeTab === "wallet" && (
          <div className="space-y-6 font-mono text-xs">
            <div className="p-6 bg-neutral-50 border border-black/10 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <span className="font-bold uppercase text-neutral-500 text-[10px] flex items-center gap-1.5">
                  <Wallet className="h-4 w-4 text-[#D4AF37]" /> DIGITAL STORE CREDIT WALLET
                </span>
                <span className="text-xs bg-black text-[#D4AF37] px-3 py-1 rounded-full font-bold">
                  ACTIVE BALANCE
                </span>
              </div>

              <div className="text-3xl font-bold text-black">
                ₹{(customerProfile?.walletBalance || 2500).toLocaleString("en-IN")}
              </div>

              <p className="text-neutral-600 font-sans text-xs">
                Store credit issued for refunds or apologies applies automatically to your next
                checkout.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: VIP REWARDS & LOYALTY */}
        {activeTab === "loyalty" && (
          <div className="space-y-6 font-mono text-xs">
            <div className="p-6 bg-neutral-50 border border-black/10 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <span className="font-bold uppercase text-neutral-500 text-[10px] flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#D4AF37]" /> VIP TIER & REWARD POINTS
                </span>
                <span className="text-xs font-bold text-[#D4AF37] bg-black px-3 py-1 rounded-full">
                  {customerProfile?.tier || "VIP GOLD"}
                </span>
              </div>

              <div className="text-3xl font-bold text-black">
                {customerProfile?.rewardPoints || 1250} PTS
              </div>

              <p className="text-neutral-600 font-sans text-xs">
                Earn 1 Point for every ₹100 spent. Redeem points for instant discounts on future
                drops.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: SAVED WISHLIST */}
        {activeTab === "wishlist" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-black/10 pb-3 font-mono text-xs">
              <span className="font-bold uppercase text-black">
                Saved Favorites ({wishlistItems.length})
              </span>
            </div>

            {wishlistItems.length === 0 ? (
              <div className="py-16 text-center font-mono text-xs text-neutral-500 bg-neutral-50 border border-black/10 rounded-3xl p-8">
                Your saved wishlist is empty. Tap the heart icon on any product to save items here.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                {wishlistItems.map((item: any) => (
                  <div
                    key={item.id}
                    className="p-4 bg-neutral-50 border border-black/10 rounded-2xl space-y-2"
                  >
                    <img
                      src={
                        item.image ||
                        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&q=80"
                      }
                      alt={item.title}
                      className="h-40 w-full object-cover rounded-xl"
                    />
                    <div className="font-bold text-black font-sans">{item.title}</div>
                    <div className="text-black font-bold">
                      ₹{item.price?.toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: ADDRESSES */}
        {activeTab === "addresses" && (
          <div className="space-y-6 font-mono text-xs">
            <div className="p-6 bg-neutral-50 border border-black/10 rounded-3xl space-y-4">
              <div className="flex justify-between items-center border-b border-black/10 pb-3">
                <span className="font-bold uppercase text-black flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#D4AF37]" /> Primary Delivery Address
                </span>
                <span className="text-[10px] bg-black text-white px-2.5 py-1 rounded-full font-bold">
                  DEFAULT
                </span>
              </div>

              <div className="space-y-1 font-sans text-neutral-800 text-xs">
                <strong className="text-black block text-sm font-serif">
                  {customerProfile?.fullName || "Vignesh Gaddamidhi"}
                </strong>
                <p>Flat 402, Jubilee Hills, Near Metro Station</p>
                <p>
                  {customerProfile?.city || "Hyderabad"}, {customerProfile?.state || "Telangana"} -
                  500033
                </p>
                <p className="font-mono text-neutral-600">
                  Phone: {customerProfile?.phone || "+91 96189 55691"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PREFERENCES */}
        {activeTab === "preferences" && (
          <div className="space-y-6 font-mono text-xs">
            <div className="p-6 bg-neutral-50 border border-black/10 rounded-3xl space-y-4">
              <h2 className="text-sm font-bold uppercase text-black border-b border-black/10 pb-3">
                Communication & Notification Preferences
              </h2>

              <div className="space-y-3 font-sans text-xs">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-black rounded border-black/30 focus:ring-0"
                  />
                  <span>SMS & WhatsApp Order Tracking Updates</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-black rounded border-black/30 focus:ring-0"
                  />
                  <span>Exclusive VIP Capsule Drop Invitations</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
