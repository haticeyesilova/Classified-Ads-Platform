"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PaginationInner({ totalPages, page }: { totalPages: number; page: number }) {
  const sp = useSearchParams();
  if (totalPages <= 1) return null;

  function href(p: number) {
    const params = new URLSearchParams(sp.toString());
    params.set("page", String(p));
    return `/?${params.toString()}`;
  }

  const pages: number[] = [];
  for (let p = Math.max(1, page - 2); p <= Math.min(totalPages, page + 2); p++) pages.push(p);

  const btn =
    "min-w-10 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-center text-sm font-bold text-slate-600 shadow-sm transition hover:border-slate-900 hover:text-slate-900";

  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Sayfalama">
      {page > 1 && (
        <Link href={href(page - 1)} className={btn} aria-label="Önceki sayfa">
          ←
        </Link>
      )}
      {pages[0] > 1 && (
        <>
          <Link href={href(1)} className={btn}>1</Link>
          {pages[0] > 2 && <span className="text-slate-400">…</span>}
        </>
      )}
      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={
            p === page
              ? "min-w-10 rounded-2xl bg-slate-900 px-3.5 py-2 text-center text-sm font-bold text-white shadow-lg"
              : btn
          }
        >
          {p}
        </Link>
      ))}
      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && <span className="text-slate-400">…</span>}
          <Link href={href(totalPages)} className={btn}>{totalPages}</Link>
        </>
      )}
      {page < totalPages && (
        <Link href={href(page + 1)} className={btn} aria-label="Sonraki sayfa">
          →
        </Link>
      )}
    </nav>
  );
}

export default function Pagination(props: { totalPages: number; page: number }) {
  return (
    <Suspense>
      <PaginationInner {...props} />
    </Suspense>
  );
}
