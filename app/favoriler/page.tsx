import EmptyState from "@/components/EmptyState";
import ListingCard from "@/components/ListingCard";
import { getUserId } from "@/lib/auth";
import { query } from "@/lib/db";

export default async function FavorilerPage() {
  let rows: never[] = [];
  try {
    const userId = await getUserId();
    const res = await query(
      `SELECT l.*, TRUE AS is_favorite,
         (SELECT COUNT(*)::int FROM favorites c WHERE c.listing_id = l.id) AS favorite_count
       FROM favorites f JOIN listings l ON l.id = f.listing_id
       WHERE f.user_id = $1 ORDER BY f.created_at DESC`,
      [userId]
    );
    rows = res.rows as never[];
  } catch {
    rows = [];
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">♥ Favorilerim</h1>
      <p className="mt-1 text-sm text-slate-500">{rows.length} ilan kaydettin.</p>
      {rows.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="Henüz favori yok"
            hint="Beğendiğin ilanlardaki kalbe dokun, burada dursun. Fırsatı kaçırma."
            action={{ href: "/", label: "İlanlara göz at" }}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map((l: never) => (
            <ListingCard key={(l as { id: number }).id} listing={l as never} />
          ))}
        </div>
      )}
    </main>
  );
}
