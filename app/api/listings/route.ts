import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getUserId } from "@/lib/auth";
import { getListings } from "@/lib/listings";

export async function GET(req: NextRequest) {
  const s = req.nextUrl.searchParams;
  const toNum = (v: string | null) =>
    v === null || v === "" || Number.isNaN(Number(v)) ? undefined : Number(v);

  let userId: number | undefined;
  try {
    userId = await getUserId(req);
  } catch {
    userId = undefined;
  }

  const result = await getListings({
    q: s.get("q") ?? undefined,
    city: s.get("city") ?? undefined,
    category: s.get("category") ?? undefined,
    minPrice: toNum(s.get("minPrice")),
    maxPrice: toNum(s.get("maxPrice")),
    sort: s.get("sort") ?? "newest",
    page: toNum(s.get("page")) ?? 1,
    limit: toNum(s.get("limit")) ?? 12,
    userId,
  });
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const userId = await getUserId(req);
  const b = await req.json().catch(() => ({}));

  if (!b.title || String(b.title).trim().length < 3)
    return NextResponse.json({ error: "Başlık en az 3 karakter" }, { status: 400 });
  if (b.price === undefined || b.price === null || Number(b.price) <= 0)
    return NextResponse.json({ error: "Geçerli fiyat girin" }, { status: 400 });
  if (!b.city || !b.category)
    return NextResponse.json({ error: "Şehir ve kategori zorunlu" }, { status: 400 });

  const { rows } = await query(
    `INSERT INTO listings (title, description, price, city, category, image_url, user_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [String(b.title).trim(), b.description ?? "", b.price, b.city, b.category, b.image_url || null, userId]
  );
  return NextResponse.json(rows[0], { status: 201 });
}
