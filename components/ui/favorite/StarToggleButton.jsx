export default function StarToggleButton({ isFavorite, onToggle, coinName }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `Remove ${coinName} from favorites`
          : `Add ${coinName} to favorites`
      }
      className="group/star rounded-full p-2 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]/60"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 transition-transform duration-200 group-active/star:scale-75 ${
          isFavorite
            ? "fill-[#F5B942] stroke-[#F5B942]"
            : "fill-transparent stroke-[#8A94A8]"
        }`}
        strokeWidth="1.8"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
      </svg>
    </button>
  );
}
