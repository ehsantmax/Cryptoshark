import Link from "next/link";
import { normalizeArticle, formatDate } from "@/utils/newsUtils";

export default function NewsCard({ newsItem }) {
  const article = normalizeArticle(newsItem);
  const publishedDate = formatDate(article.publishedAt);
  console.log(article.id);

  return (
    <Link
      href={`/news/[newsId]`}
      as={`/news/${encodeURIComponent(article.id)}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-(--card-border) bg-(--card-bg) transition-colors hover:border-(--card-bg-hover) focus-visible:outline focus-visible:outline-2 focus-visible:outline-(--border-focus)"
    >
      {article.imageUrl && (
        <img
          src={article.imageUrl}
          alt={article.title}
          loading="lazy"
          className="aspect-video w-full object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-5">
        {/* Category & Sentiment */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-sm capitalize text-(--primary-600)">
            {article.category}
          </span>

          {article.sentiment && (
            <span className="rounded-full bg-(--tooltip-bg) px-3 py-1 text-xs capitalize text-(--tooltip-text)">
              {article.sentiment}
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="line-clamp-2 text-lg font-bold leading-snug text-(--text-primary) transition-colors group-hover:text-(--primary-300)">
          {article.title}
        </h2>

        {/* Summary */}
        {article.summary && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-(--text-secondary)">
            {article.summary}
          </p>
        )}

        {/* Tickers */}
        {article.tickers.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tickers.slice(0, 4).map((ticker) => (
              <span
                key={ticker.public_id}
                className="rounded-md border border-(--border-default) bg-(--button-primary-bg) px-2 py-1 text-xs font-medium text-white"
              >
                ${ticker.symbol}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
          <span className="text-xs text-(--text-tertiary)">
            {article.authorName}
          </span>

          {publishedDate && (
            <time className="text-xs text-(--text-tertiary)">
              {publishedDate}
            </time>
          )}
        </div>
      </div>
    </Link>
  );
}
