import { Suspense } from "react";
import ProductDetails from "@/components/products/ProductDetails";

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <main
          aria-label="Loading product"
          aria-busy="true"
          className="mx-auto min-h-[70vh] max-w-6xl px-4 py-10"
        >
          <div className="aspect-square max-w-xl animate-pulse rounded-3xl bg-[#e9e7e1]" />
        </main>
      }
    >
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}

async function ProductDetailsContent({ params }: ProductDetailsPageProps) {
  const { id } = await params;
  return <ProductDetails id={id} />;
}
