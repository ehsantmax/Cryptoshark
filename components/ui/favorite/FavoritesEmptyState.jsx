export default function FavoritesEmptyState({
  hasSearchQuery,
  onBrowseMarket,
}) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5B942]/10">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-transparent stroke-[#F5B942]"
          strokeWidth="1.8"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
        </svg>
      </div>

      <h3 className="mt-4 text-lg font-medium text-(--text-primary)">
        {hasSearchQuery ? "No coins match your search" : "No favorites yet"}
      </h3>
      <p className="mt-1 max-w-xs text-sm text-(--text-tertiary)">
        {hasSearchQuery
          ? "Try a different name or symbol."
          : "Tap the star on any coin to keep it here."}
      </p>

      {!hasSearchQuery && (
        <button
          type="button"
          onClick={onBrowseMarket}
          className="mt-6 rounded-full bg-(--button-secondary-bg) px-5 py-2.5 text-sm font-medium text-(--button-secondary-text) transition-colors hover:bg-(--button-secondary-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8DEF]/60"
        >
          Browse market
        </button>
      )}
    </div>
  );
}
