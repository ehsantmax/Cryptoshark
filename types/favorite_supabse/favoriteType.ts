export interface Favorite_Cryptos {
  id: number;
  created_at: string;
  cryptos: JSON;
}

export type Coin = string | null;

interface Crypto {
  id: string;
  name: string;
}

export interface FavoriteCoins {
  id: number;
  created_at: string;
  Cryptos: Crypto | null;
}
