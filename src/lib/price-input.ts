export type PriceInputResult = {
  value?: number;
  error?: string;
};

export function parsePriceInput(value: string, label: string): PriceInputResult {
  const normalized = value.trim();
  if (!normalized) {
    return {};
  }

  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) {
    return { error: `${label} must be a valid number greater than or equal to 0.` };
  }

  const price = Number(normalized);
  if (!Number.isFinite(price)) {
    return { error: `${label} must be a valid number greater than or equal to 0.` };
  }

  return { value: price };
}
