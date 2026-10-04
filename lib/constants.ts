export const CITIES = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];
export const CATEGORIES = ["araba", "elektronik", "ev", "spor", "giyim"];
export const CATEGORY_LABELS: Record<string, string> = {
  araba: "Vasıta",
  elektronik: "Elektronik",
  ev: "Ev & Mobilya",
  spor: "Spor",
  giyim: "Giyim",
};

export type Listing = {
  id: number;
  title: string;
  description: string;
  price: string | number;
  city: string;
  category: string;
  image_url: string | null;
  user_id: number;
  created_at: string;
  is_favorite?: boolean;
  favorite_count?: number;
  seller_name?: string;
};
