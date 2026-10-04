"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIES, CATEGORY_LABELS, CITIES } from "@/lib/constants";

const SAMPLE_IMAGES: Record<string, string> = {
  araba: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
  elektronik: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
  ev: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
  spor: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800",
  giyim: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
};

const inputCls =
  "mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100";

export default function IlanVerPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [category, setCategory] = useState("elektronik");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      title: String(fd.get("title") ?? "").trim(),
      description: String(fd.get("description") ?? "").trim(),
      price: Number(fd.get("price")),
      city: String(fd.get("city") ?? ""),
      category: String(fd.get("category") ?? ""),
      image_url: String(fd.get("image_url") ?? "").trim() || SAMPLE_IMAGES[category],
    };
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Yayınlanamadı");
      router.push(`/ilan/${data.id}`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Bir hata oldu");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="fade-up overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Ücretsiz{" "}
          <span className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
            ilan ver
          </span>
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          1 dakikada yayınla — fotoğrafın yoksa kategorine uygun örnek görsel eklenir.
        </p>
      </div>
      <form onSubmit={submit} className="mt-6 space-y-4 rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.25)] sm:p-8">
        <div>
          <label className="text-sm font-bold text-slate-900">Başlık *</label>
          <input
            name="title"
            required
            minLength={3}
            maxLength={200}
            placeholder="örn. iPhone 13 128GB Temiz"
            className={inputCls}
          />
        </div>
        <div>
          <label className="text-sm font-bold text-slate-900">Açıklama</label>
          <textarea
            name="description"
            rows={4}
            placeholder="Durumu, özellikleri, pazarlık payı…"
            className={inputCls}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-slate-900">Fiyat (₺) *</label>
            <input
              name="price"
              required
              type="number"
              min={1}
              placeholder="22000"
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-slate-900">Şehir *</label>
            <select name="city" required defaultValue="" className={inputCls}>
              <option value="" disabled>Seç…</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-900">Kategori *</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIES.map((k) => (
              <label key={k} className="cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={k}
                  checked={category === k}
                  onChange={() => setCategory(k)}
                  className="peer sr-only"
                />
                <span className="block rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-slate-600 transition peer-checked:border-slate-900 peer-checked:bg-slate-900 peer-checked:text-white">
                  {CATEGORY_LABELS[k]}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-900">Fotoğraf URL (opsiyonel)</label>
          <input
            name="image_url"
            type="url"
            placeholder="https://… (boş bırakırsan örnek görsel eklenir)"
            className={inputCls}
          />
        </div>
        {err && <p className="rounded-2xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:brightness-110 disabled:opacity-60"
        >
          {busy ? "Yayınlanıyor…" : "🚀 İlanı Yayınla"}
        </button>
      </form>
    </main>
  );
}
