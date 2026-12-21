import PriceChangeBadge from "./PriceChangeBadge";
import SparklineChart from "./SparklineChart";
import StarToggleButton from "./StarToggleButton";
import { formatCompactCurrency, formatCurrency } from "@/utils/formatters";

export default function FavoriteCoinRow({ coin, onRemoveFavorite }) {
  const isPositive = coin.priceChangePercentage24Hours >= 0;

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-4 px-4 py-3.5 transition-colors hover:bg-(--card-bg-hover) md:grid-cols-[minmax(0,1.6fr)_1fr_auto_150px_1fr_auto] md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
          style={{
            backgroundColor: `${coin.accentColor}26`,
            color: coin.accentColor,
          }}
          aria-hidden="true"
        >
          {coin.symbol.slice(0, 2)}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium text-(--text-primary)">
            {coin.name}
          </p>
          <p className="text-sm text-(--text-tertiary)">{coin.symbol}</p>
        </div>
      </div>

      <p className="hidden text-right font-medium tabular-nums text-(--text-primary) md:block">
        {formatCurrency(coin.currentPrice)}
      </p>

      <div className="hidden justify-self-center md:block">
        <PriceChangeBadge percentageValue={coin.priceChangePercentage24Hours} />
      </div>

      <SparklineChart
        dataPoints={coin.priceHistory}
        isPositive={isPositive}
        className="hidden h-10 w-full md:block"
      />

      <p className="hidden text-right tabular-nums text-(--text-tertiary) lg:block">
        {formatCompactCurrency(coin.marketCapitalization)}
      </p>

      {/* Mobile: price and change stacked */}
      <div className="flex flex-col items-end gap-1 md:hidden">
        <p className="font-medium tabular-nums text-(--text-primary)">
          {formatCurrency(coin.currentPrice)}
        </p>
        <PriceChangeBadge percentageValue={coin.priceChangePercentage24Hours} />
      </div>

      <StarToggleButton
        isFavorite
        coinName={coin.name}
        onToggle={() => onRemoveFavorite(coin.coinId)}
      />
    </li>
  );
}
