"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useMemo, useState } from "react";
import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import ProductGridSkeleton from "@/components/products/ProductGridSkeleton";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { parsePriceInput } from "@/lib/price-input";
import { getProducts } from "@/lib/product-service";
import type { ProductCategory, ProductFilters as ProductQueryFilters } from "@/types/product";

type SortChoice = "featured" | "price-asc" | "price-desc";

export default function ProductListing() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProductCategory | "">("");
  const [minPriceInput, setMinPriceInput] = useState("");
  const [maxPriceInput, setMaxPriceInput] = useState("");
  const [sort, setSort] = useState<SortChoice>("featured");

  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const debouncedMinPrice = useDebouncedValue(minPriceInput, 300);
  const debouncedMaxPrice = useDebouncedValue(maxPriceInput, 300);
  const minPriceResult = parsePriceInput(debouncedMinPrice, "Minimum price");
  const maxPriceResult = parsePriceInput(debouncedMaxPrice, "Maximum price");
  const minPrice = minPriceResult.value;
  const maxPrice = maxPriceResult.value;
  const invalidPriceRange =
    minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice;
  const hasInvalidPrice =
    Boolean(minPriceResult.error || maxPriceResult.error) || invalidPriceRange;

  const filters = useMemo<ProductQueryFilters>(
    () => ({
      search: debouncedSearch || undefined,
      category: category || undefined,
      minPrice,
      maxPrice,
      sort: sort === "featured" ? undefined : sort,
    }),
    [category, debouncedSearch, maxPrice, minPrice, sort],
  );

  const productsQuery = useQuery({
    queryKey: ["products", filters],
    queryFn: () => getProducts(filters),
    enabled: !hasInvalidPrice,
  });

  const hasActiveFilters = Boolean(
    search.trim() ||
      category ||
      minPriceInput ||
      maxPriceInput ||
      sort !== "featured",
  );

  function clearFilters() {
    setSearch("");
    setCategory("");
    setMinPriceInput("");
    setMaxPriceInput("");
    setSort("featured");
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 pt-5 sm:px-7 sm:pt-8 lg:px-12">
      <header className="mb-12 flex items-center justify-between border-b border-[#e7e5df] pb-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d5947]"
        >
          <span className="grid size-9 place-items-center rounded-full bg-[#3d5947] text-sm font-semibold text-white">
            S
          </span>
          <span className="text-lg font-semibold tracking-[-0.04em] text-[#252823]">
            ShopSphere
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-6">
          <a
            href="#products"
            className="text-sm font-medium text-[#50544d] hover:text-[#3d5947]"
          >
            Shop all
          </a>
          <span className="hidden text-sm text-[#85877f] sm:inline">
            Thoughtful finds for everyday
          </span>
        </nav>
      </header>

      <section className="mb-9 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#536f5b]">
            The ShopSphere collection
          </p>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.06] tracking-[-0.06em] text-[#252823] sm:text-5xl lg:text-6xl">
            Find your next
            <br className="hidden sm:block" /> favorite thing.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#70736b] sm:text-base">
            Useful, beautiful pieces for the everyday. Explore the collection
            and make room for something good.
          </p>
        </div>
        <div className="rounded-2xl bg-[#ecefe8] px-5 py-4 md:min-w-48">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#657063]">
            Curated for you
          </p>
          <p className="mt-2 text-sm font-medium text-[#354439]">
            Good design. Better days.
          </p>
        </div>
      </section>

      <ProductFilters
        search={search}
        categories={productsQuery.data?.categories ?? []}
        category={category}
        minPrice={minPriceInput}
        maxPrice={maxPriceInput}
        minPriceError={minPriceResult.error}
        maxPriceError={maxPriceResult.error}
        sort={sort}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onMinPriceChange={setMinPriceInput}
        onMaxPriceChange={setMaxPriceInput}
        onSortChange={setSort}
        onClear={clearFilters}
      />

      <section id="products" className="mt-9 scroll-mt-6">
        <div className="mb-5 flex min-h-8 items-center justify-between gap-4">
          <h2 className="text-sm font-medium text-[#686b64]" aria-live="polite">
            {productsQuery.data
              ? `${productsQuery.data.total} ${
                  productsQuery.data.total === 1 ? "product" : "products"
                }`
              : "Our products"}
          </h2>
          <span className="hidden text-xs text-[#8a8c85] sm:inline">
            Designed for everyday living
          </span>
        </div>

        {invalidPriceRange ? (
          <div
            role="alert"
            className="rounded-2xl border border-[#e9d8c9] bg-[#fffaf4] px-6 py-10 text-center"
          >
            <h3 className="text-lg font-medium text-[#343630]">
              Check your price range
            </h3>
            <p className="mt-2 text-sm text-[#777a72]">
              The minimum price must be less than or equal to the maximum
              price.
            </p>
          </div>
        ) : productsQuery.isPending ? (
          <ProductGridSkeleton />
        ) : productsQuery.isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-[#eadbd5] bg-[#fffaf8] px-6 py-12 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b6254]">
              Something went wrong
            </p>
            <h3 className="mt-3 text-xl font-medium text-[#343630]">
              We couldn&apos;t load the collection.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#777a72]">
              Check your connection and try again. Your filters will stay in
              place.
            </p>
            <button
              type="button"
              onClick={() => void productsQuery.refetch()}
              className="mt-5 rounded-full bg-[#3d5947] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#304838] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d5947]"
            >
              Try again
            </button>
          </div>
        ) : productsQuery.data?.products.length ? (
          <ProductGrid products={productsQuery.data.products} />
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d9d7d0] bg-[#fbfaf7] px-6 py-14 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#ecefe8] text-xl text-[#536f5b]">
              ✳
            </span>
            <h3 className="mt-4 text-xl font-medium tracking-tight text-[#343630]">
              No products found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#777a72]">
              Try a different search or loosen your filters to see more of the
              collection.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full border border-[#d7d9d2] px-5 py-2.5 text-sm font-medium text-[#445347] transition hover:bg-[#eff1ec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d5947]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
