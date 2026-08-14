/**
 * Format ISO date string into readable format (e.g. "Aug 4, 2026")
 */
export function formatDate(dateString: string | Date, locale = "en-US"): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Format ISO date string into timestamp (e.g. "Aug 4, 2026, 06:30 PM")
 */
export function formatDateTime(dateString: string | Date, locale = "en-US"): string {
  const date = new Date(dateString);
  return date.toLocaleString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
