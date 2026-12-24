import Favorite from "@/components/ui/favorite/favorite";
import { fetchFavoriteCoins } from "@/components/ui/favorite/api/fetchFavoriteCoins";
import { cookies } from "next/headers";
import { createClient } from "../../utils/supabase/server";

export default async function FavoritePage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  let { data, error } = await supabase.from("Favorite_Cryptos").select("*");
  console.log(error);

  const favoriteCoins = await fetchFavoriteCoins(
    data.map((coin) => coin.crypto_id),
    data,
  );
  return <Favorite initialFavoriteCoins={favoriteCoins} />;
}
