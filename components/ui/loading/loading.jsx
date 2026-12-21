export default function ReviewSkeleton({ detailRowCount = 6 }) {
  const detailRowPlaceholders = Array.from({ length: detailRowCount });

  return (
    <div
      className="flex flex-col gap-3.5 md:grid md:grid-cols-[1fr_2fr] p-3 m-8 border border-(--card-border) rounded-md bg-(--card-bg) animate-pulse"
      aria-busy="true"
      aria-label="Loading crypto details"
    >
      {/* left column */}
      <div className="flex flex-col gap-3.5 p-2">
        {/* label field */}
        <div className="flex justify-start items-center gap-2.5">
          {/* logo */}
          <div className="size-[50px] rounded-full bg-(--bg-surface-3)" />
          {/* name */}
          <div className="h-7 w-32 rounded-md bg-(--bg-surface-3)" />
          {/* symbol */}
          <div className="h-5 w-10 rounded-md bg-(--bg-surface-3)" />
          {/* rank badge */}
          <div className="size-5 rounded-md bg-(--bg-surface-3) border border-(--bg-surface-4)" />
        </div>

        {/* price field */}
        <div className="flex items-end gap-3">
          {/* price */}
          <div className="h-12 w-48 rounded-md bg-(--bg-surface-3)" />
          {/* 24h change */}
          <div className="h-6 w-16 rounded-md bg-(--bg-surface-3)" />
        </div>

        {/* detail field */}
        <div className="flex flex-col gap-3 mt-3">
          {detailRowPlaceholders.map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="flex justify-between items-center p-2 bg-(--bg-surface-3) border border-(--bg-surface-4) rounded-sm"
            >
              <div className="h-5 w-24 rounded-md bg-(--bg-surface-4)" />
              <div className="h-5 w-20 rounded-md bg-(--bg-surface-4)" />
            </div>
          ))}
        </div>
      </div>

      {/* right column */}
      <div className="flex flex-col gap-3 p-2 border-l border-(--border-default)">
        {/* options (tabs) */}
        <div className="flex justify-start items-center gap-3 border-b border-(--border-default) p-3">
          <div className="h-9 w-28 rounded-md bg-(--bg-surface-3)" />
          <div className="h-9 w-20 rounded-md bg-(--bg-surface-3)" />
        </div>

        {/* content area */}
        <div className="flex flex-col gap-3">
          <div className="h-64 w-full rounded-md bg-(--bg-surface-3)" />
          <div className="h-5 w-3/4 rounded-md bg-(--bg-surface-3)" />
          <div className="h-5 w-1/2 rounded-md bg-(--bg-surface-3)" />
        </div>
      </div>
    </div>
  );
}
