"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Boxes, Sparkles, RotateCcw, Eye, Sliders, RefreshCw, Loader2, Cpu } from "lucide-react";

const GarmentCanvas = dynamic(() => import("../../components/3d/GarmentCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[520px] bg-slate-50 rounded-3xl border border-[#D4AF37]/30 flex flex-col items-center justify-center space-y-3">
      <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
      <span className="text-xs font-mono text-[#D4AF37] font-bold">
        INITIALIZING THREE.JS WEBGL CANVAS...
      </span>
    </div>
  ),
});

export default function ThreeDViewerPage() {
  const [catalog, setCatalog] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 3D Controls State
  const [selectedColor, setSelectedColor] = useState<string>("#D4AF37");
  const [roughness, setRoughness] = useState<number>(0.3);
  const [metalness, setMetalness] = useState<number>(0.5);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const fetchCatalog = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4001/api/catalog/3d-models");
      const json = await res.json();
      if (json.success && json.data) {
        setCatalog(json.data);
      }
    } catch (err) {
      console.error("Fetch 3D models error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D4AF37]/30 pb-5 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-amber-500 via-[#D4AF37] to-amber-200 rounded-2xl text-slate-950 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <Boxes className="h-6 w-6 font-bold" />
            </div>
            <div>
              <span className="text-[10px] text-[#D4AF37] font-mono font-bold uppercase tracking-widest block">
                3D INTERACTIVE STUDIO
              </span>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-900 font-serif">
                3D Garment & 360° Rotation Showcase
              </h1>
            </div>
          </div>

          <button
            onClick={fetchCatalog}
            disabled={loading}
            className="p-2.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 rounded-xl transition-all flex items-center space-x-2 text-xs font-bold shadow-md"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh 3D Model Specs</span>
          </button>
        </div>

        {/* Feature Highlights Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs">
          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">3D Models Available</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Boxes className="h-6 w-6 text-[#D4AF37]" />
              <span>{catalog?.total3DModelsAvailable || 2} Garments</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">GLTF 2.0 PBR Shader Mesh.</p>
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Render Target Rate</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Cpu className="h-5 w-5 text-[#D4AF37]" />
              <span>{catalog?.avgRenderFps || 60} FPS (60hz)</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">GPU Accelerated Canvas.</p>
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Texture Resolution</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <Sparkles className="h-5 w-5 text-[#D4AF37]" />
              <span>4K Ultra PBR</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">Physically Based Materials.</p>
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-2 shadow-sm">
            <span className="text-slate-500 block">Orbit Controls</span>
            <div className="text-2xl font-bold text-slate-900 flex items-center gap-2 font-serif">
              <RotateCcw className="h-5 w-5 text-[#D4AF37]" />
              <span>360° FREEDOM</span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">Pan, rotate, and zoom freely.</p>
          </div>
        </div>

        {/* 3D Canvas & White-Gold Control Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <GarmentCanvas
              color={selectedColor}
              roughness={roughness}
              metalness={metalness}
              wireframe={wireframe}
              autoRotate={autoRotate}
            />
          </div>

          <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 space-y-6 shadow-md font-mono text-xs">
            <div className="border-b border-[#D4AF37]/20 pb-3 flex items-center justify-between">
              <span className="font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 font-sans">
                <Sliders className="h-4 w-4 text-[#D4AF37]" />
                <span>Garment Customizer</span>
              </span>
              <span className="text-[#D4AF37] text-[10px] font-bold">PBR SHADER</span>
            </div>

            {/* Color Palette */}
            <div className="space-y-3">
              <label className="text-slate-600 block font-sans font-bold text-xs">
                Fabric Color Palette
              </label>
              <div className="flex items-center space-x-3">
                {["#D4AF37", "#1E1B4B", "#15803D", "#991B1B", "#09090B"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    style={{ backgroundColor: c }}
                    className={`h-8 w-8 rounded-full border-2 transition-all ${
                      selectedColor === c
                        ? "border-slate-950 scale-110 shadow-md"
                        : "border-transparent opacity-80"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Roughness Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-sans text-xs">
                <span className="text-slate-600 font-bold">Roughness (Matte / Sheen):</span>
                <span className="text-[#D4AF37] font-bold">{roughness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.95"
                step="0.05"
                value={roughness}
                onChange={(e) => setRoughness(parseFloat(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-200"
              />
            </div>

            {/* Metalness Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-sans text-xs">
                <span className="text-slate-600 font-bold">Metalness (Gold Zari):</span>
                <span className="text-[#D4AF37] font-bold">{metalness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={metalness}
                onChange={(e) => setMetalness(parseFloat(e.target.value))}
                className="w-full accent-[#D4AF37] bg-slate-200"
              />
            </div>

            {/* Toggles */}
            <div className="pt-4 border-t border-[#D4AF37]/20 space-y-3 font-sans">
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`w-full py-3 px-4 rounded-xl border font-bold flex items-center justify-between transition-all ${
                  autoRotate
                    ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37]"
                    : "bg-slate-100 border-slate-200 text-slate-600"
                }`}
              >
                <span>360° Auto-Rotation Orbit</span>
                <RotateCcw className={`h-4 w-4 ${autoRotate ? "animate-spin" : ""}`} />
              </button>

              <button
                onClick={() => setWireframe(!wireframe)}
                className={`w-full py-3 px-4 rounded-xl border font-bold flex items-center justify-between transition-all ${
                  wireframe
                    ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37]"
                    : "bg-slate-100 border-slate-200 text-slate-600"
                }`}
              >
                <span>Polygon Wireframe Inspection</span>
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
