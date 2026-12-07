import { products } from "@/data/products";
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductFilters,
  type ProductListResponse,
} from "@/types/product";

export function getProductCategories() {
  return [...PRODUCT_CATEGORIES];
}

export function listProducts(filters: ProductFilters = {}): ProductListResponse {
  const normalizedSearch = filters.search?.trim().toLocaleLowerCase();
  let matches = products.filter((product) => {
    const matchesSearch =
      !normalizedSearch ||
      product.name.toLocaleLowerCase().includes(normalizedSearch);
    const matchesCategory =
      !filters.category || product.category === filters.category;
    const matchesMin =
      filters.minPrice === undefined || product.price >= filters.minPrice;
    const matchesMax =
      filters.maxPrice === undefined || product.price <= filters.maxPrice;

    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  });

  if (filters.sort === "price-asc") {
    matches = [...matches].sort((a, b) => a.price - b.price);
  } else if (filters.sort === "price-desc") {
    matches = [...matches].sort((a, b) => b.price - a.price);
  }

  return {
    products: matches,
    total: matches.length,
    categories: getProductCategories(),
  };
}

export function findProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
