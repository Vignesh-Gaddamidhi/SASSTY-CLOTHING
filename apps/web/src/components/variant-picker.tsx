"use client";

import React from "react";
import { Check, AlertCircle } from "lucide-react";

export interface ColorVariant {
  id: string;
  name: string;
  value: string;
  imageIndex: number;
}

export interface SizeVariant {
  name: "XS" | "S" | "M" | "L" | "XL" | "XXL";
  inStock: boolean;
  stockCount: number;
}

interface VariantPickerProps {
  colors: ColorVariant[];
  sizes: SizeVariant[];
  selectedColor: ColorVariant;
  selectedSize: SizeVariant;
  onSelectColor: (color: ColorVariant) => void;
  onSelectSize: (size: SizeVariant) => void;
  onOpenSizeGuide: () => void;
}

export function VariantPicker({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onSelectColor,
  onSelectSize,
  onOpenSizeGuide,
}: VariantPickerProps) {
  return (
    <div className="space-y-6 font-sans">
      <div className="space-y-2.5">
        <div className="flex justify-between items-center text-xs uppercase tracking-wider font-bold text-foreground font-mono">
          <span>
            Color:{" "}
            <span className="text-muted-foreground font-semibold font-sans">
              {selectedColor.name}
            </span>
          </span>
        </div>

        <div className="flex items-center space-x-3">
          {colors.map((color) => {
            const isSelected = selectedColor.id === color.id;
            return (
              <button
                key={color.id}
                onClick={() => onSelectColor(color)}
                className={`relative h-9 w-9 rounded-full border-2 transition-all shadow-sm flex items-center justify-center ${
                  isSelected
                    ? "border-primary scale-110 ring-2 ring-primary/20"
                    : "border-border/80 hover:border-primary opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
                aria-label={`Select color ${color.name}`}
              >
                {isSelected && (
                  <Check
                    className={`h-4 w-4 ${
                      color.value.toLowerCase() === "#ffffff" ||
                      color.value.toLowerCase() === "#f5f5f5"
                        ? "text-black"
                        : "text-white"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex justify-between items-center text-xs uppercase tracking-wider font-bold text-foreground">
          <span>Select Size</span>
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="text-amber-600 dark:text-amber-400 underline text-[11px] font-semibold hover:opacity-80 transition-opacity font-mono"
          >
            Size Guide & Fit Predictor
          </button>
        </div>

        <div className="grid grid-cols-6 gap-2 font-mono">
          {sizes.map((size) => {
            const isSelected = selectedSize.name === size.name;
            const isAvailable = size.inStock;

            return (
              <button
                key={size.name}
                disabled={!isAvailable}
                onClick={() => onSelectSize(size)}
                className={`relative py-3.5 text-xs font-bold uppercase tracking-wider border rounded-xl transition-all ${
                  !isAvailable
                    ? "border-border/40 text-muted-foreground/40 bg-secondary/30 cursor-not-allowed line-through"
                    : isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow-sm scale-[1.02]"
                      : "border-border text-foreground hover:border-primary bg-background"
                }`}
              >
                {size.name}
                {isAvailable && size.stockCount <= 3 && (
                  <span className="absolute -top-1 -right-1 flex h-2 w-2 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </div>

        {!selectedSize.inStock ? (
          <p className="text-[11px] font-semibold text-red-500 flex items-center gap-1 mt-1 font-mono">
            <AlertCircle className="h-3.5 w-3.5" /> Size {selectedSize.name} is currently out of
            stock.
          </p>
        ) : selectedSize.stockCount <= 3 ? (
          <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-1 animate-pulse font-mono">
            <AlertCircle className="h-3.5 w-3.5" /> Only {selectedSize.stockCount} left in size{" "}
            {selectedSize.name}.
          </p>
        ) : null}
      </div>
    </div>
  );
}
