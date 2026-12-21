import PriceChangeBadge from "./PriceChangeBadge";
import SparklineChart from "./SparklineChart";
import { formatCurrency } from "@/utils/formatters";

export default function TopMoverHighlight({ coin }) {
  const isPositive = coin.priceChangePercentage24Hours >= 0;

  return (
    <section
      aria-label="Biggest mover today"
      className="relative overflow-hidden rounded-3xl border border-(--card-border) bg-(--card-bg) p-6 md:p-8"
    >
      <SparklineChart
        dataPoints={coin.priceHistory}
        isPositive={isPositive}
        width={400}
        height={160}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 w-full opacity-90"
      />

      <div className="relative flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-sm text-( --text-primary)">
            Biggest mover in your favorites
          </p>
          <h2 className="mt-1 text-xl font-semibold text-(--text-primary)">
            {coin.name}
            <span className="ml-2 text-base font-normal text-(--text-tertiary)">
              {coin.symbol}
            </span>
          </h2>
        </div>
        <PriceChangeBadge percentageValue={coin.priceChangePercentage24Hours} />
      </div>

      <p className="relative mt-16 text-4xl font-semibold tracking-tight tabular-nums text-(--text-primary) md:mt-20 md:text-5xl">
        {formatCurrency(coin.currentPrice)}
      </p>
    </section>
  );
}
