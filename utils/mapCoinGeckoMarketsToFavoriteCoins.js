// Convert data
export function mapCoinGeckoMarketCoinToFavoriteCoin(marketCoin) {
  const currentPrice = marketCoin.current_price ?? 0;
  const sevenDayPriceHistory = marketCoin.sparkline_in_7d?.price ?? [];

  // The chart needs at least two points to draw a line.
  const priceHistory =
    sevenDayPriceHistory.length >= 2
      ? sevenDayPriceHistory
      : [currentPrice, currentPrice];

  return {
    coinId: marketCoin.coinId.id,
    identifier: marketCoin.id,
    name: marketCoin.name,
    symbol: marketCoin.symbol.toUpperCase(),
    imageUrl: marketCoin.image ?? null,
    currentPrice,
    priceChangePercentage24Hours: marketCoin.price_change_percentage_24h ?? 0,
    marketCapitalization: marketCoin.market_cap ?? 0,
    priceHistory,
  };
}

/**
 * Converts the whole `/coins/markets` response (an array) into
 * the array that FavoritesSection expects.
 */
export function mapCoinGeckoMarketsToFavoriteCoins(marketCoins, coinLabel) {
  const coins = marketCoins.map(coinWrapper => ({ ...coinWrapper, coinId: coinLabel.find(coin => coin.crypto_id === coinWrapper.id) }));
  console.log(coins)
  return coins.map(mapCoinGeckoMarketCoinToFavoriteCoin);
}
