import { formatPercentage } from "@/utils/formatters";

export default function PriceChangeBadge({ percentageValue }) {
  const isPositive = percentageValue >= 0;

  const colorClasses = isPositive
    ? "bg-[#34D3A0]/10 text-[#34D3A0]"
    : "bg-[#FF6B6B]/10 text-[#FF6B6B]";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-medium tabular-nums ${colorClasses}`}
    >
      <svg
        viewBox="0 0 12 12"
        className={`h-3 w-3 ${isPositive ? "" : "rotate-180"}`}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M6 2 11 9H1z" />
      </svg>
      {formatPercentage(percentageValue)}
    </span>
  );
}
