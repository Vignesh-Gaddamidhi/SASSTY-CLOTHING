/**
 * Generates a base64 SVG Low Quality Image Placeholder (LQIP)
 * for smooth image blur-up loading.
 */
export function generateBlurDataUrl(width: number = 10, height: number = 10): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><filter id="b" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1"/></filter><rect width="100%" height="100%" fill="#1e293b" filter="url(#b)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
