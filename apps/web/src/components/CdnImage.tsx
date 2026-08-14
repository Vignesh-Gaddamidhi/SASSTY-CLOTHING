"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";

interface CdnImageProps extends Omit<ImageProps, "src" | "alt"> {
  src: string;
  alt: string;
  aspectRatio?: "3/4" | "1/1" | "16/9" | "4/3";
}

export function CdnImage({
  src,
  alt,
  aspectRatio = "3/4",
  className = "",
  width,
  height,
  fill,
  priority = false,
  ...props
}: CdnImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const aspectClassMap = {
    "3/4": "aspect-[3/4]",
    "1/1": "aspect-square",
    "16/9": "aspect-video",
    "4/3": "aspect-[4/3]",
  };

  const defaultBlurUrl =
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMCAxMCI+PGZpbHRlciBpZD0iYiI+PGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iMSIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxZTI5M2IiIGZpbHRlcj0idXJsKCNiKSIvPjwvc3ZnPg==";

  return (
    <div
      className={`relative overflow-hidden bg-secondary ${aspectClassMap[aspectRatio]} ${className}`}
    >
      {fill ? (
        <Image
          src={src || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518"}
          alt={alt}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={defaultBlurUrl}
          onLoad={() => setIsLoaded(true)}
          className={`object-cover w-full h-full transition-all duration-500 ${
            isLoaded ? "scale-100 blur-0 opacity-100" : "scale-105 blur-md opacity-80"
          }`}
          {...props}
        />
      ) : (
        <Image
          src={src || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518"}
          alt={alt}
          width={width || 800}
          height={height || 1066}
          priority={priority}
          placeholder="blur"
          blurDataURL={defaultBlurUrl}
          onLoad={() => setIsLoaded(true)}
          className={`object-cover w-full h-full transition-all duration-500 ${
            isLoaded ? "scale-100 blur-0 opacity-100" : "scale-105 blur-md opacity-80"
          }`}
          {...props}
        />
      )}
    </div>
  );
}
