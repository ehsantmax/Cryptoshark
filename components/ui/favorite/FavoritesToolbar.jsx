const SORT_OPTIONS = [
  { value: "marketCapitalization", label: "Market cap" },
  { value: "priceChange", label: "24h change" },
  { value: "name", label: "Name" },
];

export default function FavoritesToolbar({
  searchQuery,
  onSearchQueryChange,
  selectedSortOption,
  onSortOptionChange,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <label className="relative block sm:w-72">
        <span className="sr-only">Search favorites</span>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-(--text-tertiary)"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder="Search by name or symbol"
          className="w-full rounded-full border border-(--input-border) bg-(--input-bg) py-2.5 pl-10 pr-4 text-sm text-(--input-text) placeholder:text-(--input-placeholder) focus:border-(--input-bg-focus) focus:outline-none focus:ring-2 focus:ring-(--input-focus-ring)"
        />
      </label>

      <div
        role="radiogroup"
        aria-label="Sort favorites by"
        className="inline-flex rounded-full border border-(--border-default) bg-(--input-bg) p-1"
      >
        {SORT_OPTIONS.map((sortOption) => {
          const isSelected = sortOption.value === selectedSortOption;
          return (
            <button
              key={sortOption.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSortOptionChange(sortOption.value)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--input-focus-ring) ${
                isSelected
                  ? "bg-(--bg-active) text-(--text-primary)"
                  : "text-(--text-tertiary) hover:text-(--text-primary)"
              }`}
            >
              {sortOption.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
