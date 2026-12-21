"use server";
import { cookies } from "next/headers";
import { createClient } from "../../utils/supabase/server";

export async function deleteCoin(id: number) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase
    .from("Favorite_Cryptos")
    .delete()
    .eq("id", id);

  return {
    error: error ? error : false,
  };
}
