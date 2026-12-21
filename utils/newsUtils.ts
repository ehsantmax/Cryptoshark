import { ArticleBodyBlock, ArticleSentiment } from "@/types/article/articleTypes";

export function normalizeArticle(rawArticle) {
  return {
    id: String(rawArticle.id ?? ""),

    title: rawArticle.headline ?? "Untitled",

    summary: rawArticle.short_context ?? "",

    content: rawArticle.long_context ?? "",

    category: rawArticle.feed_categories?.[0] ?? "General",

    imageUrl: rawArticle.image_url ?? null,

    authorName: rawArticle.author ?? "Unknown",

    sourceUrl: rawArticle.source_url ?? null,

    publishedAt:
      rawArticle.source_published_at ??
      rawArticle.timestamp ??
      null,

    sentiment: rawArticle.sentiment ?? null,

    sentimentValue: rawArticle.sentiment_value ?? null,

    tickers: rawArticle.tickers ?? [],

    sourceType: rawArticle.source_type ?? null,

    itemType: rawArticle.item_type ?? null,
  };
}

export function formatDate(timestamp) {
  if (!timestamp) return null;

  const date = new Date(Number(timestamp) * 1000);

  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
}

export function formatPublishedDate(unixTimestampInSeconds: number): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(unixTimestampInSeconds * 1000));
}

export function getDomainFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function estimateReadingTimeInMinutes(text: string): number {
  const wordsPerMinute = 200;
  const wordCount = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

// long_context is plain text: blocks separated by blank lines.
// A short block without ending punctuation is treated as a section heading.
export function parseArticleBody(longContext: string): ArticleBodyBlock[] {
  const maxHeadingLength = 70;

  return longContext
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block): ArticleBodyBlock => {
      const looksLikeHeading =
        block.length <= maxHeadingLength &&
        !/[.!?:;,]$/.test(block) &&
        !block.includes("\n");

      return looksLikeHeading
        ? { kind: "heading", text: block }
        : { kind: "paragraph", text: block };
    });
}

export const SENTIMENT_STYLES: Record<
  ArticleSentiment,
  { label: string; badgeClassName: string; barClassName: string }
> = {
  bullish: {
    label: "Bullish",
    badgeClassName: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/30",
    barClassName: "bg-emerald-500",
  },
  bearish: {
    label: "Bearish",
    badgeClassName: "bg-rose-500/10 text-rose-400 ring-rose-500/30",
    barClassName: "bg-rose-500",
  },
  neutral: {
    label: "Neutral",
    badgeClassName: "bg-zinc-500/10 text-zinc-300 ring-zinc-500/30",
    barClassName: "bg-zinc-400",
  },
};