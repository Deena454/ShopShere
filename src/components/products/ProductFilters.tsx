import type { ProductCategory } from "@/types/product";

type ProductFiltersProps = {
  search: string;
  categories: ProductCategory[];
  category: ProductCategory | "";
  minPrice: string;
  maxPrice: string;
  minPriceError?: string;
  maxPriceError?: string;
  sort: "featured" | "price-asc" | "price-desc";
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: ProductCategory | "") => void;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onSortChange: (value: "featured" | "price-asc" | "price-desc") => void;
  onClear: () => void;
};

const controlClass =
  "mt-2 h-11 w-full rounded-xl border border-[#e4e2db] bg-white px-3 text-sm text-[#292c27] outline-none transition placeholder:text-[#9b9d96] focus:border-[#536f5b] focus:ring-2 focus:ring-[#536f5b]/10";

export default function ProductFilters({
  search,
  categories,
  category,
  minPrice,
  maxPrice,
  minPriceError,
  maxPriceError,
  sort,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onSortChange,
  onClear,
}: ProductFiltersProps) {
  return (
    <section
      aria-label="Product filters"
      className="rounded-2xl border border-[#e9e7e1] bg-[#fbfaf7] p-4 sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1.8fr)_minmax(150px,1fr)_minmax(120px,0.8fr)_minmax(120px,0.8fr)_minmax(170px,1fr)]">
        <label className="text-xs font-semibold tracking-wide text-[#555951]">
          Search products
          <input
            type="search"
            aria-label="Search products"
            placeholder="Try “headphones”"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className={controlClass}
          />
        </label>

        <label className="text-xs font-semibold tracking-wide text-[#555951]">
          Category
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) => {
              const value = event.currentTarget.value;
              onCategoryChange(
                categories.find((item) => item === value) ?? "",
              );
            }}
            className={controlClass}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold tracking-wide text-[#555951]">
          Min price
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-[21px] text-sm font-normal text-[#777a72]">
              $
            </span>
            <input
              type="text"
              aria-label="Minimum price"
              inputMode="decimal"
              aria-invalid={Boolean(minPriceError)}
              aria-describedby={minPriceError ? "minimum-price-error" : undefined}
              placeholder="Any"
              value={minPrice}
              onChange={(event) => onMinPriceChange(event.target.value)}
              className={`${controlClass} pl-7 ${minPriceError ? "border-[#b96b5d]" : ""}`}
            />
          </span>
          {minPriceError && (
            <span
              id="minimum-price-error"
              className="mt-1 block text-xs font-normal text-[#9b5147]"
            >
              {minPriceError}
            </span>
          )}
        </label>

        <label className="text-xs font-semibold tracking-wide text-[#555951]">
          Max price
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-[21px] text-sm font-normal text-[#777a72]">
              $
            </span>
            <input
              type="text"
              aria-label="Maximum price"
              inputMode="decimal"
              aria-invalid={Boolean(maxPriceError)}
              aria-describedby={maxPriceError ? "maximum-price-error" : undefined}
              placeholder="Any"
              value={maxPrice}
              onChange={(event) => onMaxPriceChange(event.target.value)}
              className={`${controlClass} pl-7 ${maxPriceError ? "border-[#b96b5d]" : ""}`}
            />
          </span>
          {maxPriceError && (
            <span
              id="maximum-price-error"
              className="mt-1 block text-xs font-normal text-[#9b5147]"
            >
              {maxPriceError}
            </span>
          )}
        </label>

        <label className="text-xs font-semibold tracking-wide text-[#555951]">
          Sort by
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (
                value === "featured" ||
                value === "price-asc" ||
                value === "price-desc"
              ) {
                onSortChange(value);
              }
            }}
            className={controlClass}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onClear}
          disabled={!hasActiveFilters}
          className="rounded-lg px-3 py-2 text-xs font-semibold text-[#536f5b] transition hover:bg-[#536f5b]/8 disabled:cursor-not-allowed disabled:text-[#a7aaa2]"
        >
          Clear all filters
        </button>
      </div>
    </section>
  );
}
