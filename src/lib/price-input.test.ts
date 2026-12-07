import { describe, expect, it } from "vitest";
import { parsePriceInput } from "@/lib/price-input";

describe("parsePriceInput", () => {
  it("accepts empty input and non-negative decimal prices", () => {
    expect(parsePriceInput("", "Minimum price")).toEqual({});
    expect(parsePriceInput("  ", "Maximum price")).toEqual({});
    expect(parsePriceInput("0", "Minimum price")).toEqual({ value: 0 });
    expect(parsePriceInput(".50", "Maximum price")).toEqual({ value: 0.5 });
  });

  it.each(["-1", "abc", "1e3", "0x10", "Infinity"])(
    "rejects invalid price input %s",
    (value) => {
      expect(parsePriceInput(value, "Minimum price").error).toBeDefined();
    },
  );
});
