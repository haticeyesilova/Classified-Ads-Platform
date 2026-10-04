"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CATEGORIES, CATEGORY_LABELS, CITIES } from "@/lib/constants";

const CATEGORY_ICON: Record<string, string> = {
  araba: "🚗",
  elektronik: "📱",
  ev: "🛋️",
  spor: "🚴",
  giyim: "👗",
};

function SidebarInner() {
  const router = useRouter();
  const sp = useSearchParams();

  function set(key: string, value: string) {
    const p = new URLSearchParams(sp.toString());
    if (!value) p.delete(key);
    else p.set(key, value);
    p.delete("page");
    router.push(`/?${p.toString()}`);
  }

  function setPrice(min: string, max: string) {
    const p = new URLSearchParams(sp.toString());
    if (min) p.set("minPrice", min);
    else p.delete("minPrice");
    if (max) p.set("maxPrice", max);
    else p.delete("maxPrice");
    p.delete("page");
    router.push(`/?${p.toString()}`);
  }

  const activeCategory = sp.get("category") ?? "";
  const activeCount = [sp.get("city"), sp.get("category"), sp.get("minPrice"), sp.get("maxPrice")].filter(Boolean).length;

  return (
    <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.25)]">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 font-extrabold text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-sm">⚙</span>
            Filtrele
            {activeCount > 0 && (
              <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[11px] font-bold text-white">
                {activeCount}
              </span>
            )}
          </p>
          {activeCount > 0 && (
            <button
              onClick={() => router.push("/")}
              className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600 transition hover:bg-red-100"
            >
              Temizle ✕
            </button>
          )}
        </div>

        <label className="mt-5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
          Şehir
        </label>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <button
            onClick={() => set("city", "")}
            className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
              !sp.get("city")
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400"
            }`}
          >
            Tümü
          </button>
          {CITIES.map((s) => (
            <button
              key={s}
              onClick={() => set("city", sp.get("city") === s ? "" : s)}
              className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                sp.get("city") === s
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
          Kategori
        </p>
        <div className="mt-2 space-y-1.5">
          {CATEGORIES.map((k) => (
            <button
              key={k}
              onClick={() => set("category", activeCategory === k ? "" : k)}
              className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                activeCategory === k
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm"
                  : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="text-base">{CATEGORY_ICON[k]}</span>
              {CATEGORY_LABELS[k]}
              {activeCategory === k && <span className="ml-auto text-indigo-500">✓</span>}
            </button>
          ))}
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
          Fiyat aralığı (₺)
        </p>
        <form
          className="mt-2 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setPrice(String(fd.get("min") ?? ""), String(fd.get("max") ?? ""));
          }}
        >
          <input
            name="min"
            placeholder="Min"
            type="number"
            min={0}
            defaultValue={sp.get("minPrice") ?? ""}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
          <input
            name="max"
            placeholder="Max"
            type="number"
            min={0}
            defaultValue={sp.get("maxPrice") ?? ""}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
          <button
            type="submit"
            aria-label="Fiyat filtresini uygula"
            className="shrink-0 rounded-xl bg-slate-900 px-3.5 text-sm font-bold text-white transition hover:bg-indigo-600"
          >
            →
          </button>
        </form>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-5 text-white shadow-xl shadow-indigo-600/25">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
        <p className="text-2xl">💡</p>
        <p className="mt-1 font-bold">Hızlı satış ipucu</p>
        <p className="mt-1 text-sm text-indigo-100">
          Fiyatı piyasanın %10 altında yazan ilanlar 3 kat hızlı satılıyor.
        </p>
        <a
          href="/ilan-ver"
          className="mt-4 block rounded-2xl bg-white px-4 py-2.5 text-center text-sm font-bold text-indigo-700 shadow transition hover:-translate-y-0.5"
        >
          Hemen ilan ver — ücretsiz
        </a>
      </div>
    </aside>
  );
}

export default function FilterSidebar() {
  return (
    <Suspense fallback={<div className="animate-pulse rounded-3xl border bg-white p-5">Yükleniyor…</div>}>
      <SidebarInner />
    </Suspense>
  );
}
