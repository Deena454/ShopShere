import { NextResponse } from "next/server";
import { findProductById } from "@/server/product-catalog";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const product = findProductById(id);

  if (!product) {
    return NextResponse.json(
      { error: "Product not found." },
      { status: 404 },
    );
  }

  return NextResponse.json(product, {
    headers: { "Cache-Control": "no-store" },
  });
}
