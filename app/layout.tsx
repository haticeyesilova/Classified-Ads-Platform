import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "İlanPazarı — Aradığın fırsat burada",
  description:
    "İlanPazarı: vasıta, elektronik, ev eşyası ve daha fazlası. Ara, filtrele, favorile, ücretsiz ilan ver.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="relative mt-16 overflow-hidden bg-slate-950 text-slate-300">
          <div className="absolute -top-24 left-1/3 h-48 w-96 rounded-full bg-indigo-600/25 blur-[100px]" />
          <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-2 text-lg font-extrabold text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-sm">
                  ◈
                </span>
                ilan<span className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">pazarı</span>
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Mahallenden fırsatlar. Ücretsiz ilan ver, favorile, mesajlaş.
              </p>
            </div>
            <div className="text-sm">
              <p className="font-bold text-white">Keşfet</p>
              <div className="mt-2 flex flex-col gap-1.5 text-slate-400">
                <a href="/?sort=newest" className="w-fit transition hover:text-white">✨ En yeniler</a>
                <a href="/favoriler" className="w-fit transition hover:text-white">♥ Favorilerim</a>
                <a href="/ilan-ver" className="w-fit transition hover:text-white">+ Ücretsiz ilan ver</a>
              </div>
            </div>
            <div className="text-sm">
              <p className="font-bold text-white">🛡 Güvenli alışveriş</p>
              <p className="mt-2 text-slate-400">
                Kapora göndermeden önce görüntülü görüş, yüz yüze teslimi tercih et.
              </p>
            </div>
          </div>
          <p className="relative border-t border-white/10 py-4 text-center text-xs text-slate-500">
            Proje 04 — İlan Paylaşım Sitesi · Next.js + PostgreSQL
          </p>
        </footer>
      </body>
    </html>
  );
}
