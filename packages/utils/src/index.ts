export interface MediaFileSpec {
  id: string;
  url: string;
  altText?: string;
  mediaType: "IMAGE" | "VIDEO" | "MODEL_3D";
  position: number;
}

export function formatCurrencyINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function generateSKU(title: string, size: string, color: string): string {
  const cleanTitle = title.replace(/[^a-zA-Z0-9]/g, "").substring(0, 3).toUpperCase();
  const cleanColor = color.replace(/[^a-zA-Z0-9]/g, "").substring(0, 3).toUpperCase();
  return `SST-${cleanTitle}-${size}-${cleanColor}`;
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

export async function uploadToCloudStorage(file: File | Blob, folder = "uploads"): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const filename = `${folder}/${Date.now()}-${(file as File).name || "asset.png"}`;
  return `https://cdn.sassty.com/${filename}`;
}

export function validateMediaFile(file: File): { valid: boolean; error?: string } {
  const maxSizeBytes = 25 * 1024 * 1024; // 25MB
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif", "video/mp4", "model/gltf-binary"];

  if (file.size > maxSizeBytes) {
    return { valid: false, error: "File exceeds 25MB threshold limit." };
  }
  if (!allowedTypes.includes(file.type) && !file.name.endsWith(".glb")) {
    return { valid: false, error: "Unsupported media format. Use JPG, PNG, WEBP, MP4, or GLB." };
  }
  return { valid: true };
}