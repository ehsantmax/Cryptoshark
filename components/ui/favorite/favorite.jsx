"use client";

import { useMemo, useState } from "react";
import FavoriteCoinRow from "@/components/ui/favorite/FavoriteCoinRow";
import FavoritesEmptyState from "@/components/ui/favorite/FavoritesEmptyState";
import FavoritesToolbar from "@/components/ui/favorite/FavoritesToolbar";
import TopMoverHighlight from "@/components/ui/favorite/TopMoverHighlight";
import { favoriteCoinsMockData } from "@/data/favoriteCoinsMockData";
import { deleteCoin } from "@/app/actions/deleteCoinId";

const sortFunctionsByOption = {
  marketCapitalization: (firstCoin, secondCoin) =>
    secondCoin.marketCapitalization - firstCoin.marketCapitalization,
  priceChange: (firstCoin, secondCoin) =>
    secondCoin.priceChangePercentage24Hours -
    firstCoin.priceChangePercentage24Hours,
  name: (firstCoin, secondCoin) =>
    firstCoin.name.localeCompare(secondCoin.name),
};

export default function Favorite({
  initialFavoriteCoins = favoriteCoinsMockData,
  onBrowseMarket = () => {},
}) {
  const [favoriteCoins, setFavoriteCoins] = useState(initialFavoriteCoins);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSortOption, setSelectedSortOption] = useState(
    "marketCapitalization",
  );

  const visibleCoins = useMemo(() => {
    const normalizedSearchQuery = searchQuery.trim().toLowerCase();

    return favoriteCoins
      .filter(
        (coin) =>
          coin.name.toLowerCase().includes(normalizedSearchQuery) ||
          coin.symbol.toLowerCase().includes(normalizedSearchQuery),
      )
      .sort(sortFunctionsByOption[selectedSortOption]);
  }, [favoriteCoins, searchQuery, selectedSortOption]);

  const biggestMoverCoin = useMemo(() => {
    if (favoriteCoins.length === 0) return null;

    return favoriteCoins.reduce((currentBiggestMover, coin) =>
      Math.abs(coin.priceChangePercentage24Hours) >
      Math.abs(currentBiggestMover.priceChangePercentage24Hours)
        ? coin
        : currentBiggestMover,
    );
  }, [favoriteCoins]);

  async function handleRemoveFavorite(coinIdentifier) {
    setFavoriteCoins((previousCoins) =>
      previousCoins.filter((coin) => coin.coinId !== coinIdentifier),
    );

    const res = await deleteCoin(coinIdentifier);

    if (res.error) {
      throw new Error("Item didnt delete");
    }
  }

  const hasNoFavorites = favoriteCoins.length === 0;

  console.log(visibleCoins, biggestMoverCoin);

  return (
    <div className="min-h-screen px-4 py-10 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight">Favorites</h1>
          <p className="mt-1 text-[#8A94A8]">
            {hasNoFavorites
              ? "Coins you star will show up here."
              : `${favoriteCoins.length} coins you're keeping an eye on`}
          </p>
        </header>

        {biggestMoverCoin && <TopMoverHighlight coin={biggestMoverCoin} />}

        {!hasNoFavorites && (
          <FavoritesToolbar
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            selectedSortOption={selectedSortOption}
            onSortOptionChange={setSelectedSortOption}
          />
        )}

        <section
          aria-label="Favorite coins"
          className="overflow-hidden rounded-3xl border border-(--card-border) bg-(--card-bg)"
        >
          {visibleCoins.length > 0 ? (
            <>
              <div className="hidden grid-cols-[minmax(0,1.6fr)_1fr_auto_150px_1fr_auto] gap-x-4 border-b border-(--card-border) px-6 py-3 text-sm text-(--text-primary) md:grid">
                <span>Coin</span>
                <span className="text-right">Price</span>
                <span className="text-center">24h</span>
                <span>Last 24 hours</span>
                <span className="hidden text-right lg:block">Market cap</span>
                <span className="w-9" />
              </div>
              <ul className="divide-y divide-(--bg-active)">
                {visibleCoins.map((coin) => (
                  <FavoriteCoinRow
                    key={coin.identifier}
                    coin={coin}
                    onRemoveFavorite={handleRemoveFavorite}
                  />
                ))}
              </ul>
            </>
          ) : (
            <FavoritesEmptyState
              hasSearchQuery={searchQuery.trim().length > 0 && !hasNoFavorites}
              onBrowseMarket={onBrowseMarket}
            />
          )}
        </section>
      </div>
    </div>
  );
}
