import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const userId = await getUserId(req);
  const { rows } = await query(
    `SELECT l.*, TRUE AS is_favorite,
       (SELECT COUNT(*)::int FROM favorites c WHERE c.listing_id = l.id) AS favorite_count
     FROM favorites f JOIN listings l ON l.id = f.listing_id
     WHERE f.user_id = $1 ORDER BY f.created_at DESC`,
    [userId]
  );
  return NextResponse.json({ data: rows });
}

// POST → toggle: varsa sil, yoksa ekle
export async function POST(req: NextRequest) {
  const userId = await getUserId(req);
  const { listingId } = await req.json().catch(() => ({}));
  if (!listingId)
    return NextResponse.json({ error: "listingId zorunlu" }, { status: 400 });

  const exists = await query("SELECT 1 FROM listings WHERE id = $1", [listingId]);
  if (!exists.rowCount)
    return NextResponse.json({ error: "İlan bulunamadı" }, { status: 404 });

  const del = await query(
    "DELETE FROM favorites WHERE user_id = $1 AND listing_id = $2",
    [userId, listingId]
  );
  if (del.rowCount) return NextResponse.json({ favorited: false });

  await query(
    "INSERT INTO favorites (user_id, listing_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [userId, listingId]
  );
  return NextResponse.json({ favorited: true }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const userId = await getUserId(req);
  const listingId = req.nextUrl.searchParams.get("listingId");
  if (!listingId)
    return NextResponse.json({ error: "listingId zorunlu" }, { status: 400 });
  await query("DELETE FROM favorites WHERE user_id = $1 AND listing_id = $2", [
    userId,
    listingId,
  ]);
  return NextResponse.json({ favorited: false });
}
