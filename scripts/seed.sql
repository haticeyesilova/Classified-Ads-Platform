INSERT INTO users (name, email) VALUES
  ('Demo Kullanıcı', 'demo@ilanpazari.com'),
  ('Ayşe Yılmaz', 'ayse@example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO listings (title, description, price, city, category, image_url, user_id, created_at) VALUES
  ('iPhone 13 128GB Temiz', 'Çiziksiz, kutulu, pil %89. Fatura mevcut, takas yok.', 22000, 'İstanbul', 'elektronik', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800', 1, NOW() - INTERVAL '1 day'),
  ('Honda Civic 2018 Elegance', 'Hatasız boyasız, 90000 km. Tüm bakımları serviste yapıldı.', 875000, 'Ankara', 'araba', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800', 2, NOW() - INTERVAL '2 days'),
  ('IKEA Koltuk Takımı', 'Az kullanılmış, lekesiz. Taşıma alıcıya ait.', 12500, 'İzmir', 'ev', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', 1, NOW() - INTERVAL '3 days'),
  ('Sıfır Bisiklet 29 Jant', 'Garantili, fatura mevcut. Kask hediyeli.', 9800, 'İstanbul', 'spor', 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800', 2, NOW() - INTERVAL '4 days'),
  ('MacBook Air M1 256GB', 'Pil döngüsü 120, tertemiz. Kılıfıyla verilecek.', 28500, 'Ankara', 'elektronik', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 1, NOW() - INTERVAL '5 days'),
  ('Vespa Primavera 150', '2021 model, 8000 km. Muayene yeni.', 189000, 'İzmir', 'araba', 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800', 2, NOW() - INTERVAL '6 days'),
  ('Zara Kış Montu (M)', 'Bir sezon giyildi, tertemiz. Kargo ücretsiz.', 1800, 'Bursa', 'giyim', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800', 1, NOW() - INTERVAL '7 days'),
  ('Ahşap Yemek Masası', 'El yapımı ceviz masa, 6 sandalyeli.', 24000, 'Antalya', 'ev', 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800', 2, NOW() - INTERVAL '8 days'),
  ('Sony A7III + 28-70mm', 'Shutter 12k, yanında 2 batarya ve çanta.', 65000, 'İstanbul', 'elektronik', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', 1, NOW() - INTERVAL '9 days'),
  ('Decathlon Koşu Bandı', 'Az kullanıldı, katlanabilir model.', 15500, 'Ankara', 'spor', 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800', 2, NOW() - INTERVAL '10 days'),
  ('Fiat Egea 2020 Urban', 'Dizel otomatik, 75000 km, değişensiz.', 645000, 'Bursa', 'araba', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800', 1, NOW() - INTERVAL '11 days'),
  ('LEGO Technic Set (Nadir)', 'Kutulu, eksiksiz. Koleksiyonluk.', 5200, 'İzmir', 'elektronik', 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800', 2, NOW() - INTERVAL '12 days');

INSERT INTO favorites (user_id, listing_id)
SELECT 1, id FROM listings ORDER BY id LIMIT 2
ON CONFLICT DO NOTHING;
