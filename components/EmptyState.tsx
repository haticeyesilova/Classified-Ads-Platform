import Link from "next/link";

export default function EmptyState({
  title,
  hint,
  action,
}: {
  title: string;
  hint: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-100 to-fuchsia-100 text-3xl shadow-inner">
        🔍
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{hint}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-5 rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-indigo-600"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
