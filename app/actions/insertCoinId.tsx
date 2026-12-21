"use server";
import { Coin } from "@/types/favorite_supabse/favoriteType";
import { cookies } from "next/headers";
import { createClient } from "../../utils/supabase/server";

export async function insertFavoriteCoin(coin: Coin) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("Favorite_Cryptos")
    .insert({
      crypto_id: coin,
    })
    .select();

  return {
    data,
    error: error ? error : false,
  };
}
