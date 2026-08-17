export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain: string;
  createdAt: string;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  fullName: string;
  role: "SUPER_ADMIN" | "ADMIN" | "WAREHOUSE_MANAGER" | "CUSTOMER";
  createdAt: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: "S" | "M" | "L" | "XL" | "XXL";
  color: string;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  tenantId: string;
  title: string;
  slug: string;
  description: string;
  basePrice: number;
  currency: string;
  category: string;
  images: string[];
  variants: ProductVariant[];
  createdAt: string;
}