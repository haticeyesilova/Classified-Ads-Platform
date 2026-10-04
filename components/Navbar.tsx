"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function NavbarInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams(sp.toString());
    if (q.trim()) p.set("q", q.trim());
    else p.delete("q");
    p.delete("page");
    router.push(`/?${p.toString()}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/75 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" className="group flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-lg text-white shadow-lg shadow-indigo-600/30 transition group-hover:scale-105">
            ◈
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            ilan<span className="bg-gradient-to-r from-indigo-600 to-fuchsia-500 bg-clip-text text-transparent">pazarı</span>
          </span>
        </Link>

        <form onSubmit={submit} className="relative hidden flex-1 md:block">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            ⌕
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="iPhone, Honda Civic, koltuk takımı…"
            className="w-full rounded-2xl border border-slate-200 bg-slate-100/70 py-2.5 pl-10 pr-24 text-sm text-slate-900 shadow-inner outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-xl bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            Ara
          </button>
        </form>

        <nav className="ml-auto flex shrink-0 items-center gap-2">
          <Link
            href="/favoriler"
            className="flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600"
          >
            <span className="text-red-500">♥</span>
            <span className="hidden sm:inline">Favorilerim</span>
          </Link>
          <Link
            href="/ilan-ver"
            className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:shadow-xl hover:brightness-110 active:scale-95"
          >
            + İlan Ver
          </Link>
        </nav>
      </div>
      <form onSubmit={submit} className="px-4 pb-3 md:hidden">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ne arıyorsun?"
          className="w-full rounded-2xl border border-slate-200 bg-slate-100/70 px-4 py-2.5 text-sm outline-none focus:border-indigo-400 focus:bg-white"
        />
      </form>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense>
      <NavbarInner />
    </Suspense>
  );
}
