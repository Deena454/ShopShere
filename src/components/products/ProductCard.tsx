import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  eager?: boolean;
};

export default function ProductCard({
  product,
  eager = false,
}: ProductCardProps) {
  const inStock = product.stockQuantity > 0;

  return (
    <article className="group min-w-0">
      <Link
        href={`/products/${product.id}`}
        className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d5947]"
        aria-label={`View ${product.name} details`}
      >
        <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-[#eeece6]">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
              inStock
                ? "bg-white/90 text-[#3d5947]"
                : "bg-[#292b28]/85 text-white"
            }`}
          >
            {inStock ? "IN STOCK" : "SOLD OUT"}
          </span>
        </div>
        <div className="flex items-start justify-between gap-3 pt-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#74766f]">
              {product.category}
            </p>
            <h2 className="mt-1 truncate text-[15px] font-medium text-[#252823] sm:text-base">
              {product.name}
            </h2>
            <p className="mt-1 text-xs text-[#777a72]">
              {inStock
                ? `${product.stockQuantity} available`
                : "Currently unavailable"}
            </p>
          </div>
          <span className="shrink-0 pt-4 text-sm font-semibold text-[#252823]">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </Link>
    </article>
  );
}
