const priceFormatter = new Intl.NumberFormat("pt-MZ", {
  maximumFractionDigits: 0,
});

/** 5000 → "5 000 MZN" */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} MZN`;
}
