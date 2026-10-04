import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import { formatTL, timeAgo } from "@/lib/format";
import { CATEGORY_LABELS, type Listing } from "@/lib/constants";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="card-hover fade-up group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        <Link href={`/ilan/${listing.id}`} className="relative block h-full">
          {listing.image_url ? (
            <Image
              src={listing.image_url}
              alt={listing.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-5xl text-slate-300">
              ◫
            </div>
          )}
        </Link>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition group-hover:opacity-100" />
        <div className="absolute right-2.5 top-2.5">
          <FavoriteButton
            listingId={listing.id}
            initialFavorited={!!listing.is_favorite}
            count={Number(listing.favorite_count ?? 0)}
          />
        </div>
        <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/30 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          {CATEGORY_LABELS[listing.category] ?? listing.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="bg-gradient-to-r from-indigo-700 to-violet-600 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
            {formatTL(listing.price)}
          </p>
        </div>
        <Link href={`/ilan/${listing.id}`}>
          <h3 className="mt-1 line-clamp-2 min-h-[2.7em] font-semibold leading-snug text-slate-900 transition group-hover:text-indigo-600">
            {listing.title}
          </h3>
        </Link>
        <div className="mt-auto flex items-center gap-1.5 pt-3 text-xs text-slate-500">
          <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium">
            📍 {listing.city}
          </span>
          <span>•</span>
          <span>{timeAgo(listing.created_at)}</span>
        </div>
      </div>
    </article>
  );
}
