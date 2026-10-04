import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "@/components/FavoriteButton";
import ListingCard from "@/components/ListingCard";
import { getUserId } from "@/lib/auth";
import { query } from "@/lib/db";
import { formatTL, timeAgo } from "@/lib/format";

async function getListing(id: string) {
  const { rows } = await query(
    `SELECT l.*, u.name AS seller_name,
       (SELECT COUNT(*)::int FROM favorites c WHERE c.listing_id = l.id) AS favorite_count
     FROM listings l LEFT JOIN users u ON u.id = l.user_id WHERE l.id = $1`,
    [id]
  );
  return rows[0] as Record<string, unknown> | undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ilan = (await getListing(id)) as
    | { title: string; price: string | number; city: string; description: string; image_url: string | null }
    | undefined;
  if (!ilan) return { title: "İlan bulunamadı | İlanPazarı" };
  return {
    title: `${ilan.title} — ${formatTL(ilan.price)} | İlanPazarı`,
    description: `${ilan.title}, ${ilan.city}. ${String(ilan.description).slice(0, 150)}`,
    openGraph: {
      title: ilan.title,
      description: String(ilan.description).slice(0, 150),
      images: ilan.image_url ? [ilan.image_url] : [],
    },
  };
}

export default async function IlanDetay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ilan = (await getListing(id)) as never as {
    id: number;
    title: string;
    description: string;
    price: string | number;
    city: string;
    category: string;
    image_url: string | null;
    user_id: number;
    created_at: string;
    seller_name: string | null;
    favorite_count: number;
  } | undefined;
  if (!ilan) notFound();

  let fav = false;
  try {
    const userId = await getUserId();
    const r = await query("SELECT 1 FROM favorites WHERE user_id = $1 AND listing_id = $2", [
      userId,
      ilan.id,
    ]);
    fav = r.rowCount > 0;
  } catch {
    fav = false;
  }

  const benzer = await query(
    "SELECT *, FALSE AS is_favorite, (SELECT COUNT(*)::int FROM favorites c WHERE c.listing_id = listings.id) AS favorite_count FROM listings WHERE category = $1 AND id <> $2 ORDER BY created_at DESC LIMIT 4",
    [ilan.category, ilan.id]
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/" className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-500 shadow-sm transition hover:border-slate-900 hover:text-slate-900">
        ← Tüm ilanlar
      </Link>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-slate-200/70 bg-gradient-to-br from-slate-100 to-slate-200 shadow-xl shadow-slate-900/10">
            {ilan.image_url ? (
              <Image src={ilan.image_url} alt={ilan.title} fill className="object-cover" priority />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-400">Foto yok</div>
            )}
          </div>
          <div className="mt-5 rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.25)] sm:p-8">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{ilan.title}</h1>
            <p className="mt-2 flex flex-wrap gap-1.5 text-xs text-slate-500">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium">📍 {ilan.city}</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium">🕒 {timeAgo(ilan.created_at)}</span>
              <span className="rounded-full bg-red-50 px-2.5 py-1 font-medium text-red-600">♥ {ilan.favorite_count} favori</span>
            </p>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-700">
              {ilan.description || "Açıklama girilmemiş."}
            </p>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.25)]">
            <p className="bg-gradient-to-r from-indigo-700 to-violet-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent">{formatTL(ilan.price)}</p>
            <p className="mt-1 text-sm text-slate-500">
              {ilan.city} • {new Date(ilan.created_at).toLocaleDateString("tr-TR")}
            </p>
            <div className="mt-4 flex gap-2">
              <FavoriteButton listingId={ilan.id} initialFavorited={fav} />
              <a
                href={`mailto:satici@example.com?subject=${encodeURIComponent(ilan.title)}`}
                className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-center text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:brightness-110"
              >
                ✉ Satıcıya Mesaj Gönder
              </a>
            </div>
            <p className="mt-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3 text-xs leading-relaxed text-indigo-900">
              🛡 Güvenli alışveriş: kapora göndermeden önce görüntülü görüş, mümkünse yüz yüze
              teslim al.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200/70 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-500 font-extrabold text-white shadow-lg shadow-indigo-600/25">
                {(ilan.seller_name ?? "S")[0].toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-slate-900">{ilan.seller_name ?? `Üye #${ilan.user_id}`}</p>
                <p className="text-xs font-medium text-emerald-600">✓ Onaylı satıcı</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {benzer.rows.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-extrabold tracking-tight text-slate-900">Benzer İlanlar</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(benzer.rows as never[]).map((b: never) => (
              <ListingCard key={(b as { id: number }).id} listing={b as never} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
