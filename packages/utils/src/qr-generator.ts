import * as QRCode from "qrcode";

export interface QrCodeOptions {
  width?: number;
  margin?: number;
  darkColor?: string;
  lightColor?: string;
}

/**
 * Builds the canonical public product URL for physical tag scanning
 */
export function buildProductScanUrl(productSlug: string, domain = "https://sassty.com"): string {
  return `${domain.replace(/\/$/, "")}/product/${productSlug}`;
}

/**
 * Generates a PNG Data URL string for image src rendering
 */
export async function generateQrDataUrl(
  text: string,
  options: QrCodeOptions = {}
): Promise<string> {
  const { width = 300, margin = 2, darkColor = "#111111", lightColor = "#FFFFFF" } = options;

  try {
    return await QRCode.toDataURL(text, {
      width,
      margin,
      color: {
        dark: darkColor,
        light: lightColor,
      },
      errorCorrectionLevel: "H", // High error correction for printed hangtags
    });
  } catch (error) {
    console.error("Failed to generate QR Data URL:", error);
    throw error;
  }
}

/**
 * Generates raw SVG markup for vector printing on garment labels
 */
export async function generateQrSvg(text: string, options: QrCodeOptions = {}): Promise<string> {
  const { width = 300, margin = 2, darkColor = "#111111", lightColor = "#FFFFFF" } = options;

  try {
    return await QRCode.toString(text, {
      type: "svg",
      width,
      margin,
      color: {
        dark: darkColor,
        light: lightColor,
      },
      errorCorrectionLevel: "H",
    });
  } catch (error) {
    console.error("Failed to generate QR SVG:", error);
    throw error;
  }
}
