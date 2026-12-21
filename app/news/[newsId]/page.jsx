import ArticlePage from "@/components/common/article/article";
const CB_NEWS_KEY_HEADER = "X-API-Key";

export default async function NewsPage({ params }) {
  const newsId = await params;

  const res = await fetch(
    `https://api.cryptobriefing.com/news/${newsId.newsId}`,
    {
      headers: {
        [CB_NEWS_KEY_HEADER]: process.env.NEXT_PUBLIC_CB_NEWS_API_KEY,
      },
      cache: "force-cache",
      // next: {
      //   revalidate: 86400,
      // },
    },
  );

  if (!res.ok) {
    console.log(res);
    throw new Error("Failed to fetch news");
  }

  const news = await res.json();

  return <ArticlePage article={news} />;
}
