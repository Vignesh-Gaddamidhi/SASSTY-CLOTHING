/**
 * Format numbers into currency strings (USD, INR, EUR)
 */
export function formatCurrency(
  amount: number,
  currency: "USD" | "INR" | "EUR" = "INR",
  locale = "en-IN"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculate tax amount given subtotal and GST percentage
 */
export function calculateGST(
  subtotal: number,
  gstRate = 18
): { taxAmount: number; totalWithTax: number } {
  const taxAmount = (subtotal * gstRate) / 100;
  const totalWithTax = subtotal + taxAmount;
  return {
    taxAmount: Math.round(taxAmount * 100) / 100,
    totalWithTax: Math.round(totalWithTax * 100) / 100,
  };
}
