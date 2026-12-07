export const PRODUCT_CATEGORIES = [
  "Accessories",
  "Audio",
  "Home",
  "Kitchen",
  "Wellness",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type ProductSort = "price-asc" | "price-desc";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  imageAlt: string;
  stockQuantity?: number | null;
  description: string;
};

export type ProductFilters = {
  search?: string;
  category?: ProductCategory;
  minPrice?: number;
  maxPrice?: number;
  sort?: ProductSort;
};

export type ProductListResponse = {
  products: Product[];
  total: number;
  categories: ProductCategory[];
};
