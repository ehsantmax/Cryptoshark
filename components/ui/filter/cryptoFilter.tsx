"use client";
import { Input } from "@/components/ui/input";
import { Filters, CryptoFilterProps } from "@/types/crypto/cryptoTypes";
import { SORTS, CATEGORIES } from "@/utils/filter";

interface SelectOption {
  select: string;
  option: string;
}

const field: string =
  "h-9 rounded-md border border-(--input-border) bg-(--input-bg) px-3 text-sm text-(--input-text) outline-none transition focus:border-(--input-border-focus) hover:border-(--input-border-hover) disabled:cursor-not-allowed disabled:opacity-50";

const selectOption: SelectOption = {
  select: `flex cursor-pointer items-center gap-2
    [appearance:base-select]
    [&::picker(select)]:[appearance:base-select]
    [&::picker(select)]:mt-1.5
    [&::picker(select)]:rounded-xl
    [&::picker(select)]:border
    [&::picker(select)]:border-(--card-border)
    [&::picker(select)]:bg-(--card-bg)
    [&::picker(select)]:p-1
    [&::picker(select)]:shadow-lg
    [&::picker(select)]:opacity-0
    [&::picker(select)]:transition-[opacity,display,overlay]
    [&::picker(select)]:transition-discrete
    [&:open::picker(select)]:opacity-100
    starting:[&:open::picker(select)]:opacity-0
    [&::picker-icon]:text-[10px]
    [&::picker-icon]:text-(--text-disabled)
    [&::picker-icon]:transition-transform
    [&:open::picker-icon]:rotate-180`,
  option: `flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-(--text-primary) outline-none checked:bg-(--bg-surface-4) checked:text-(--primary-400) hover:bg-(--bg-surface-3) focus-visible:bg-(--bg-surface-3) [&::checkmark]:order-1 [&::checkmark]:ms-auto`,
};

export default function CryptoFilter({
  coins,
  value,
  onChange,
}: CryptoFilterProps) {
  const update = (patch: Partial<Filters>) => onChange({ ...value, ...patch });

  return (
    <div className="space-y-3 rounded-xl border border-(--card-border) bg-(--card-bg) p-3">
      <div className="flex flex-wrap gap-2">
        <Input
          type="search"
          aria-label="Search"
          placeholder="Search by name or symbol..."
          value={value.query}
          onChange={(e) => update({ query: e.target.value })}
          className={`${field} min-w-40 flex-1`}
        />

        <select
          aria-label="Sort By"
          value={value.sortBy}
          onChange={(e) =>
            update({ sortBy: e.target.value as Filters["sortBy"] })
          }
          className={`${field} ${selectOption.select}`}
        >
          {SORTS.map((sort) => (
            <option
              key={sort.id}
              value={sort.id}
              className={selectOption.option}
            >
              {sort.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() =>
            update({ direction: value.direction === "asc" ? "desc" : "asc" })
          }
          className={`${field} hover:border-(--primary-500)`}
        >
          {value.direction === "asc" ? "↑ Ascending" : "↓ Descending"}
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto">
        {CATEGORIES.map(({ id, label, match }) => {
          const active = value.category === id;

          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => update({ category: id })}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? "bg-(--button-primary-bg) text-(--button-primary-text)"
                  : "bg-(--button-secondary-bg) text-(--button-secondary-text) hover:bg-(--text-disabled)"
              }`}
            >
              {label}
              <span className="tabular-nums opacity-60">
                {coins.filter(match).length}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
