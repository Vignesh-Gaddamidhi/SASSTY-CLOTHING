// ==========================================
// INDIAN GST COMPLIANCE & TAX ENGINE
// ==========================================

export interface GstTaxCalculationInput {
  originState: string; // Dispatch Warehouse State (e.g. "Telangana")
  destinationState: string; // Customer Shipping State (e.g. "Karnataka")
  unitPrice: number; // Base selling price per unit
  quantity: number;
  hsnCode?: string; // e.g. "6203" for Men's Apparel
}

export interface GstLineTaxBreakdown {
  hsnCode: string;
  taxableValue: number;
  gstRate: number; // Standard 5% or 12% for apparel based on price threshold
  isIntraState: boolean; // Origin State === Destination State
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  totalTax: number;
  lineTotal: number;
}

/**
 * Standardizes state names for accurate GST state code matching
 */
export function normalizeStateName(state: string): string {
  return state
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Calculates item GST rate based on Indian Apparel Tax Slab Rules:
 * - Apparel unit price <= Rs 1,000 -> 5% GST
 * - Apparel unit price > Rs 1,000 -> 12% GST
 */
export function getApparelGstRate(unitPrice: number): number {
  return unitPrice <= 1000 ? 5.0 : 12.0;
}

/**
 * Calculates item-level CGST, SGST, and IGST breakdowns
 */
export function calculateLineGst(input: GstTaxCalculationInput): GstLineTaxBreakdown {
  const taxableValue = input.unitPrice * input.quantity;
  const gstRate = getApparelGstRate(input.unitPrice);
  const hsnCode = input.hsnCode || "6203"; // Default HSN for woven garments

  const normOrigin = normalizeStateName(input.originState);
  const normDest = normalizeStateName(input.destinationState);

  const isIntraState = normOrigin === normDest;
  const totalTax = (taxableValue * gstRate) / 100;

  let cgstRate = 0;
  let cgstAmount = 0;
  let sgstRate = 0;
  let sgstAmount = 0;
  let igstRate = 0;
  let igstAmount = 0;

  if (isIntraState) {
    // Intra-state supply: CGST (50%) + SGST (50%)
    cgstRate = gstRate / 2;
    sgstRate = gstRate / 2;
    cgstAmount = totalTax / 2;
    sgstAmount = totalTax / 2;
  } else {
    // Inter-state supply: IGST (100%)
    igstRate = gstRate;
    igstAmount = totalTax;
  }

  return {
    hsnCode,
    taxableValue,
    gstRate,
    isIntraState,
    cgstRate,
    cgstAmount,
    sgstRate,
    sgstAmount,
    igstRate,
    igstAmount,
    totalTax,
    lineTotal: taxableValue + totalTax,
  };
}
