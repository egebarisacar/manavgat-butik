---
name: manavgat-butik-kurallari
description: Manavgat Butik projesinin değişmez kuralları ve çalışma düzeni. Bu depoda HERHANGİ bir kod, doküman veya tasarım işi yapılırken kullanılır; her oturumun başında bu kurallara uyulur.
---

# Manavgat Butik — Proje Kuralları

Bu depo, Manavgat'taki bir butik giyim mağazasının vitrini + admin panelidir (Next.js 16 + Supabase + Shopier; satış Shopier'de gerçekleşir). Tam bağlam: `CONTEXT.md` · bağlayıcı spec ve faz takibi: `PLAN.md` · iş kaydı: `CODE_PROGRESS.md`.

## Çalışma Düzeni

1. **İki oturum modeli:** Planlama oturumları analiz/araştırma yapar ve YALNIZ .md dosyalarını günceller. Build oturumları (Sonnet, "Shop Project Builder" sohbeti) PLAN.md'deki spec'leri BİREBİR uygular; spec'ten sapma gerekiyorsa nedeni CODE_PROGRESS.md'ye yazılır.
2. Her iş PLAN.md'deki ilgili bölümün kabul kriterleriyle doğrulanır; kutular işaretlenir; oturum kaydı CODE_PROGRESS.md'ye düşülür; CONTEXT.md'nin "Güncel Durum" ve "Sıradaki İşler" bölümleri tazelenir.
3. **run.sh kuralı (PLAN Bölüm 18):** `./run.sh` her zaman tek komutla siteyi ayağa kaldırır. Çalıştırma/kurulum akışını etkileyen her değişiklikte `run.sh`, `RUN_PREVIEW.sh` ve `README.md` AYNI oturumda güncellenir. Yeni env değişkeni = `.env.example` + script placeholder kontrolü + README üçlüsü birlikte.
4. **Preview kuralı:** her güncellemede önizleme senkron kalır — şema/veri değişince `lib/preview/fixtures.ts` aynı oturumda güncellenir; çıkış kontrolü `./RUN_PREVIEW.sh` ile yapılır.
5. **Hesap/anahtar envanteri kuralı:** hesap kaydı veya API anahtarı gerektiren her yeni özellikte README'deki "Hesaplar ve API Anahtarları" tablosu + `.env.example` + script placeholder kontrolleri AYNI oturumda güncellenir.
6. **BUILDER KOMUTU KURALI:** her planlama oturumu, yanıtının ve PLAN'daki ilgili bölümün sonunda "Shop Project Builder" sohbetine kopyalanacak hazır başlatma komutu verir (fazlar, sıra, kabul kanıtları). Komutsuz planlama yanıtı eksiktir.
7. **DETAYLI PLAN KURALI:** planlar çok sayıda küçük, tek-eylemli adımdan oluşur; her adımda dosya/konum + tam eylem + gerekçe + doğrulama komutu yazılır; "ilgili dosyaları güncelle" gibi belirsiz ifadeler yasaktır; taşıma/silmede dosyalar tek tek listelenir.
8. **DÜRÜSTLÜK KURALI:** yapılamayan/doğrulanamayan iş "tamamlandı" gösterilemez. Kutu işaretlemenin ön koşulu kanıttır (komut çıktısı, test sonucu, gözlenen davranış) ve kanıt CODE_PROGRESS.md'ye yazılır. Tarayıcı gerektiren kabuller tsc/lint ile doğrulanmış sayılmaz. Yapılamayan adım açıkça "YAPILAMADI + neden" olarak raporlanır.

## Tasarım Değişmezleri

- **Emoji KESİNLİKLE yasak** (kod, UI, doküman, commit). İkonlar yalnız `lucide-react`.
- Fontlar: Playfair Display (başlık), Montserrat (metin). Palet token'ları: bone `#F6F4EF`, linen `#ECE8DF`, sand `#D8D2C4`, taupe `#9C8E78`, clay `#A67C52`, charcoal `#26231F`, ink `#121110`, rust `#8C3B2E` (yalnız hata).
- Estetik: İsviçre spa / İskandinav minimalizmi; editoryal moda sitesi dili; jenerik "AI slop" görünüm yasak. Keskin köşeler (radius yok), cömert ama dengeli boşluk.
- Türkçe metinlerde ek uyumuna dikkat (örn. "Manavgat'ta", "Manavgat'ın").

## Güvenlik Değişmezleri

- Client tarafında DAİMA anon key; `SUPABASE_SERVICE_ROLE_KEY` ve `SHOPIER_PAT` yalnız server kodu/Edge/seed. Sırlar asla koda veya dokümana yazılmaz.
- Tüm tablolarda RLS; yazma `staff_role() in ('admin','owner')`; kullanıcı/rol yönetimi yalnız admin. Müşteri üyeliği YOKTUR; register yüzeyi eklenmez.
- Tüm form girdileri zod'dan geçer; Shopier senkron hatası ürün kaydını asla bloklamaz.

## Süreç Notları

- Diller: TR (varsayılan), EN, DE, RU, UK — DB içerikleri jsonb `{tr,en,de,ru,uk}`; UI metinleri `messages/*.json`. Owner yalnız TR girer; çeviri pipeline'ı (DeepL→Google fallback) kalanını doldurur; elle düzeltilmiş çeviriler TR değişmedikçe ezilmez.
- Yayın: vitrin GitHub Pages'te statik export; admin+API yerelde `./run.sh`. Statik export'la uyumsuz API (cookies, middleware, dynamic searchParams) vitrin sayfalarında kullanılmaz; filtre/arama/sıralama client-side'dır.
- Başlatma komutu kalıbı: "PLAN.md'yi oku; Faz X'i Bölüm Y spec'lerine birebir uyarak uygula; kabul kriterlerini doğrula ve kutuları işaretle."
