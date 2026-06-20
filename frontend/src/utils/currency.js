const etbFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const toAmount = (value) => Number(value || 0);

export const formatPrice = (value) =>
  `ETB ${etbFormatter.format(toAmount(value))}`;

// Keep backward-compatible aliases so existing imports don't break
export const formatUsdAndEtb = formatPrice;
export const formatEtbFromUsd = formatPrice;
export const formatUsd = formatPrice;
