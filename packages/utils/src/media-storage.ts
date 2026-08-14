export interface MediaFileSpec {
  file: File;
  previewUrl: string;
  position: number;
  isCover: boolean;
  uploadProgress: number;
  status: "idle" | "uploading" | "complete" | "error";
  cloudUrl?: string;
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25MB Max for High-Res Fashion Imagery

/**
 * Validates file size and MIME type
 */
export function validateMediaFile(file: File): { valid: boolean; error?: string } {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type (${file.type}). Supported formats: JPG, PNG, WEBP, AVIF.`,
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds 25MB limit (${(file.size / (1024 * 1024)).toFixed(1)}MB).`,
    };
  }

  return { valid: true };
}

/**
 * Simulates S3 / Cloudinary Direct Direct Upload Stream
 */
export async function uploadToCloudStorage(
  file: File,
  onProgress?: (progress: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      if (onProgress) onProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        // Generate mock CDN URL
        const mockCdnUrl = `https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop`;
        resolve(mockCdnUrl);
      }
    }, 150);
  });
}
