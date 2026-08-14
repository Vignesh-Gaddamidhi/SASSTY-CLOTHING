"use client";

import React, { useState, useEffect } from "react";
import {
  MapPin,
  Building2,
  DollarSign,
  ShoppingBag,
  Loader2,
  RefreshCw,
  Sparkles,
  Truck,
  AlertTriangle,
  CheckCircle2,
  Globe,
} from "lucide-react";

interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
  city: string;
  state: string;
  orderCount: number;
  totalRevenue: number;
}

interface RegionalMetrics {
  city: string;
  state: string;
  orderCount: number;
  totalRevenue: number;
  averageOrderValue: number;
}

interface DarkStoreRec {
  city: string;
  state: string;
  suggestedCapacity: string;
  nearbyWarehouseName: string;
  distanceKm: number;
  status: "OPTIMAL_COVERAGE" | "EXPANSION_RECOMMENDED" | "CRITICAL_UNDERSERVED";
}

interface HeatmapReport {
  summary: {
    totalMappedOrders: number;
    totalMappedRevenue: number;
    topRevenueCity: string;
    darkStoreGapCount: number;
  };
  heatmapPoints: HeatmapPoint[];
  regionalBreakdown: RegionalMetrics[];
  darkStoreRecommendations: DarkStoreRec[];
}

export default function AdminRegionalHeatmapStudio() {
  const [report, setReport] = useState<HeatmapReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchHeatmapData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/analytics/heatmap");
      const json = await res.json();
      if (json.success) {
        setReport(json.data);
      }
    } catch (err) {
      console.error("Heatmap fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeatmapData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Globe className="h-4 w-4" />
              <span>Geospatial Intelligence & Logistics</span>
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-white">
              Regional & Geospatial Sales Heatmap
            </h1>
          </div>

          <button
            onClick={fetchHeatmapData}
            className="p-2.5 bg-[#1e293b] border border-slate-700/60 hover:bg-slate-700 text-slate-300 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-indigo-400" : ""}`} />
            <span>Refresh Heatmap</span>
          </button>
        </div>

        {report && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Mapped Sales Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-400">
                ₹{report.summary.totalMappedRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Geocoded order volume</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Mapped Orders</span>
                <ShoppingBag className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-white">
                {report.summary.totalMappedOrders.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-400">Deliveries across Indian states</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Top Regional Hub</span>
                <MapPin className="h-4 w-4 text-amber-400" />
              </div>
              <div className="text-xl font-bold text-amber-400 font-sans truncate">
                {report.summary.topRevenueCity}
              </div>
              <div className="text-[11px] text-slate-400">Peak order density metro</div>
            </div>

            <div className="bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-400">
                <span>Dark Store Gaps</span>
                <AlertTriangle className="h-4 w-4 text-red-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-red-400">
                {report.summary.darkStoreGapCount} Hub
              </div>
              <div className="text-[11px] text-slate-400">Underserved high-demand region</div>
            </div>
          </div>
        )}

        {/* Geospatial Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Simulated Interactive Vector Map View (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Interactive Regional Density Visualizer (India Metros)</span>
            </h2>

            {loading || !report ? (
              <div className="py-20 flex flex-col items-center justify-center space-y-3 text-slate-400">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Plotting Geospatial Heatmap Points...
                </span>
              </div>
            ) : (
              <div className="bg-[#0f172a] rounded-2xl border border-slate-700/80 p-6 space-y-6 relative overflow-hidden min-h-[380px] flex flex-col justify-between">
                <div className="flex justify-between items-center text-[11px] text-slate-400 font-mono">
                  <span>LAT/LNG Coordinates (India)</span>
                  <span className="text-emerald-400 font-bold">● High Intensity Cluster</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
                  {report.heatmapPoints.map((pt) => (
                    <div
                      key={pt.city}
                      className="p-3 bg-slate-800/60 border border-slate-700/80 rounded-xl space-y-1 hover:border-indigo-500/50 transition-all"
                    >
                      <div className="flex justify-between items-center font-sans font-bold text-white text-xs">
                        <span>{pt.city}</span>
                        <span className="text-[10px] text-indigo-400">{pt.state}</span>
                      </div>
                      <div className="text-emerald-400 font-bold">
                        ₹{pt.totalRevenue.toLocaleString("en-IN")}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {pt.orderCount} Orders • Weight {pt.intensity}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex justify-between">
                  <span>Projection: EPSG:4326 (WGS 84)</span>
                  <span>OpenStreetMap / Leaflet compatible layer</span>
                </div>
              </div>
            )}
          </div>

          {/* Dark Store Logistics Recommendations (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700/60 rounded-3xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
              <Truck className="h-4 w-4 text-amber-400" />
              <span>Dark Store Logistics Optimization</span>
            </h2>

            {loading || !report ? (
              <div className="py-16 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              </div>
            ) : (
              <div className="divide-y divide-slate-700/40 text-xs font-mono">
                {report.darkStoreRecommendations.map((ds) => (
                  <div key={ds.city} className="py-4 space-y-1">
                    <div className="flex justify-between items-center font-sans font-bold text-white text-sm">
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-4 w-4 text-indigo-400" />
                        <span>
                          {ds.city}, {ds.state}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          ds.status === "OPTIMAL_COVERAGE"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : ds.status === "EXPANSION_RECOMMENDED"
                              ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/30"
                              : "bg-red-500/10 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {ds.status}
                      </span>
                    </div>

                    <p className="text-slate-400 font-sans text-xs">{ds.suggestedCapacity}</p>
                    <div className="text-[10px] text-slate-500 flex justify-between pt-1">
                      <span>Nearby WH: {ds.nearbyWarehouseName}</span>
                      <span>{ds.distanceKm} km radius</span>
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
