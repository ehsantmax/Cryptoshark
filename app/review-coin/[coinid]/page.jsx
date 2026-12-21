import Review from "@/components/common/review/review";
import { filtercrypto } from "@/utils/filter_make_detail";

export default async function Review_Coin({ params }) {
  const { coinid } = await params;

  const cryptoRes = await fetch(
    `https://api.coingecko.com/api/v3/coins/${coinid}`,
    {
      headers: {
        "x-cg-demo-api-key": "CG-zFFX7ttTJniPnb3ksCYU46nW",
      },
      cache: "force-cache",
    },
  ).then((data) => data.json());
  console.log(cryptoRes);

  const filter = filtercrypto(cryptoRes);

  const timeCryptoDetail = await fetch(
    `https://api.coingecko.com/api/v3/coins/${coinid}/market_chart?vs_currency=usd&days=1`,
    {
      headers: {
        "x-cg-demo-api-key": "CG-zFFX7ttTJniPnb3ksCYU46nW",
      },
      cache: "force-cache",
    },
  ).then((data) => data.json());
  console.log(timeCryptoDetail);

  return (
    <Review
      cryptoDetail={cryptoRes}
      filteredDetail={filter}
      data={timeCryptoDetail.prices}
    />
  );
}
