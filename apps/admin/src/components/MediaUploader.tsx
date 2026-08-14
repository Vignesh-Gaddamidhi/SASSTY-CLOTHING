"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, X, Star, ArrowLeft, ArrowRight, AlertCircle } from "lucide-react";

export interface MediaFileSpec {
  file: File;
  previewUrl: string;
  position: number;
  isCover: boolean;
  uploadProgress: number;
  status: "uploading" | "complete" | "error";
  cloudUrl?: string;
}

interface MediaUploaderProps {
  initialImages?: string[];
  onChange?: (images: string[]) => void;
}

export function MediaUploader({ initialImages = [], onChange }: MediaUploaderProps) {
  const [items, setItems] = useState<MediaFileSpec[]>(
    initialImages.map((url, idx) => ({
      file: new File([], `image-${idx}.jpg`),
      previewUrl: url,
      position: idx,
      isCover: idx === 0,
      uploadProgress: 100,
      status: "complete",
      cloudUrl: url,
    }))
  );

  const [errorMessage, setErrorMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | File[]) => {
    setErrorMessage("");
    const fileList = Array.from(files);

    if (fileList.length === 0) return;

    const newSpecs: MediaFileSpec[] = fileList.map((file, idx) => {
      const objectUrl = URL.createObjectURL(file);
      return {
        file,
        previewUrl: objectUrl,
        position: items.length + idx,
        isCover: items.length === 0 && idx === 0,
        uploadProgress: 100,
        status: "complete" as const,
        cloudUrl: objectUrl,
      };
    });

    const updated = [...items, ...newSpecs];
    setItems(updated);
    if (onChange) {
      onChange(updated.map((i) => i.previewUrl));
    }
  };

  const setCoverImage = (index: number) => {
    setItems((prev) => {
      const updated = prev.map((item, idx) => ({
        ...item,
        isCover: idx === index,
      }));
      if (onChange) onChange(updated.map((i) => i.previewUrl));
      return updated;
    });
  };

  const movePosition = (index: number, direction: "left" | "right") => {
    const targetIdx = direction === "left" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= items.length) return;

    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[targetIdx];
    newItems[targetIdx] = temp;

    const reordered = newItems.map((item, idx) => ({ ...item, position: idx }));
    setItems(reordered);
    if (onChange) onChange(reordered.map((i) => i.previewUrl));
  };

  const removeItem = (index: number) => {
    setItems((prev) => {
      const filtered = prev.filter((_, idx) => idx !== index);
      const reordered = filtered.map((item, idx) => ({
        ...item,
        position: idx,
        isCover: idx === 0,
      }));
      if (onChange) onChange(reordered.map((i) => i.previewUrl));
      return reordered;
    });
  };

  return (
    <div className="space-y-4 font-sans text-xs">
      {/* Drag & Drop Target Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed p-8 text-center cursor-pointer transition-all rounded-2xl ${
          isDragging
            ? "border-amber-500 bg-amber-500/10 scale-[1.01]"
            : "border-slate-700 bg-[#0f172a] hover:border-indigo-500 hover:bg-[#0f172a]/80"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          multiple
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          className="hidden"
        />
        <UploadCloud className="h-10 w-10 text-indigo-400 mx-auto mb-2" />
        <p className="text-xs font-bold uppercase tracking-wider text-white">
          Drag high-resolution images here or click to browse
        </p>
        <p className="text-[11px] text-slate-400 mt-1 font-mono">
          Supports JPG, PNG, WEBP, AVIF up to 25MB. First image serves as primary cover.
        </p>
      </div>

      {errorMessage && (
        <p className="text-xs font-bold text-red-400 flex items-center gap-1.5 font-mono">
          <AlertCircle className="h-4 w-4" />
          <span>{errorMessage}</span>
        </p>
      )}

      {/* Grid Previews with Order Controls */}
      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`relative aspect-[3/4] bg-[#0f172a] border group overflow-hidden rounded-xl shadow-md ${
                item.isCover ? "border-amber-500 border-2" : "border-slate-700"
              }`}
            >
              <img
                src={item.previewUrl}
                alt={`Media ${idx + 1}`}
                className="h-full w-full object-cover"
              />

              {/* Cover Badge */}
              {item.isCover ? (
                <span className="absolute top-2 left-2 bg-amber-500 text-black text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest flex items-center gap-1 shadow-md font-mono rounded">
                  <Star className="h-3 w-3 fill-black" />
                  COVER
                </span>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCoverImage(idx);
                  }}
                  className="absolute top-2 left-2 bg-black/80 hover:bg-black text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity rounded font-mono"
                >
                  Make Cover
                </button>
              )}

              {/* Action Controls Bar */}
              <div className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-md p-1.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                <div className="flex items-center space-x-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      movePosition(idx, "left");
                    }}
                    className="p-1 text-white hover:text-amber-400 disabled:opacity-30"
                    title="Move Left"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      movePosition(idx, "right");
                    }}
                    className="p-1 text-white hover:text-amber-400 disabled:opacity-30"
                    title="Move Right"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeItem(idx);
                  }}
                  className="p-1 text-red-400 hover:text-red-300"
                  title="Remove Image"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
