// export default async function getCryptos() {
//   try {
//     const cryptoRes = await fetch(
//       "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1",
//       {
//         headers: {
//           "x-cg-demo-api-key": "CG-zFFX7ttTJniPnb3ksCYU46nW",
//         },
//         cache: "force-cache",
//       },
//     ).then((data) => data.json());

//     console.log("getcrypto", cryptoRes);

//     return cryptoRes.value;
//   } catch (error) {
//     return new Error("data is not valid");
//   }
// }
