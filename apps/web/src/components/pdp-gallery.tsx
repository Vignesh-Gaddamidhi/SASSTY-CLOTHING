"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";

interface PdpGalleryProps {
  images: string[];
  title: string;
  activeImageIndex?: number;
  onImageIndexChange?: (index: number) => void;
}

export function PdpGallery({
  images,
  title,
  activeImageIndex = 0,
  onImageIndexChange,
}: PdpGalleryProps) {
  const [internalIndex, setInternalIndex] = useState(activeImageIndex);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    setInternalIndex(activeImageIndex);
  }, [activeImageIndex]);

  const setIndex = (idx: number) => {
    setInternalIndex(idx);
    if (onImageIndexChange) onImageIndexChange(idx);
  };

  const activeImage = images[internalIndex] || images[0];

  const handleNext = () => setIndex((internalIndex + 1) % images.length);
  const handlePrev = () => setIndex((internalIndex - 1 + images.length) % images.length);

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 w-full">
      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto no-scrollbar max-h-[600px]">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`relative aspect-[3/4] w-20 flex-shrink-0 overflow-hidden bg-secondary border-2 transition-all ${
              internalIndex === idx
                ? "border-amber-500 scale-95 shadow-md"
                : "border-border opacity-70 hover:opacity-100"
            }`}
          >
            <img
              src={img}
              alt={`${title} view ${idx + 1}`}
              className="h-full w-full object-cover object-center"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative flex-1 aspect-[3/4] w-full overflow-hidden bg-secondary border border-border group">
        <motion.img
          key={activeImage}
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          src={activeImage}
          alt={title}
          className="h-full w-full object-cover object-center cursor-zoom-in"
          onClick={() => setIsZoomOpen(true)}
        />

        <button
          onClick={() => setIsZoomOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-background text-foreground shadow-md border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
          aria-label="Zoom Image"
        >
          <ZoomIn className="h-4 w-4" />
        </button>

        {images.length > 1 && (
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePrev}
              className="pointer-events-auto p-2.5 rounded-full bg-background text-foreground shadow-md border border-border hover:scale-110 transition-transform"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto p-2.5 rounded-full bg-background text-foreground shadow-md border border-border hover:scale-110 transition-transform"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setIsZoomOpen(false)}
              className="absolute top-6 right-6 p-3 text-white bg-neutral-800 rounded-full hover:bg-neutral-700 transition-colors shadow-lg"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={activeImage}
              alt={title}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
