"use client";
import { useState } from "react";

export default function FavoriteButton({
  listingId,
  initialFavorited,
  count,
}: {
  listingId: number;
  initialFavorited: boolean;
  count?: number;
}) {
  const [fav, setFav] = useState(initialFavorited);
  const [busy, setBusy] = useState(false);
  const [pop, setPop] = useState(false);

  async function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    const prev = fav;
    setFav(!prev); // optimistic
    setPop(true);
    setTimeout(() => setPop(false), 300);
    setBusy(true);
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId }),
      });
      if (!res.ok) throw new Error("fav failed");
      const data = await res.json();
      setFav(data.favorited);
    } catch {
      setFav(prev); // hata → geri al
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label="Favori"
      title={fav ? "Favorilerden çıkar" : "Favorilere ekle"}
      className={`flex items-center gap-1 rounded-full py-1.5 pl-2.5 pr-2.5 text-sm shadow-lg backdrop-blur-md transition active:scale-90 ${
        pop ? "scale-125" : "scale-100"
      } ${
        fav
          ? "bg-gradient-to-r from-rose-500 to-red-500 text-white shadow-red-500/30"
          : "border border-white/40 bg-white/90 text-slate-500 shadow-slate-900/10 hover:text-red-500"
      }`}
    >
      <span className={busy ? "animate-pulse" : ""}>{fav ? "♥" : "♡"}</span>
      {typeof count === "number" && count > 0 && (
        <span className="text-xs font-semibold">{count}</span>
      )}
    </button>
  );
}
