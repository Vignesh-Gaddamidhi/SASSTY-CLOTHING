export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  color: string;
  priceOverride?: number;
  stockCount: number;
  barcode?: string;
}

export interface Product {
  id: string;
  tenantId: string;
  title: string;
  slug: string;
  description: string;
  basePrice: number;
  category: string;
  images: string[];
  variants: ProductVariant[];
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}
