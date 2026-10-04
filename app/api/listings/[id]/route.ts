import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { rows } = await query(
    `SELECT l.*, u.name AS seller_name,
       (SELECT COUNT(*)::int FROM favorites c WHERE c.listing_id = l.id) AS favorite_count
     FROM listings l LEFT JOIN users u ON u.id = l.user_id WHERE l.id = $1`,
    [id]
  );
  if (!rows[0]) return NextResponse.json({ error: "İlan bulunamadı" }, { status: 404 });
  return NextResponse.json(rows[0]);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = await getUserId(req);
  const b = await req.json().catch(() => ({}));
  const { rows } = await query<{ user_id: number } & Record<string, unknown>>("SELECT * FROM listings WHERE id = $1", [id]);
  if (!rows[0]) return NextResponse.json({ error: "İlan bulunamadı" }, { status: 404 });
  if (Number(rows[0].user_id) !== userId)
    return NextResponse.json({ error: "Bu ilanı düzenleme yetkiniz yok" }, { status: 403 });

  const sets: string[] = [];
  const vals: unknown[] = [];
  let n = 1;
  for (const k of ["title", "description", "price", "city", "category", "image_url"] as const) {
    if (b[k] !== undefined) {
      sets.push(`${k} = $${n++}`);
      vals.push(b[k]);
    }
  }
  if (!sets.length) return NextResponse.json(rows[0]);
  vals.push(id);
  const updated = await query(`UPDATE listings SET ${sets.join(", ")} WHERE id = $${n} RETURNING *`, vals);
  return NextResponse.json(updated.rows[0]);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = await getUserId(req);
  const { rows } = await query<{ user_id: number }>("SELECT user_id FROM listings WHERE id = $1", [id]);
  if (!rows[0]) return NextResponse.json({ error: "İlan bulunamadı" }, { status: 404 });
  if (Number(rows[0].user_id) !== userId)
    return NextResponse.json({ error: "Bu ilanı silme yetkiniz yok" }, { status: 403 });
  await query("DELETE FROM listings WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
