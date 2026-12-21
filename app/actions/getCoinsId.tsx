"use server";
import { cookies } from "next/headers";
import { createClient } from "../../utils/supabase/server";

export async function getCoins() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  let { data, error } = await supabase.from("Favorite_Cryptos").select("*");

  return {
    data,
    error: error ? error : false,
  };
}
