import { describe, expect, it } from "vitest";
import { listProducts } from "@/server/product-catalog";

describe("listProducts", () => {
  it("searches product names without case sensitivity", () => {
    const result = listProducts({ search: "WIRELESS HEADPHONES" });

    expect(result.products.map((product) => product.id)).toEqual([
      "arc-wireless-headphones",
    ]);
  });

  it("filters by category and inclusive price bounds", () => {
    const result = listProducts({
      category: "Home",
      minPrice: 50,
      maxPrice: 80,
    });

    expect(result.products.map((product) => product.name)).toEqual([
      "Cloud Knit Throw",
      "Form Stoneware Vase",
    ]);
  });

  it("sorts prices in both directions without mutating the source catalog", () => {
    const ascending = listProducts({ sort: "price-asc" });
    const descending = listProducts({ sort: "price-desc" });

    expect(ascending.products[0].price).toBe(28);
    expect(descending.products[0].price).toBe(149);
    expect(listProducts().products[0].id).toBe("arc-wireless-headphones");
  });

  it("returns an empty result for a search with no matches", () => {
    const result = listProducts({ search: "not-a-real-product" });

    expect(result.total).toBe(0);
    expect(result.products).toEqual([]);
  });

  it("combines search, category, price bounds, and ascending sort", () => {
    const result = listProducts({
      search: "o",
      category: "Home",
      minPrice: 50,
      maxPrice: 80,
      sort: "price-asc",
    });

    expect(result.products.map((product) => product.name)).toEqual([
      "Form Stoneware Vase",
      "Cloud Knit Throw",
    ]);
  });

  it("combines search, category, price bounds, and descending sort", () => {
    const result = listProducts({
      search: "o",
      category: "Home",
      minPrice: 50,
      maxPrice: 80,
      sort: "price-desc",
    });

    expect(result.products.map((product) => product.name)).toEqual([
      "Cloud Knit Throw",
      "Form Stoneware Vase",
    ]);
  });
});
