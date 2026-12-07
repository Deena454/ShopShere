import { describe, expect, it } from "vitest";
import { getProductAvailability } from "@/lib/product-availability";

describe("getProductAvailability", () => {
  it("marks positive quantities as in stock and zero as unavailable", () => {
    expect(getProductAvailability(4)).toEqual({
      status: "in-stock",
      label: "4 available",
    });
    expect(getProductAvailability(0)).toEqual({
      status: "out-of-stock",
      label: "Currently unavailable",
    });
  });

  it.each([undefined, null, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, "4"])(
    "does not report invalid stock %s as available",
    (stockQuantity) => {
      expect(getProductAvailability(stockQuantity)).toEqual({
        status: "unknown",
        label: "Availability unknown",
      });
    },
  );
});
