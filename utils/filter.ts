import { Coin, Filters } from "@/types/crypto/cryptoTypes";

const change = (coin: Coin) => coin.price_change_percentage_24h ?? 0;

export const CATEGORIES = [
  { id: "all", label: "All", match: () => true },
  { id: "gainers", label: "Gainers", match: (c: Coin) => change(c) > 0 },
  { id: "losers", label: "Losers", match: (c: Coin) => change(c) < 0 },
  {
    id: "top10",
    label: " Top 10",
    match: (c: Coin) => (c.market_cap_rank ?? Infinity) <= 10,
  },
  {
    id: "volatile",
    label: "Volatile",
    match: (c: Coin) => Math.abs(change(c)) >= 5,
  },
  {
    id: "nearAth",
    label: "NearAth",
    match: (c: Coin) => (c.ath_change_percentage ?? -100) >= -10,
  },
] as const;

export const SORTS = [
  { id: "market_cap", label: "Market cap" },
  { id: "current_price", label: "Current price" },
  { id: "price_change_percentage_24h", label: "Price change percentage 24h" },
  { id: "total_volume", label: "Total volume" },
] as const;

export const DEFAULT_FILTERS: Filters = {
  query: "",
  category: "all",
  sortBy: "market_cap",
  direction: "desc",
};

export function filterCoins(
  coins: Coin[],
  { query, category, sortBy, direction }: Filters,
) {
  const q = query.trim().toLowerCase();
  const { match } = CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0];
  const sign = direction === "asc" ? 1 : -1;

  return coins
    .filter(
      (c) => match(c) && `${c.name} ${c.symbol}`.toLowerCase().includes(q),
    )
    .sort((a, b) => {
      const x = a[sortBy];
      const y = b[sortBy];
      // Missing values always go last
      if (x === null || y === null)
        return Number(x === null) - Number(y === null);
      return (x - y) * sign;
    });
}
