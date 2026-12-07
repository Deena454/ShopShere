"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { getProductAvailability } from "@/lib/product-availability";
import { getProduct } from "@/lib/product-service";

type ProductDetailsProps = {
  id: string;
};

export default function ProductDetails({ id }: ProductDetailsProps) {
  const productQuery = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });

  if (productQuery.isPending) {
    return (
      <main className="mx-auto grid min-h-[70vh] w-full max-w-6xl content-center gap-8 px-4 py-10 md:grid-cols-2 md:px-8">
        <div
          aria-label="Loading product"
          aria-busy="true"
          className="aspect-square animate-pulse rounded-3xl bg-[#e9e7e1]"
        />
        <div className="flex flex-col justify-center">
          <div className="h-4 w-24 animate-pulse rounded bg-[#e9e7e1]" />
          <div className="mt-5 h-10 w-3/4 animate-pulse rounded bg-[#e9e7e1]" />
          <div className="mt-5 h-5 w-28 animate-pulse rounded bg-[#e9e7e1]" />
        </div>
      </main>
    );
  }

  if (productQuery.isError || !productQuery.data) {
    const isNotFound =
      axios.isAxiosError(productQuery.error) &&
      productQuery.error.response?.status === 404;

    return (
      <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b6254]">
          {isNotFound ? "Product unavailable" : "Something went wrong"}
        </p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight text-[#252823]">
          {isNotFound
            ? "We couldn't find that product."
            : "We couldn't load this product."}
        </h1>
        <p className="mt-3 text-sm text-[#777a72]">
          {isNotFound
            ? "It may have moved or is no longer part of the collection."
            : "Check your connection and try again."}
        </p>
        {!isNotFound && (
          <button
            type="button"
            onClick={() => void productQuery.refetch()}
            className="mt-6 rounded-full bg-[#3d5947] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#304838]"
          >
            Try again
          </button>
        )}
        <Link
          href="/"
          className="mt-6 rounded-full border border-[#d7d9d2] px-5 py-2.5 text-sm font-medium text-[#445347] hover:bg-[#eff1ec]"
        >
          Back to the collection
        </Link>
      </main>
    );
  }

  const product = productQuery.data;
  const availability = getProductAvailability(product.stockQuantity);

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-7 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#536f5b] hover:text-[#304838]"
      >
        <span aria-hidden="true">←</span> Back to the collection
      </Link>
      <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#eeece6]">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="object-cover"
          />
        </div>
        <section className="flex flex-col justify-center py-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#536f5b]">
            {product.category}
          </p>
          <h1 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.05em] text-[#252823] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-[#252823]">
            ${product.price.toFixed(2)}
          </p>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#70736b]">
            {product.description}
          </p>
          <div className="mt-7 border-y border-[#e7e5df] py-4">
            <p
              className={`text-sm font-medium ${
                availability.status === "in-stock"
                  ? "text-[#3d5947]"
                  : availability.status === "out-of-stock"
                    ? "text-[#9b6254]"
                    : "text-[#7b6742]"
              }`}
            >
              {availability.status === "in-stock"
                ? `In stock · ${availability.label}`
                : availability.label}
            </p>
          </div>
          <p className="mt-5 text-xs leading-5 text-[#898b84]">
            Thoughtfully selected for quality, usefulness, and everyday
            enjoyment.
          </p>
        </section>
      </div>
    </main>
  );
}
