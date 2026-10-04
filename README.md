# 🏷️ Proje 04 — İlanPazarı (İlan Paylaşım Sitesi)

Sahibinden mini-klon: ilan listele, ara, filtrele, favorile, ücretsiz ilan ver.

## Stack

Next.js (App Router) + REST API + PostgreSQL · Tailwind CSS v4

## Kurulum

```bash
npm install
copy example.env .env.local   # DATABASE_URL'i düzenle
npm run db:init   # schema + seed (psql gerekmez)
npm run dev       # http://localhost:3000
```

## API

| Metod | Path | Açıklama |
|-------|------|----------|
| GET | `/api/listings?q=&city=&category=&minPrice=&maxPrice=&sort=&page=&limit=` | Filtreli liste + pagination |
| POST | `/api/listings` | Yeni ilan — `{title, description, price, city, category, image_url}` |
| GET/PATCH/DELETE | `/api/listings/[id]` | Detay / güncelle (sadece sahibi) / sil (sadece sahibi) |
| GET | `/api/favorites` | Giriş yapanın favorileri |
| POST | `/api/favorites` | Toggle — `{listingId}` → `{favorited: bool}` |
| DELETE | `/api/favorites?listingId=` | Favoriden çıkar |
| GET | `/api/health` | DB kontrolü |

Sort: `newest` (varsayılan) · `price_asc` · `price_desc` · `oldest`

## Özellikler

- Anasayfa: hero + kategori çipleri, filtre sidebar (şehir/kategori/fiyat), responsive grid (1/2/3), pagination
- `?q=` ILIKE arama; tüm filtreler URL'de (paylaşılabilir link, geri tuşu)
- Dinamik WHERE **sadece `$n` parametreli** — injection testi: `?q=' OR '1'='1` boş döner
- COUNT aynı WHERE ile, LIMIT/OFFSET'siz → `totalPages` doğru
- Optimistic favori kalbi: anında dolar, hata olursa geri alınır; composite PK çift kaydı engeller
- Detay `/ilan/[id]`: `generateMetadata` (başlık + fiyat + OG), satıcı kartı, benzer ilanlar
- İlan verme formu → `POST /api/listings` → detaya yönlendir
- Favorilerim sayfası + boş state
