import { NextRequest, NextResponse } from "next/server";
import { parsePriceInput } from "@/lib/price-input";
import { listProducts } from "@/server/product-catalog";
import {
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductFilters,
  type ProductSort,
} from "@/types/product";

function isProductCategory(value: string): value is ProductCategory {
  return PRODUCT_CATEGORIES.some((category) => category === value);
}

function isProductSort(value: string): value is ProductSort {
  return value === "price-asc" || value === "price-desc";
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const minPriceResult = parsePriceInput(params.get("minPrice") ?? "", "minPrice");
  const maxPriceResult = parsePriceInput(params.get("maxPrice") ?? "", "maxPrice");

  if (minPriceResult.error || maxPriceResult.error) {
    return NextResponse.json(
      { error: minPriceResult.error ?? maxPriceResult.error },
      { status: 400 },
    );
  }

  const minPrice = minPriceResult.value;
  const maxPrice = maxPriceResult.value;
  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice > maxPrice
  ) {
    return NextResponse.json(
      { error: "minPrice cannot be greater than maxPrice." },
      { status: 400 },
    );
  }

  const categoryParam = params.get("category") ?? "";
  if (categoryParam && !isProductCategory(categoryParam)) {
    return NextResponse.json(
      { error: "category is not supported." },
      { status: 400 },
    );
  }

  const sortParam = params.get("sort") ?? "";
  if (sortParam && !isProductSort(sortParam)) {
    return NextResponse.json(
      { error: "sort must be price-asc or price-desc." },
      { status: 400 },
    );
  }

  const category = PRODUCT_CATEGORIES.find((item) => item === categoryParam);
  const sort: ProductSort | undefined = isProductSort(sortParam)
    ? sortParam
    : undefined;
  const filters: ProductFilters = {
    search: params.get("search") ?? undefined,
    category,
    minPrice,
    maxPrice,
    sort,
  };

  return NextResponse.json(listProducts(filters), {
    headers: { "Cache-Control": "no-store" },
  });
}
