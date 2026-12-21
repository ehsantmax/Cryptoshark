"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { hlChecker } from "@/utils/high_low_checker";
import Button from "../../ui/button/button";
import CoinIcon from "@/assets/icons/coinIcon";
import InfoIcon from "@/assets/icons/infoIcon";
import ContentReceiver from "@/utils/contentReceiver";
import { Star_Icon, StarFill_Icon } from "@/assets/icons/staricon";
import { insertFavoriteCoin } from "@/app/actions/insertCoinId";
import { getCoins } from "@/app/actions/getCoinsId";
import { deleteCoin } from "@/app/actions/deleteCoinId";

const customActiveClass =
  "border border-(--primary-300) bg-(--primary-400) text-white hover:bg-(--primary-500)";

interface isFavorite {
  id: number | null;
  isFavorite: boolean | null;
}

export default function Review({ cryptoDetail, filteredDetail, data }) {
  const [pageState, setPageState] = useState<string>("overview");
  const [isFavorite, setIsFavorite] = useState<isFavorite>({
    id: null,
    isFavorite: null,
  });

  const changePageState = (state: string) => {
    setPageState(state);
  };

  const setFavoriteStatus = () => {
    setIsFavorite((prev) =>
      typeof prev.isFavorite === "boolean"
        ? { ...prev, isFavorite: !prev.isFavorite }
        : { ...prev, isFavorite: true },
    );
  };

  const insertFavoriteToDB = async () => {
    const res = await insertFavoriteCoin(cryptoDetail.id);
  };

  // receive status
  const getFavoriteCoinsFromDB = async () => {
    const res = await getCoins();
    const finded = res.data.find(
      (coinId) => coinId.crypto_id === cryptoDetail.id,
    );
    finded.crypto_id && setIsFavorite({ isFavorite: true, id: finded.id });
  };

  const deleteFavoriteCoinFromDB = async () => {
    const res = await deleteCoin(isFavorite.id);
    !res.error && setIsFavorite({ id: null, isFavorite: false });
  };

  useEffect(() => {
    if (isFavorite.isFavorite && !isFavorite.id) {
      insertFavoriteToDB();
    }

    if (!isFavorite.isFavorite && isFavorite.id) {
      deleteFavoriteCoinFromDB();
    }
  }, [isFavorite]);

  useEffect(() => {
    getFavoriteCoinsFromDB();
  }, []);

  return (
    <div className="flex flex-col gap-3.5 md:grid md:grid-cols-[1fr_2fr] p-3 m-8  border border-(--card-border) rounded-3xl bg-(--card-bg)">
      <div className="flex flex-col gap-3.5 p-2">
        {/* label field */}
        <div className="flex justify-start items-center gap-2.5">
          <Image
            src={cryptoDetail.image.large}
            width={50}
            height={50}
            alt="logo not loaded"
          />
          <h2 className="font-bold text-xl">{cryptoDetail.name}</h2>
          <h3 className="text-(--text-muted)">{cryptoDetail.symbol}</h3>
          <div className="px-1.5 py-0.5 border border-(--bg-surface-4) rounded-md flex justify-center items-center bg-(--bg-surface-3) select-none">
            <h3 className="text-(--text-primary)">
              #{cryptoDetail.market_cap_rank}
            </h3>
          </div>
        </div>
        {/* price field */}
        <div className="flex gap-3 flex-wrap">
          <h1 className="font-bold text-5xl">
            ${cryptoDetail.market_data.current_price.usd}
          </h1>
          {/* filter price */}
          <h3
            className={hlChecker(
              cryptoDetail.market_data.price_change_percentage_24h,
            )}
          >
            {cryptoDetail.market_data.price_change_percentage_24h}%
          </h3>
        </div>
        {/* detail field */}
        <div className="flex flex-col gap-3 mt-3">
          {filteredDetail.map((element) => (
            <div
              key={element.id}
              className="flex justify-between font-bold p-2 bg-(--bg-surface-3) border border-(--bg-surface-4) rounded-sm"
            >
              <h3>{element.item.key}</h3>
              <h3>
                {element.item.status === "usd" ? "$" : ""}
                {element.item.value}
              </h3>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 p-2 sm:border-l border-(--border-default) ">
        {/* options */}
        <div className="flex justify-center sm:justify-between items-center gap-3 border-b border-(--border-default) p-3">
          <div className="flex gap-2.5">
            <Button
              icon={<CoinIcon />}
              content={"Overview"}
              event={{ onClick: () => changePageState("overview") }}
              customeClass={pageState === "overview" && customActiveClass}
            />
            <Button
              icon={<InfoIcon />}
              content={"Info"}
              event={{ onClick: () => changePageState("info") }}
              customeClass={pageState === "info" && customActiveClass}
            />
          </div>
          <div>
            <Button
              icon={isFavorite.isFavorite ? <StarFill_Icon /> : <Star_Icon />}
              content={isFavorite.isFavorite ? "Unfavorite" : "Favorite"}
              event={{ onClick: setFavoriteStatus }}
              dynamicStatus={"element-hover"}
            />
          </div>
        </div>
        <div>
          <ContentReceiver
            contentType={pageState}
            data={data}
            cryptoDetail={cryptoDetail}
          />
        </div>
      </div>
    </div>
  );
}
