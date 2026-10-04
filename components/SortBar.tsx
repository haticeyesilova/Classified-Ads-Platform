"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const SORTS = [
  { v: "newest", label: "✨ En yeniler" },
  { v: "price_asc", label: "Fiyat ↑" },
  { v: "price_desc", label: "Fiyat ↓" },
  { v: "oldest", label: "En eskiler" },
];

function SortInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const cur = sp.get("sort") ?? "newest";
  return (
    <div className="flex gap-1 rounded-2xl border border-slate-200/70 bg-white p-1 shadow-sm">
      {SORTS.map((s) => (
        <button
          key={s.v}
          onClick={() => {
            const p = new URLSearchParams(sp.toString());
            p.set("sort", s.v);
            p.delete("page");
            router.push(`/?${p.toString()}`);
          }}
          className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
            cur === s.v
              ? "bg-slate-900 text-white shadow"
              : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

export default function SortBar() {
  return (
    <Suspense>
      <SortInner />
    </Suspense>
  );
}
