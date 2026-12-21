import {
  ArticleSentiment,
  ArticleBodyBlock,
  ArticlePageProps,
} from "@/types/article/articleTypes";
import {
  formatPublishedDate,
  getDomainFromUrl,
  estimateReadingTimeInMinutes,
  parseArticleBody,
  SENTIMENT_STYLES,
} from "@/utils/newsUtils";

export default function ArticlePage({ article }: ArticlePageProps) {
  const sentimentStyle =
    SENTIMENT_STYLES[article.sentiment] ?? SENTIMENT_STYLES.neutral;
  const sentimentPercentage = Math.round(article.sentiment_value * 100);
  const bodyBlocks = parseArticleBody(article.long_context);
  const readingTimeInMinutes = estimateReadingTimeInMinutes(
    article.long_context,
  );
  const publishedTimestamp = article.source_published_at ?? article.timestamp;
  const sourceUrls =
    article.sources?.length > 0 ? article.sources : [article.source_url];

  return (
    <main className="min-h-screen bg-(--bg-surface-2) text-(--text-primary)">
      <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        {/* Header */}
        <header>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${sentimentStyle.badgeClassName}`}
            >
              {sentimentStyle.label}
            </span>

            {article.feed_categories?.map((category) => (
              <span
                key={category}
                className="rounded-full bg-zinc-800/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-400"
              >
                {category}
              </span>
            ))}
          </div>

          <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-(--text-primary) sm:text-4xl">
            {article.headline}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-(--text-tertiary)">
            <span className="font-medium text-(--text-secondary)">{article.author}</span>
            <span aria-hidden="true">·</span>
            <time
              dateTime={new Date(publishedTimestamp * 1000).toISOString()}
              suppressHydrationWarning
            >
              {formatPublishedDate(publishedTimestamp)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{readingTimeInMinutes} min read</span>
          </div>
        </header>

        {/* Summary + sentiment */}
        <section className="mt-10 rounded-2xl border border-(--card-border) bg-(--card-bg) p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-(--text-muted)">
            Summary
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-(--text-primary)">
            {article.short_context}
          </p>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-(--text-tertiary)">
              <span>Sentiment strength</span>
              <span className="font-medium text-(--text-secondary)">
                {sentimentPercentage}%
              </span>
            </div>
            <div
              className="mt-2 h-2 w-full overflow-hidden rounded-full bg-(--bg-surface-4)"
              role="progressbar"
              aria-valuenow={sentimentPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Sentiment strength"
            >
              <div
                className={`h-full rounded-full ${sentimentStyle.barClassName}`}
                style={{ width: `${sentimentPercentage}%` }}
              />
            </div>
          </div>
        </section>

        {/* Mentioned assets */}
        {article.tickers?.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-(--text-muted)">
              Mentioned assets
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {article.tickers.map((ticker) => (
                <li
                  key={ticker.public_id}
                  className="flex items-center gap-2 rounded-lg border border-(--border-default) bg-(--tooltip-bg) px-3 py-2 text-sm"
                >
                  <span className="font-semibold text-white">
                    {ticker.symbol}
                  </span>
                  <span className="text-zinc-400">{ticker.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Article body */}
        <div className="mt-12 space-y-6">
          {bodyBlocks.map((block, blockIndex) =>
            block.kind === "heading" ? (
              <h2
                key={blockIndex}
                className="pt-4 text-xl font-semibold text-(--text-primary) sm:text-2xl"
              >
                {block.text}
              </h2>
            ) : (
              <p
                key={blockIndex}
                className="text-base leading-8 text-(--text-secondary) sm:text-lg"
              >
                {block.text}
              </p>
            ),
          )}
        </div>

        {/* Sources */}
        <footer className="mt-14 border-t border-(--border-default) pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-(--text-tertiary)">
            Sources
          </h2>
          <ul className="mt-4 space-y-2">
            {sourceUrls.map((sourceUrl) => (
              <li key={sourceUrl}>
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-(--primary-400) hover:text-(--primary-300)"
                >
                  <span className="underline-offset-4 group-hover:underline">
                    {getDomainFromUrl(sourceUrl)}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </article>
    </main>
  );
}
