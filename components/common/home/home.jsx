"use client";
import { TableRow, TableCell } from "@/components/ui/table";
import TableField from "@/components/ui/tablefield/tablefield";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import Button from "@/components/ui/button/button";
import ArrowIcon from "@/assets/icons/arrowIcon";
import NewsCard from "@/components/ui/newsCard/NewsCard";
import { useSelector } from "react-redux";
import { themeChanger } from "@/utils/themeChanger";
import { PaginationElement } from "@/components/ui/pagination/pagination";
import CryptoFilter from "@/components/ui/filter/cryptoFilter";
import { DEFAULT_FILTERS, filterCoins } from "@/utils/filter";
import glassCryptoCoins from "@/assets/webp/glass-crypto-coins.webp";
import { GithubIcon } from "@/assets/icons/brandIcons";

export default function Home({ cryptos, news, currentPage }) {
  const setting = useSelector((state) => state.setting);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const visible = useMemo(
    () => filterCoins(cryptos, filters),
    [cryptos, filters],
  );

  const backToUp = () => {
    scrollTo(0, 0);
  };

  useEffect(() => {
    themeChanger(setting.theme.status === "dark");
  }, [setting]);

  return (
    <>
      <section className="p-5 flex flex-col gap-2.5">
        <div className="p-5 px-5 sm:px-10 flex flex-col gap-1.5">
          <h1 className="font-bold text-3xl">Explore Digital Assets</h1>
          <p>
            Discover top cryptocurrencies, compare market data, and explore
            everything you need to know about each digital asset.
          </p>
        </div>
        <div className="w-full p-3.5 rounded-3xl bg-(--card-bg) border border-(--card-border) flex flex-col gap-4">
          <div>
            <CryptoFilter
              coins={cryptos}
              value={filters}
              onChange={setFilters}
            />
          </div>
          <div className="p-2.5 rounded-xl bg-(--card-bg) border border-(--border-default)">
            <TableField>
              {visible.map((crypto) => (
                <TableRow
                  key={crypto.id}
                  className="transition-all hover:bg-(--card-bg-hover) active:scale-95"
                >
                  <TableCell className="p-4">
                    #{crypto.market_cap_rank}
                  </TableCell>
                  <TableCell className="font-medium p-4 flex gap-1">
                    <Image
                      src={crypto.image}
                      width={20}
                      height={20}
                      alt="logo not loaded"
                    />
                    <Link
                      className="no-underline text-(--text-primary)"
                      href="/review-coin/[coinid]"
                      as={`review-coin/${crypto.id}`}
                    >
                      {crypto.name.split(" ").slice(0, 2).join(" ")}
                    </Link>
                  </TableCell>
                  <TableCell className="p-4">${crypto.current_price}</TableCell>
                  <TableCell
                    className={`${
                      String(crypto.price_change_percentage_24h).startsWith("-")
                        ? `text-red-500`
                        : `text-green-500`
                    } p-4`}
                  >
                    <Link
                      className="no-underline"
                      href="/review-coin/[coinid]"
                      as={`review-coin/${crypto.id}`}
                    >
                      {crypto.price_change_percentage_24h}%
                    </Link>
                  </TableCell>
                  <TableCell className="text-right p-4">
                    <Link
                      className="no-underline text-(--text-primary)"
                      href="/review-coin/[coinid]"
                      as={`review-coin/${crypto.id}`}
                    >
                      {"$" + crypto.market_cap.toLocaleString("en-US")}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableField>
            <div className="w-full p-2.5 flex justify-center items-center">
              <PaginationElement pages={10} currentPage={currentPage} />
            </div>
          </div>
        </div>
      </section>
      {
        <div className="fixed right-0 bottom-0 p-5">
          <Button
            customeClass={"rounded-full"}
            content={<ArrowIcon />}
            event={{ onClick: backToUp }}
          />
        </div>
      }
      <section className="flex flex-col gap-3">
        <div className="p-5 px-10 sm:px-25 flex flex-col gap-1.5">
          <h1 className="font-bold text-3xl">Latest Crypto News</h1>
          <p>
            Stay informed with the latest developments, market trends, and
            breaking stories shaping the cryptocurrency world.
          </p>
        </div>
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-6 p-5">
          {news?.map((newsItem) => (
            <NewsCard key={newsItem.id ?? newsItem.slug} newsItem={newsItem} />
          ))}
        </div>
        <div className="flex justify-center items-center flex-col gap-10 py-10">
          <Image
            width={500}
            height={350}
            src={glassCryptoCoins}
            alt="Bitcoin, Ethereum and Solana coins"
          />
          <div className="flex gap-10 justify-center items-center text-(--text-secondary)">
            <p>By ehsantmax</p>
            <Link
              href="https://github.com/ehsantmax/Cryptoshark"
              className="no-underline hover:underline text-(--text-secondary) flex gap-1.5 justify-center items-center"
            >
              github
              <GithubIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
