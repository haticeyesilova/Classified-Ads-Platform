// lib/listings.ts — searchParams → güvenli parametreli WHERE + COUNT pagination.
import { query } from "./db";
import { CATEGORIES, CATEGORY_LABELS, CITIES, type Listing } from "./constants";

export type { Listing };
export { CATEGORIES, CATEGORY_LABELS, CITIES };

export type ListingFilter = {
  q?: string;
  city?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
  userId?: number;
};

const SORT_SQL: Record<string, string> = {
  newest: "l.created_at DESC",
  oldest: "l.created_at ASC",
  price_asc: "l.price ASC",
  price_desc: "l.price DESC",
};

export async function getListings(f: ListingFilter) {
  const page = Math.max(1, f.page ?? 1);
  const limit = Math.min(48, Math.max(1, f.limit ?? 12));
  const offset = (page - 1) * limit;

  const where: string[] = [];
  const params: (string | number)[] = [];
  let i = 1;

  if (f.q) {
    where.push(`(l.title ILIKE $${i} OR l.description ILIKE $${i})`);
    params.push(`%${f.q}%`);
    i++;
  }
  if (f.city) {
    where.push(`l.city = $${i}`);
    params.push(f.city);
    i++;
  }
  if (f.category) {
    where.push(`l.category = $${i}`);
    params.push(f.category);
    i++;
  }
  if (f.minPrice !== undefined && !Number.isNaN(f.minPrice)) {
    where.push(`l.price >= $${i}`);
    params.push(f.minPrice);
    i++;
  }
  if (f.maxPrice !== undefined && !Number.isNaN(f.maxPrice)) {
    where.push(`l.price <= $${i}`);
    params.push(f.maxPrice);
    i++;
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  // sort whitelist: kolon adı parametre olamaz, listeden seçilir
  const orderSql = SORT_SQL[f.sort ?? "newest"] ?? SORT_SQL.newest;

  const favSelect = f.userId
    ? `EXISTS(SELECT 1 FROM favorites fav WHERE fav.listing_id = l.id AND fav.user_id = $${i}) AS is_favorite,`
    : `FALSE AS is_favorite,`;
  if (f.userId) {
    params.push(f.userId);
    i++;
  }

  const dataQuery = `
    SELECT l.*,
      ${favSelect}
      (SELECT COUNT(*)::int FROM favorites c WHERE c.listing_id = l.id) AS favorite_count
    FROM listings l
    ${whereSql}
    ORDER BY ${orderSql}
    LIMIT $${i} OFFSET $${i + 1}
  `;
  const countQuery = `SELECT COUNT(*)::int AS total FROM listings l ${whereSql}`;

  const dataParams = [...params, limit, offset];
  // COUNT: aynı WHERE, LIMIT/OFFSET yok, userId parametresi yok
  const countParams = f.userId ? params.slice(0, -1) : params;

  const [dataRes, countRes] = await Promise.all([
    query<Listing>(dataQuery, dataParams),
    query<{ total: number }>(countQuery, countParams),
  ]);

  const total = countRes.rows[0]?.total ?? 0;
  return {
    data: dataRes.rows,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  };
}
