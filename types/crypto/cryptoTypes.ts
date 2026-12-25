import { CATEGORIES, SORTS } from "@/utils/filter";

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number | null;
  market_cap: number | null;
  market_cap_rank: number | null;
  total_volume: number | null;
  price_change_percentage_24h: number | null;
  ath_change_percentage: number | null;
}

export interface Filters {
  query: string;
  category: (typeof CATEGORIES)[number]["id"];
  sortBy: (typeof SORTS)[number]["id"];
  direction: "asc" | "desc";
}

export interface CryptoFilterProps {
  coins: Coin[];
  value: Filters;
  onChange: (filters: Filters) => void;
}
