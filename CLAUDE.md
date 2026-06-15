# Manavgat Butik — Proje Yönergesi

@AGENTS.md

Bu depo, Manavgat'taki bir butik giyim mağazasının vitrini ve admin panelidir: Next.js 16 (App Router, TS) + Tailwind v4 + Supabase + next-intl (TR/EN/DE/RU; UK ekleniyor) + Framer Motion. Satış SİTEDE DEĞİL, ürün başına Shopier linkinde gerçekleşir. Vitrin GitHub Pages'e statik export edilir; admin+API yerelde `./run.sh` ile çalışır.

## Tek Gerçek Kaynaklar (her oturumun başında oku)

- `PLAN.md` — bağlayıcı spec, faz takibi, kabul kriterleri. Spec'lere BİREBİR uyulur; sapma gerekirse nedeni CODE_PROGRESS.md'ye yazılır.
- `CONTEXT.md` — tam proje bağlamı (mimari, kararlar, güncel durum, devralma talimatı).
- `CODE_PROGRESS.md` — oturum oturum iş kaydı; her oturum sonunda güncellenir.
- `.claude/skills/manavgat-butik-kurallari/` — kural skill'i (tasarım/güvenlik değişmezleri).

## Değişmez Kurallar (özet — detay skill'de)

1. **Emoji kesinlikle yasak** (kod, UI, doküman). İkonlar yalnız `lucide-react`. Fontlar: Playfair Display (başlık) + Montserrat (metin). Palet: bone/linen/sand/taupe/clay/charcoal/ink (+rust yalnız hata). Jenerik "AI slop" görünüm yasak; Türkçe ek uyumuna dikkat.
2. **Güvenlik:** client'ta daima anon key; `SUPABASE_SERVICE_ROLE_KEY` ve `SHOPIER_PAT` yalnız server/Edge/seed. Tüm tablolarda RLS; yazma `staff_role() in ('admin','owner')`. Müşteri üyeliği YOK; register yüzeyi eklenmez. Sırlar asla koda/dokümana yazılmaz.
3. **run.sh + Preview kuralı (PLAN Bölüm 18):** `./run.sh` her zaman tek komutla çalışır; çalıştırma akışını etkileyen her değişiklikte `run.sh`/`RUN_PREVIEW.sh`/`README.md` aynı oturumda güncellenir. Şema/veri değişince `lib/preview/fixtures.ts` senkron tutulur; her build oturumunun çıkış kontrolü `./RUN_PREVIEW.sh` ile yapılır.
4. **Statik export uyumu:** vitrin sayfalarında cookies/middleware/dynamic searchParams kullanılmaz; filtre/arama/sıralama client-side'dır (`CollectionClient`).
5. Çok dillilik: owner yalnız TR girer; DB jsonb `{tr,en,de,ru,uk}`; çeviri pipeline'ı (DeepL→Google fallback) kalanını doldurur; elle düzeltilmiş çeviri TR değişmedikçe ezilmez.
6. Kod yazarken uzun açıklama/öğretici metin üretme; eksiksiz ve çalışır kod + kısa sonuç bildirimi yeterli.

## İş Akışı

Planlama ayrı sohbette yapılır ve yalnız .md dosyalarına işlenir; build oturumları ("Shop Project Builder") PLAN'daki güncel başlatma komutuyla başlar, ilgili bölümün kabul kriterlerini doğrular, kutuları işaretler ve üç kayıt dosyasını (PLAN kutuları, CODE_PROGRESS, CONTEXT durum/sıradaki işler) günceller.
