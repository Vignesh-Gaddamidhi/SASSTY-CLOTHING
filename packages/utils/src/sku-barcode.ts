/**
 * Generates a structured SASSTY SKU string
 * Format: [BRAND_CODE]-[CATEGORY_CODE]-[TITLE_SLUG]-[SIZE]-[COLOR_CODE]
 */
export function generateSku(options: {
  brand: string;
  category: string;
  title: string;
  size: string;
  colorName: string;
}): string {
  const brandCode =
    options.brand
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 3) || "SST";
  const catCode =
    options.category
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 3) || "GEN";
  const titleCode =
    options.title
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 4) || "ITEM";
  const sizeCode = options.size.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const colorCode = options.colorName
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 3);

  return `${brandCode}-${catCode}-${titleCode}-${sizeCode}-${colorCode}`;
}

export const generateSKU = generateSku;

/**
 * Calculates EAN-13 Checksum Digit using Modulus 10 algorithm
 * Guarantees a safe 12-digit numeric base by sanitizing and padding if needed.
 */
export function calculateEan13Checksum(digits12: string): number {
  // Sanitize input: retain numeric characters only
  const cleanDigits = (digits12 || "").replace(/\D/g, "");

  // Ensure exactly 12 digits (pad with trailing zeroes or slice if longer)
  const base12 = cleanDigits.padEnd(12, "0").slice(0, 12);

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = parseInt(base12[i], 10);
    sum += i % 2 === 0 ? digit : digit * 3;
  }

  const remainder = sum % 10;
  return remainder === 0 ? 0 : 10 - remainder;
}

/**
 * Generates a valid 13-digit EAN Barcode number with country prefix (e.g. 890 for India)
 */
export function generateEan13(prefix = "890", sequenceNumber?: number): string {
  const cleanPrefix = (prefix || "890").replace(/\D/g, "").slice(0, 3) || "890";

  const seqStr =
    sequenceNumber !== undefined
      ? sequenceNumber.toString().replace(/\D/g, "").padStart(9, "0")
      : Math.floor(100000000 + Math.random() * 900000000).toString();

  const base12 = `${cleanPrefix}${seqStr}`.slice(0, 12);
  const checksum = calculateEan13Checksum(base12);

  return `${base12}${checksum}`;
}

/**
 * Validates any EAN-13 barcode string
 */
export function validateEan13(ean13: string): boolean {
  if (!ean13 || typeof ean13 !== "string") return false;
  const cleanEan = ean13.replace(/\D/g, "");
  if (cleanEan.length !== 13) return false;

  const base12 = cleanEan.slice(0, 12);
  const checksum = parseInt(cleanEan[12], 10);
  return calculateEan13Checksum(base12) === checksum;
}
