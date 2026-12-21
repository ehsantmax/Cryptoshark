import { numberShortener } from "./numberShortener";

export const filtercrypto = (crypto) => {
    return [
        {
            id: 1,
            item: {
                value: numberShortener(crypto.market_data.market_cap.usd),
                key: "Market Cap",
                status: "usd",
            },
        },
        {
            id: 2,
            item: {
                value: numberShortener(crypto.market_data.fully_diluted_valuation.usd),
                key: "Fully Diluted Valuation",
                status: "usd",
            },
        },
        {
            id: 3,
            item: {
                value: numberShortener(crypto.market_data.circulating_supply),
                key: "Circulating Supply",
                status: "usd",
            },
        },
        {
            id: 4,
            item: {
                value: numberShortener(crypto.market_data.total_supply),
                key: "Total Supply",
            },
        },
        {
            id: 5,
            item: {
                value: numberShortener(crypto.market_data.max_supply),
                key: "Max Supply",
            },
        },
    ];
}