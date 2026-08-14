"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

interface HeroSlide {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    category: "AUTUMN / WINTER '26 DROP",
    title: "HEAVYWEIGHT OVERSIZED TEES",
    subtitle:
      "320 GSM French terry combed cotton with drop-shoulder tailoring and structured drape.",
    ctaText: "EXPLORE TEES COLLECTION",
    ctaLink: "/collections/tees",
    image:
      "https://www.brandblackjack.com/cdn/shop/files/EssentialBlackOversizedT-Shirt_PremiumStreetFitMinimalUrbanBasic-1.png?v=1771267217&width=1024",
  },
  {
    id: "slide-2",
    category: "LUXURY TAILORING",
    title: "US POLO & OXFORD SHIRTS",
    subtitle: "Classic pique collars, slim-fit button-downs, and refined Italian linen weaves.",
    ctaText: "SHOP SHIRTS DROP",
    ctaLink: "/collections/shirts",
    image:
      "https://assets.ajio.com/medias/sys_master/root/20250420/CRcP/6804f90055340d4b4fea3227/-473Wx593H-701478644-navy-MODEL.jpg",
  },
  {
    id: "slide-3",
    category: "STREETWEAR BOTTOMS",
    title: "URBAN BAGGIE CARGO PANTS",
    subtitle: "Tactical multi-pocket cargo trousers and loose-fit relaxed silhouettes for men.",
    ctaText: "DISCOVER BOTTOMWEAR",
    ctaLink: "/collections/cargo",
    image:
      "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQS39JjF44dZr0I_3zsFYNSZ26eT9ygIdCzo3QXXNNCh1SAuwW7_OR_cFYSeX62gYQGYKvRyGkDxUvIuto",
  },
  {
    id: "slide-4",
    category: "JAPANESE SELVEDGE",
    title: "RAW DENIM & CHINO TROUSERS",
    subtitle: "14oz shuttle-loomed selvedge denim and tailored straight-fit khaki chinos.",
    ctaText: "EXPLORE DENIM",
    ctaLink: "/collections/denim",
    image:
      "https://denimhunters.com/wp-content/uploads/Denim-Style-FAQ-on-Denimhunters-2-edited.jpg",
  },
  {
    id: "slide-5",
    category: "WINTER FLEECE",
    title: "450 GSM HEAVYWEIGHT HOODIES",
    subtitle: "Vintage acid-washed pullover hoodies and organic wool knit sweaters.",
    ctaText: "SHOP HOODIES",
    ctaLink: "/collections/hoodies",
    image:
      "https://cdn.shopify.com/s/files/1/0895/1811/3106/files/mens-hoodie-style-guide-hero.png",
  },
  {
    id: "slide-6",
    category: "RESORTWEAR CAPSULE",
    title: "PURE FRENCH LINEN SHIRTS",
    subtitle: "Monochromatic luxury linen resort shirts crafted for warm weather elegance.",
    ctaText: "DISCOVER LINEN",
    ctaLink: "/collections/shirts",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSX4UVKO1Rv-XtUkIHbsAuiAcntF7b4ebZu7fx1-bXXzsuvbkFxo_KOLGCeosz9WI36QB-RfRZVkc-zuic",
  },
  {
    id: "slide-7",
    category: "ATELIER OUTERWEAR",
    title: "MATTE LEATHER & CASHMERE OVERCOATS",
    subtitle: "Structured double-breasted coats and Italian calfskin leather outerwear.",
    ctaText: "SHOP OUTERWEAR",
    ctaLink: "/collections/outerwear",
    image: "https://www.tomjames.com/pics/blog/TJM66713_1084.jpg",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  // Automatic 6-second slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const handlePrev = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const active = HERO_SLIDES[currentSlide];

  return (
    <section className="relative h-[calc(100vh-4rem)] min-h-[600px] w-full overflow-hidden bg-slate-950 text-white font-sans">
      {/* Background Image Carousel with Parallax */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          style={{ y, opacity }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="absolute inset-0 h-full w-full"
        >
          <img
            src={active.image}
            alt={active.title}
            className="h-full w-full object-cover object-center brightness-75"
          />
          {/* Multi-stage Dark Gradient Overlays for High Contrast Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content Overlay */}
      <div className="relative z-10 container mx-auto flex h-full flex-col justify-end px-6 pb-16 sm:px-12 sm:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="max-w-2xl space-y-4"
          >
            {/* Category Tag */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-xl text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-widest backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{active.category}</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl md:text-7xl leading-none"
            >
              {active.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-sm font-sans leading-relaxed text-slate-300 sm:text-base max-w-xl"
            >
              {active.subtitle}
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={itemVariants} className="pt-4">
              <Link
                href={active.ctaLink}
                className="inline-flex items-center space-x-3 bg-[#D4AF37] hover:bg-amber-400 px-8 py-4 text-xs font-bold font-mono uppercase tracking-widest text-slate-950 transition-all duration-300 rounded-xl shadow-2xl hover:scale-105"
              >
                <span>{active.ctaText}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls & Slide Indicators */}
      <div className="absolute bottom-8 right-6 z-20 flex items-center space-x-4 sm:bottom-12 sm:right-12">
        {/* Slide Counter Dots */}
        <div className="hidden sm:flex items-center space-x-2 mr-4">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? "w-8 bg-[#D4AF37]" : "w-2 bg-white/40 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handlePrev}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-black/50 backdrop-blur-md text-white transition hover:border-[#D4AF37] hover:bg-black"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Slide Counter Text */}
        <span className="text-xs font-mono font-bold tracking-widest text-slate-300">
          0{currentSlide + 1} / 0{HERO_SLIDES.length}
        </span>

        <button
          onClick={handleNext}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-black/50 backdrop-blur-md text-white transition hover:border-[#D4AF37] hover:bg-black"
          aria-label="Next Slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
