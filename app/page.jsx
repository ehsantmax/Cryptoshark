import Home from "@/components/common/home/home";
import Header from "@/components/common/header/header";

const COINGECKO_MARKET_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1";
const COINGECKO_KEY_HEADER = "x-cg-demo-api-key";

const CB_NEWS_URL =
  "https://api.cryptobriefing.com/news?public_id=cg:bitcoin&limit=20";
const CB_NEWS_KEY_HEADER = "X-API-Key";

// tool function
async function getData(url, headerContent, apiKey, cache, page) {
  let mainUrl = null;

  if (url.search("coingecko") !== -1) {
    const filteredURL = new URL(url);
    filteredURL.searchParams.set("page", page);
    mainUrl = filteredURL.toString();
  }

  const res = await fetch(mainUrl ?? url, {
    headers: {
      [headerContent]: apiKey,
    },
    cache,
  });

  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }

  return res.json();
}

export default async function HomePage({ searchParams }) {
  const param = await searchParams;
  console.log(param.page);

  const [cryptoRes, newsRes] = await Promise.all([
    getData(
      COINGECKO_MARKET_URL,
      COINGECKO_KEY_HEADER,
      process.env.NEXT_PUBLIC_COINGECKO_API_KEY,
      "force-cache",
      param.page || "1",
    ),
    getData(
      CB_NEWS_URL,
      CB_NEWS_KEY_HEADER,
      process.env.NEXT_PUBLIC_CB_NEWS_API_KEY,
      "force-cache",
    ),
  ]);

  console.log(cryptoRes);

  return (
    <>
      <Header />
      <Home cryptos={cryptoRes} news={newsRes} currentPage={param.page} />
    </>
  );
}
