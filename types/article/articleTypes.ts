export type ArticleSentiment = "bullish" | "bearish" | "neutral";

export interface ArticleTicker {
  symbol: string;
  name: string;
  asset_class: string;
  public_id: string;
}

export interface Article {
  id: string;
  headline: string;
  short_context: string;
  long_context: string;
  sentiment: ArticleSentiment;
  sentiment_value: number;
  timestamp: number; // unix seconds
  source_published_at: number; // unix seconds
  author: string;
  source_url: string;
  sources: string[];
  tickers: ArticleTicker[];
  feed_categories: string[];
}

export type ArticleBodyBlock =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string };

export interface ArticlePageProps {
  article: Article;
}