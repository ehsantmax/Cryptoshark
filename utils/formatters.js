export function formatCurrency(amount) {
  const hasSmallValue = amount < 1;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasSmallValue ? 4 : 2,
    maximumFractionDigits: hasSmallValue ? 4 : 2,
  }).format(amount);
}

export function formatCompactCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercentage(percentageValue) {
  const sign = percentageValue > 0 ? "+" : "";
  return `${sign}${percentageValue.toFixed(2)}%`;
}
