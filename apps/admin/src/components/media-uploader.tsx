"use client";

import React, { useState } from "react";
import { Upload, X, Check, Image as ImageIcon } from "lucide-react";
import { validateMediaFile, uploadToCloudStorage, MediaFileSpec } from "@sassty/utils";

interface MediaUploaderProps {
  initialImages?: string[];
  onChange?: (images: string[]) => void;
}

export function MediaUploader({ initialImages = [], onChange }: MediaUploaderProps) {
  const [items, setItems] = useState<MediaFileSpec[]>(
    initialImages.map((url, idx) => ({
      id: `media-${idx}-${Date.now()}`,
      url,
      mediaType: "IMAGE",
      position: idx
    }))
  );

  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const newItems: MediaFileSpec[] = [...items];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const validation = validateMediaFile(file);
      if (!validation.valid) {
        alert(validation.error || "Invalid file");
        continue;
      }

      try {
        const uploadedUrl = await uploadToCloudStorage(file);
        newItems.push({
          id: `media-${newItems.length}-${Date.now()}`,
          url: uploadedUrl,
          mediaType: file.type.startsWith("video") ? "VIDEO" : "IMAGE",
          position: newItems.length
        });
      } catch (err) {
        console.error("Upload failed:", err);
      }
    }

    setItems(newItems);
    setIsUploading(false);
    if (onChange) {
      onChange(newItems.map((item) => item.url));
    }
  };

  const removeItem = (id: string) => {
    const filtered = items.filter((item) => item.id !== id);
    setItems(filtered);
    if (onChange) {
      onChange(filtered.map((item) => item.url));
    }
  };

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <div key={item.id} className="relative group w-24 h-24 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900">
            <img src={item.url} alt="Media asset" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        <label className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-700 hover:border-indigo-500 bg-slate-900/50 flex flex-col items-center justify-center cursor-pointer transition-all">
          <Upload className="h-5 w-5 text-slate-400 mb-1" />
          <span className="text-[10px] text-slate-400 font-bold">{isUploading ? "Uploading..." : "Add Media"}</span>
          <input type="file" multiple accept="image/*,video/*" onChange={handleFileChange} className="hidden" disabled={isUploading} />
        </label>
      </div>
    </div>
  );
}