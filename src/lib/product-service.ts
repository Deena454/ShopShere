import apiClient from "@/lib/api-client";
import type {
  Product,
  ProductFilters,
  ProductListResponse,
} from "@/types/product";

export async function getProducts(filters: ProductFilters) {
  const { data } = await apiClient.get<ProductListResponse>("/products", {
    params: filters,
  });
  return data;
}

export async function getProduct(id: string) {
  const { data } = await apiClient.get<Product>(
    `/products/${encodeURIComponent(id)}`,
  );
  return data;
}
