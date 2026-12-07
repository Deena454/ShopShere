export type ProductAvailability =
  | { status: "in-stock"; label: string }
  | { status: "out-of-stock"; label: string }
  | { status: "unknown"; label: string };

export function getProductAvailability(
  stockQuantity: unknown,
): ProductAvailability {
  if (
    typeof stockQuantity !== "number" ||
    !Number.isSafeInteger(stockQuantity) ||
    stockQuantity < 0
  ) {
    return { status: "unknown", label: "Availability unknown" };
  }

  if (stockQuantity === 0) {
    return { status: "out-of-stock", label: "Currently unavailable" };
  }

  return { status: "in-stock", label: `${stockQuantity} available` };
}
