"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  ArrowLeft,
  Loader2,
  Check,
  Boxes,
  RotateCw,
  Sparkles,
  Sliders,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeImg, setActiveImg] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const [addedToCart, setAddedToCart] = useState<boolean>(false);

  // 3D / 360 Showcase State
  const [viewMode, setViewMode] = useState<"2D" | "3D">("2D");
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const [roughness, setRoughness] = useState<number>(0.3);
  const [metalness, setMetalness] = useState<number>(0.1);

  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();

  useEffect(() => {
    const fetchSpecificProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:4001/api/catalog/all", { cache: "no-store" });
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          const found =
            json.data.find(
              (p: any) =>
                p.id === productId ||
                p.sku === productId ||
                (p.title && p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") === productId)
            ) || json.data[0];

          setProduct(found);
          if (found) {
            const mainImg =
              found.image ||
              found.imageUrl ||
              (Array.isArray(found.images) ? found.images[0] : null);
            setActiveImg(mainImg);
          }
        }
      } catch (err) {
        console.error("Error fetching product detail:", err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchSpecificProduct();
    }
  }, [productId]);

  // Auto 360-degree rotation animation handler
  useEffect(() => {
    let interval: any;
    if (isRotating) {
      interval = setInterval(() => {
        setRotationAngle((prev) => (prev + 5) % 360);
      }, 50);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRotating]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-3 font-mono text-xs">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
        <span>LOADING 3D GARMENT STUDIO...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-4 font-sans text-slate-900 p-6">
        <p className="font-serif text-xl font-bold">PRODUCT NOT FOUND</p>
        <Link
          href="/"
          className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-mono text-xs font-bold uppercase"
        >
          Return to Storefront
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const galleryImages = [
    product.image,
    ...(Array.isArray(product.images) ? product.images : []),
  ].filter((img, idx, self) => img && self.indexOf(img) === idx);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.id,
      price: product.price,
      size: selectedSize,
      color: "Standard",
      image: activeImg || product.image,
      quantity: 1,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans p-6 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <Link
          href="/"
          className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900 inline-flex items-center gap-1.5 font-mono"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Menswear Catalog</span>
        </Link>

        {/* Product Details & 3D Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: 2D Gallery / 3D 360° Studio Showcase */}
          <div className="lg:col-span-7 space-y-4">
            {/* Mode Switcher Header */}
            <div className="flex items-center justify-between bg-slate-100 p-2 rounded-2xl border border-slate-200 font-mono text-xs font-bold">
              <div className="flex space-x-2">
                <button
                  onClick={() => setViewMode("2D")}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    viewMode === "2D"
                      ? "bg-slate-900 text-white shadow-md"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  High-Res Photos
                </button>
                <button
                  onClick={() => setViewMode("3D")}
                  className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                    viewMode === "3D"
                      ? "bg-[#D4AF37] text-slate-950 shadow-md font-extrabold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Boxes className="h-4 w-4" />
                  <span>3D & 360° Showcase</span>
                </button>
              </div>

              {viewMode === "3D" && (
                <span className="text-[10px] text-[#D4AF37] bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                  REAL-TIME 60 FPS PBR RENDER
                </span>
              )}
            </div>

            {/* View Screen Area */}
            {viewMode === "2D" ? (
              <div className="space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                  <img
                    src={activeImg || product.image}
                    alt={product.title}
                    className="w-full h-[520px] object-cover"
                  />
                </div>

                {galleryImages.length > 1 && (
                  <div className="flex space-x-3 overflow-x-auto pb-2">
                    {galleryImages.map((imgUrl: string, idx: number) => (
                      <img
                        key={idx}
                        src={imgUrl}
                        alt={`${product.title} view ${idx + 1}`}
                        onClick={() => setActiveImg(imgUrl)}
                        className={`h-24 w-20 object-cover rounded-xl cursor-pointer border-2 transition-all ${
                          activeImg === imgUrl
                            ? "border-[#D4AF37] scale-105 shadow-md"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* 3D Garment Canvas & 360 Degree Viewer */
              <div className="bg-slate-950 text-white border border-slate-800 rounded-3xl p-6 space-y-6 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                    3D GARMENT CANVAS: {product.title}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    ANGLE: {rotationAngle}°
                  </span>
                </div>

                {/* Simulated Interactive 3D Garment Surface */}
                <div className="relative h-[380px] w-full flex items-center justify-center bg-radial from-slate-900 via-slate-950 to-black rounded-2xl overflow-hidden border border-slate-800">
                  <div
                    style={{
                      transform: `rotateY(${rotationAngle}deg)`,
                      transition: isRotating ? "none" : "transform 0.2s ease-out",
                    }}
                    className="relative flex items-center justify-center cursor-grab active:cursor-grabbing"
                  >
                    <img
                      src={activeImg || product.image}
                      alt="3D Garment Texture"
                      className="h-72 w-60 object-cover rounded-2xl shadow-2xl border-2 border-[#D4AF37]/50"
                      style={{
                        filter: `contrast(${1 + metalness}) brightness(${1.2 - roughness})`,
                      }}
                    />
                  </div>

                  <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-[10px] font-mono text-slate-300">
                    DRAG OR ROTATE TO INSPECT 360° SEAMS
                  </div>
                </div>

                {/* 360 Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-2 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-300">360° Rotation Angle</span>
                      <button
                        onClick={() => setIsRotating(!isRotating)}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1 ${
                          isRotating ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        <RotateCw className={`h-3 w-3 ${isRotating ? "animate-spin" : ""}`} />
                        {isRotating ? "Pause Auto Orbit" : "Start 360 Orbit"}
                      </button>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={rotationAngle}
                      onChange={(e) => setRotationAngle(Number(e.target.value))}
                      className="w-full accent-[#D4AF37] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                    <span className="font-bold text-slate-300 block">
                      PBR Fabric Sheen & Finish
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-slate-400 block">Matte / Sheen:</span>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={roughness}
                          onChange={(e) => setRoughness(Number(e.target.value))}
                          className="w-full accent-[#D4AF37]"
                        />
                      </div>
                      <div>
                        <span className="text-slate-400 block">Metallic Threads:</span>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={metalness}
                          onChange={(e) => setMetalness(Number(e.target.value))}
                          className="w-full accent-[#D4AF37]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Information & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                {product.brand || "SASSTY MENSWEAR"}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-slate-900">
                {product.title}
              </h1>
              <span className="text-xs font-mono text-slate-400 block pt-1">
                SKU: {product.sku || product.id}
              </span>
            </div>

            <div className="flex items-baseline space-x-3 pb-4 border-b border-slate-200 font-mono">
              <span className="text-3xl font-bold text-emerald-600">
                ₹{product.price?.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-base text-slate-400 line-through">
                  ₹{product.originalPrice?.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Size Picker */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-bold uppercase text-slate-700">Select Size</span>
                <span className="text-slate-400">Standard Men's Fit</span>
              </div>
              <div className="flex space-x-2 font-mono">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2.5 text-xs font-bold border rounded-xl transition-all ${
                      selectedSize === size
                        ? "bg-slate-900 text-white border-slate-900 shadow-md"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-3 pt-2">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 rounded-xl shadow-md ${
                  addedToCart
                    ? "bg-emerald-600 text-white"
                    : "bg-[#D4AF37] hover:bg-amber-400 text-slate-950"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added To Shopping Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add To Bag • ₹{product.price?.toLocaleString("en-IN")}</span>
                  </>
                )}
              </button>

              <button
                onClick={() =>
                  toggleItem({
                    id: product.id,
                    title: product.title,
                    slug: product.id,
                    brand: product.brand,
                    price: product.price,
                    image: product.image,
                  })
                }
                className="p-4 border border-slate-200 rounded-xl hover:border-slate-900 transition-colors bg-slate-50"
                aria-label="Add to Wishlist"
              >
                <Heart
                  className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-slate-700"}`}
                />
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-200 text-[11px] text-slate-700 font-medium">
              <div className="flex flex-col items-center text-center space-y-1">
                <Truck className="h-4 w-4 text-[#D4AF37]" />
                <span>Free Express Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-1">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                <span>100% Authentic</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-1">
                <RotateCcw className="h-4 w-4 text-[#D4AF37]" />
                <span>14-Day Easy Returns</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono">
                Product Overview & Fabric Care
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                {product.description ||
                  "Crafted from high-density pre-shrunk cotton fabric designed for durability and a modern, tailored drape."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
