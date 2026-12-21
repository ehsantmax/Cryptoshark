import { mapCoinGeckoMarketsToFavoriteCoins } from "@/utils/mapCoinGeckoMarketsToFavoriteCoins";

const COINGECKO_MARKETS_URL = "https://api.coingecko.com/api/v3/coins/markets";
const COINGECKO_DEMO_API_KEY_HEADER = "x-cg-demo-api-key";

export async function fetchFavoriteCoins(coinIdentifiers: string[], coinLabel) {
  // Without `ids`, CoinGecko returns the top coins of the whole market.
  if (coinIdentifiers.length === 0) return [];

  const requestParameters = new URLSearchParams({
    vs_currency: "usd",
    ids: coinIdentifiers.join(","),
    sparkline: "true",
    price_change_percentage: "24h",
  });

  const response = await fetch(
    `${COINGECKO_MARKETS_URL}?${requestParameters}`,
    {
      headers: {
        [COINGECKO_DEMO_API_KEY_HEADER]:
          process.env.NEXT_PUBLIC_COINGECKO_API_KEY,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`CoinGecko request failed with status ${response.status}`);
  }

  const marketCoins = await response.json();

  return mapCoinGeckoMarketsToFavoriteCoins(marketCoins, coinLabel);
}
