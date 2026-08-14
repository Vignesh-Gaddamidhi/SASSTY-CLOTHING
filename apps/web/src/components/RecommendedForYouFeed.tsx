"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

const MENS_RECOMMENDATIONS = [
  {
    id: "rec-men-1",
    title: "US Polo Assn Classic Pique Collar Shirt",
    category: "Shirts",
    brand: "US POLO ASSN",
    price: 2499,
    image:
      "https://assets.ajio.com/medias/sys_master/root/20240123/tBGd/65afe1468cdf1e0df5c6ece4/-473Wx593H-410456774-wht-MODEL.jpg",
  },
  {
    id: "rec-men-2",
    title: "320 GSM Drop Shoulder Heavyweight Tee",
    category: "Drop Shoulder Tees",
    brand: "SASSTY STREET",
    price: 1499,
    image:
      "https://cpimg.tistatic.com/09902589/b/4/Mens-Printed-Oversized-Drop-Shoulder-T-Shirt..jpg",
  },
  {
    id: "rec-men-3",
    title: "Urban Baggie Fit Cargo Pants",
    category: "Baggie Pants",
    brand: "SASSTY STREET",
    price: 2999,
    image:
      "https://cahoot.in/cdn/shop/files/CSMSSCR7358_1_1f1cc583-ccb6-4d54-938a-0f00c0d387e6.jpg?v=1756725498&width=800",
  },
  {
    id: "rec-men-4",
    title: "Tailored Straight Fit Chino Trousers",
    category: "Straight Fit Pants",
    brand: "ATELIER SASSTY",
    price: 2499,
    image:
      "https://media.landmarkshops.in/cdn-cgi/image/h=730,w=540,q=85,fit=cover/max-new/1000011402161-Brown-KHAKI-1000011402161-25072022_01-2100.jpg",
  },
];

export default function RecommendedForYouFeed() {
  const { addItem } = useCartStore();

  return (
    <div className="w-full bg-slate-50 border border-slate-200 rounded-3xl p-8 lg:p-10 space-y-8 shadow-sm font-sans">
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-4 font-mono">
        <Sparkles className="h-5 w-5 text-[#D4AF37]" />
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
          TAILORED FOR YOU — AI MENSWEAR MATCH
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
        {MENS_RECOMMENDATIONS.map((item) => (
          <div
            key={item.id}
            className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <Link
                href={`/product/${item.id}`}
                className="block relative overflow-hidden rounded-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-52 w-full object-cover rounded-xl bg-slate-100 transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&q=80";
                  }}
                />
              </Link>
              <div className="space-y-1">
                <span className="text-[10px] text-[#D4AF37] font-mono font-bold uppercase tracking-wider block">
                  {item.brand}
                </span>
                <Link href={`/product/${item.id}`} className="hover:underline">
                  <h4 className="text-xs font-bold font-serif line-clamp-1">{item.title}</h4>
                </Link>
                <div className="text-emerald-600 font-mono font-bold text-sm">
                  ₹{item.price.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            <button
              onClick={() =>
                addItem({
                  productId: item.id,
                  title: item.title,
                  slug: item.id,
                  price: item.price,
                  size: "M",
                  color: "Default",
                  image: item.image,
                  quantity: 1,
                })
              }
              className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-1.5 font-mono shadow-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Add Item</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
