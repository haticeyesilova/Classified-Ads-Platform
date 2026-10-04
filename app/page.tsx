import Link from "next/link";
import FilterSidebar from "@/components/FilterSidebar";
import ListingCard from "@/components/ListingCard";
import Pagination from "@/components/Pagination";
import SortBar from "@/components/SortBar";
import EmptyState from "@/components/EmptyState";
import { getUserId } from "@/lib/auth";
import { CATEGORY_LABELS, getListings } from "@/lib/listings";

const CATEGORY_META: Record<string, { icon: string; grad: string }> = {
  araba: { icon: "🚗", grad: "from-sky-500 to-blue-600" },
  elektronik: { icon: "📱", grad: "from-violet-500 to-purple-600" },
  ev: { icon: "🛋️", grad: "from-amber-500 to-orange-600" },
  spor: { icon: "🚴", grad: "from-emerald-500 to-teal-600" },
  giyim: { icon: "👗", grad: "from-pink-500 to-rose-600" },
};

const STATS = [
  { v: "12B+", label: "Aktif ilan" },
  { v: "5", label: "Kategori" },
  { v: "%100", label: "Ücretsiz" },
];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const toNum = (v: string | undefined) =>
    v === undefined || v === "" || Number.isNaN(Number(v)) ? undefined : Number(v);

  let userId: number | undefined;
  try {
    userId = await getUserId();
  } catch {
    userId = undefined;
  }

  const q = str(sp.q);
  const { data, pagination } = await getListings({
    q: q || undefined,
    city: str(sp.city) || undefined,
    category: str(sp.category) || undefined,
    minPrice: toNum(str(sp.minPrice)),
    maxPrice: toNum(str(sp.maxPrice)),
    sort: str(sp.sort) ?? "newest",
    page: toNum(str(sp.page)) ?? 1,
    limit: 12,
    userId,
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pb-4">
      {/* HERO */}
      <section className="fade-up relative mt-6 overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl shadow-indigo-950/30">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/40 blur-[100px]" />
        <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-fuchsia-600/30 blur-[110px]" />
        <div className="absolute right-10 top-10 hidden h-24 w-24 rounded-3xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30 blur-sm lg:block" />

        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {pagination.total} aktif ilan yayında
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Aradığın fırsat
              <br />
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                burada seni bekliyor.
              </span>
            </h1>
            <p className="mt-3 max-w-md text-slate-300">
              Vasıtadan elektroniğe, ev eşyasından spora — mahallenden fırsatları yakala,
              favorile, ücretsiz ilan ver.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/ilan-ver"
                className="rounded-2xl bg-white px-5 py-2.5 text-sm font-bold text-slate-950 shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl"
              >
                + Ücretsiz İlan Ver
              </Link>
              <Link
                href="/?sort=newest"
                className="rounded-2xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
              >
                En yenilere göz at →
              </Link>
            </div>
            <div className="mt-8 flex gap-7">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold">{s.v}</p>
                  <p className="text-xs uppercase tracking-wider text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kategori kartları */}
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(CATEGORY_LABELS).map(([v, label], idx) => {
              const meta = CATEGORY_META[v] ?? { icon: "◈", grad: "from-slate-500 to-slate-600" };
              return (
                <Link
                  key={v}
                  href={`/?category=${v}`}
                  className={`fade-up fade-up-${idx % 3} group rounded-3xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.13]`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-xl shadow-lg ${meta.grad}`}
                  >
                    {meta.icon}
                  </span>
                  <p className="mt-3 font-bold">{label}</p>
                  <p className="text-xs text-slate-400 transition group-hover:text-slate-200">
                    Keşfet →
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterSidebar />
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              <b className="text-slate-900">{pagination.total}</b> sonuç
              {q && (
                <>
                  {" "}· <b className="text-slate-900">“{q}”</b>
                </>
              )}
            </p>
            <SortBar />
          </div>

          {data.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="Sonuç bulunamadı"
                hint="Farklı bir kelime dene ya da filtreleri temizle. Aradığın şey yakında düşebilir."
                action={{ href: "/", label: "Filtreleri temizle" }}
              />
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {data.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          )}
          <Pagination totalPages={pagination.totalPages} page={pagination.page} />
        </section>
      </div>
    </main>
  );
}
