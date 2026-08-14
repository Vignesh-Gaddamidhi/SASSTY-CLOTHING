/**
 * Generate clean URL-friendly slugs from title strings
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
}

/**
 * Generate standardized SKU strings for apparel variants
 */
export function generateSKU(
  brandSlug: string,
  category: string,
  size: string,
  color: string
): string {
  const brandCode = brandSlug.substring(0, 3).toUpperCase();
  const catCode = category.substring(0, 3).toUpperCase();
  const colorCode = color.substring(0, 3).toUpperCase();
  const sizeCode = size.toUpperCase();
  return `${brandCode}-${catCode}-${colorCode}-${sizeCode}`;
}
