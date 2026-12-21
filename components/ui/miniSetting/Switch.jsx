export default function Switch({ checked, onCheckedChange, id, label }) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange(!checked)}
      className={`
        peer relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full
        border-2 border-transparent shadow-sm transition-colors
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--input-border-focus)
        focus-visible:ring-offset-2 focus-visible:ring-offset-white
        ${checked ? "bg-(--input-border-focus)" : "bg-(--bg-surface-4)"}
      `}
    >
      <span
        className={`
          pointer-events-none block h-4 w-4 rounded-full shadow-lg ring-0 transition-transform
          bg-(--input-text)
          ${checked ? "translate-x-4" : "translate-x-0"}
        `}
      />
    </button>
  );
}
