export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="h-8 w-32 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="aspect-video animate-pulse rounded-[2rem] bg-slate-200" />
          <div className="mt-5 space-y-2 rounded-[2rem] border border-slate-200/70 bg-white p-6">
            <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
        <div className="h-64 animate-pulse rounded-[2rem] bg-slate-200" />
      </div>
    </main>
  );
}
