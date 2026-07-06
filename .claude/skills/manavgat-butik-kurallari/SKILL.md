---
name: manavgat-butik-kurallari
description: Manavgat Butik projesinin değişmez kuralları ve çalışma düzeni. Bu depoda HERHANGİ bir kod, doküman veya tasarım işi yapılırken kullanılır; her oturumun başında bu kurallara uyulur.
---

# Manavgat Butik — Proje Kuralları

Bu depo, Manavgat'taki bir butik giyim mağazasının salt-okunur statik vitrinidir (Next.js 16 + Supabase + Shopier; satış Shopier'de gerçekleşir; içerik yönetimi AYRI repodaki Butik Studio PWA'sındadır — admin paneli Faz 8'de kaldırıldı). Tam bağlam: `CONTEXT.md` · bağlayıcı spec ve faz takibi: `PLAN.md` · iş kaydı: `CODE_PROGRESS.md` · planlama/prompt kuralları: `planning_and_coding.md`.

## Çalışma Düzeni

1. **İki oturum modeli:** Planlama oturumları analiz/araştırma yapar ve YALNIZ .md dosyalarını günceller. Build oturumları (Sonnet, "Shop Project Builder" sohbeti) PLAN.md'deki spec'leri BİREBİR uygular; spec'ten sapma gerekiyorsa nedeni CODE_PROGRESS.md'ye yazılır.
2. Her iş PLAN.md'deki ilgili bölümün kabul kriterleriyle doğrulanır; kutular işaretlenir; oturum kaydı CODE_PROGRESS.md'ye düşülür; CONTEXT.md'nin "Güncel Durum" ve "Sıradaki İşler" bölümleri tazelenir.
3. **run.sh kuralı (PLAN Bölüm 18):** `./run.sh` her zaman tek komutla siteyi ayağa kaldırır. Çalıştırma/kurulum akışını etkileyen her değişiklikte `run.sh`, `RUN_PREVIEW.sh` ve `README.md` AYNI oturumda güncellenir. Yeni env değişkeni = `.env.example` + script placeholder kontrolü + README üçlüsü birlikte.
4. **Preview kuralı — DONDURULDU (2026-06-17, kullanıcı kararı):** Canlı Supabase DEV kurulduğu için önizleme ARTIK senkron tutulmaz; `lib/preview/fixtures.ts` + `RUN_PREVIEW.sh` mevcut halleriyle yalnız yedek olarak kalır (şema/veri/dil değişiminde güncellenmez). Çıkış kontrolü artık `./run.sh` (canlı) iledir. Detay: PLAN Bölüm 18 "PREVIEW KURALI — DONDURULDU".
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

> **NOT (2026-06-15, Faz 8):** Admin/owner panel + auth + rol mekanizması KALDIRILDI. Depo artık salt-okunur statik vitrin + anon Supabase okuma katmanıdır. Kanonik güvenlik rehberi: `.claude/claude-security-guidance.md`.

- Client/vitrin tarafında DAİMA anon key (`lib/supabase/public.ts`); `SUPABASE_SERVICE_ROLE_KEY` yalnız seed/Edge Function. Sırlar asla koda veya dokümana yazılmaz.
- Tüm tablolarda RLS; **anon yalnız aktif içeriği OKUR, yazma politikası yoktur → yazma yalnız service_role (Supabase Dashboard / seed).** `staff_role()`/profiles/admin/owner rolleri YOK. Müşteri üyeliği YOKTUR; register/giriş yüzeyi eklenmez.
- Vitrine geri bir form/yazma yüzeyi eklenirse girdi doğrulaması (şema/sanitizasyon) zorunludur; `dangerouslySetInnerHTML` daima kaçışlanır (JSON-LD için `lib/json-ld.ts` `safeJsonLd()`).

## Süreç Notları

- Diller: TR (varsayılan), EN, DE, RU, UK — DB içerikleri jsonb `{tr,en,de,ru,uk}`; UI metinleri `messages/*.json`. İçerik TR girilir (Supabase Dashboard / seed); çeviri pipeline'ı (DeepL→Google fallback) kalanını doldurur; elle düzeltilmiş çeviriler TR değişmedikçe ezilmez.
- Yayın: vitrin GitHub Pages'te statik export; `./run.sh` yerelde vitrin dev sunucusunu açar (admin+API kaldırıldı). Statik export'la uyumsuz API (cookies, dynamic searchParams) vitrin sayfalarında kullanılmaz; filtre/arama/sıralama client-side'dır.
- Başlatma komutu kalıbı: "PLAN.md'yi oku; Faz X'i Bölüm Y spec'lerine birebir uyarak uygula; kabul kriterlerini doğrula ve kutuları işaretle."

## Builder Tuzak Listesi (2026-07-06 — her build oturumu için ZORUNLU)

Bu maddeler geçmiş oturumlarda gerçekten yaşanan hata sınıflarından türetildi. Mekanik denetim: `sh CHECK_RULES.sh` (TEST_P zincirinde otomatik koşar) — ama script her şeyi yakalayamaz; aşağıdakiler kod yazarken uygulanır:

1. **Dinamik Tailwind sınıfı YASAK.** `bg-${x}`, `text-${renk}` gibi şablon dizgileri Tailwind v4 JIT'te ÜRETİLMEZ; stil sessizce kaybolur, tsc/eslint yakalamaz. DB'den gelen her görsel seçim ya literal sınıf haritasıyla (`Record<Token, string>`) ya da inline CSS değişkeniyle (`section-style.ts` deseni: `--sec-bg` + `bg-(--sec-bg)`) uygulanır. Yeni Tailwind sınıfı eklenince statik export sonrası üretilen CSS'te kuralın VARLIĞI grep ile kanıtlanır.
2. **supabase-js HİÇBİR ZAMAN throw etmez.** Her `insert/update/upsert/delete/select` çağrısında `{ error }` alanı kontrol edilir; kontrol edilmezse RLS/CHECK reddi kullanıcıya "Kaydedildi" olarak görünür (sessiz-başarısızlık sınıfı). try/catch supabase hataları için İŞE YARAMAZ.
3. **`lib/queries.ts`'e eklenen HER yeni sorgu `if (isPreview)` erken dönüşü içerir** (fixture veya boş/varsayılan döner). TEST_P zinciri bu dala dayanır; eksikse testler Supabase'e bağlanmaya çalışır. CHECK_RULES sayım kontrolü yapar.
4. **Yeni DB kolonu = geriye-uyum zorunluluğu.** Vitrin okuması migration uygulanmamış DB'de KIRILMAMALIDIR: tek-satır config tablolarında `select("*")` + sanitize-varsayılan deseni; yeni-kolon filtreli sorgularda hata → boş liste (build'i düşürme). Studio yazması migration ister — hata mesajında migration numarası anılır.
5. **DEFAULT parite güvencesi:** her yeni tasarım kontrolünün varsayılan değeri mevcut görünümün BİREBİR karşılığıdır ve bileşendeki `var(--x, fallback)` fallback'i aynı değeri taşır (örn. `--hero-h,80vh`, `--card-ratio,3/4`). Böylece migration/DB yokken görünüm değişmez.
6. **Statik export sayfa kontrol listesi** (yeni vitrin sayfası eklerken): `export const dynamic = "force-static"` · dinamik segmentte `generateStaticParams` + `dynamicParams = false` · cookies/sunucu searchParams YOK · i18n `Link` + `i18n/routing.ts` pathnames kaydı · yeni mesaj anahtarları 5 dilde birden + messages-audit yeşil · sitemap'e ekleme değerlendirilir.
7. **Env fallback'lerde `||` kullan, `??` değil:** CI'da tanımsız repo değişkeni BOŞ STRİNG olarak gelir; `??` boş stringi geçirir ve URL'ler bozulur.
8. **API'yi ezberden yazma:** Next/Tailwind/next-intl davranışı `node_modules/next/dist/docs/` veya paketin kendi tipiyle doğrulanır (AGENTS.md kuralı). Eğitim verisindeki v3/v13 kalıpları bu repoda çoğunlukla YANLIŞTIR.
9. **Küçük adım + sık kanıt:** her mantıksal birimden sonra `tsc --noEmit`; oturum sonunda tam DoD (tsc/eslint/prettier/TEST_P). Prettier oturum içinde dosyaları yeniden yazabilir → Edit öncesi dosyayı yeniden oku.
10. **Ortam:** macOS grep `-P` desteklemez (perl kullan); node yalnız conda env `manavgat-butik` (`export PATH="/opt/anaconda3/envs/manavgat-butik/bin:$PATH"`); Bash cwd sıfırlanabilir → Studio komutları `cd /Users/egebaris/Desktop/Butik_Studio &&` ile başlar.
11. **Edge Function güvenlik desenleri:** sır karşılaştırması timing-safe yapılır (`translate-content` `safeEqual` deseni: SHA-256 + XOR); rate-limit gibi kontrol+yazma akışları DB fonksiyonuyla ATOMİK yapılır (`claim_rebuild_slot`, migration 0019) — check-then-act yarışı yasak.
12. **i18n rotaları statik host kısıtı (2026-07-06 vakası):** `i18n/routing.ts` `pathnames`'inde dil-başına FARKLI path (`/en/about`, `/de/ueber-uns`) YASAKTIR — bu rewrite middleware/proxy ister, GH Pages statik sunucuda koşmaz; canlıda `/en/about` 404 verdi. Tüm diller tek path kullanır (`"/hakkimizda": "/hakkimizda"` deseni). Ek tuzak: `pathnames` config'liyken `usePathname()` dinamik rotada ŞABLONU döndürür (`/urun/[slug]`, dolu hali DEĞİL) — URL üretimi `getPathname({ href: { pathname, params: useParams() }, locale })` ile yapılır; şablonu string'e gömmek `/en/urun/[slug]` 404'ü üretir.
13. **basePath iki yüzlüdür (2026-07-06 vakası):** GH Pages proje sayfasında site `/manavgat-butik` alt yolunda yaşar. `Link` ve `router.push/replace` basePath'i OTOMATİK ekler → path'e elle `NEXT_PUBLIC_BASE_PATH` eklemek canlıda `/repo/repo/tr` çift önekli 404 üretir (geo yönlendirme vakası). `window.location.assign/replace` ise router'ı ATLAR ve basePath EKLEMEZ → elle `process.env.NEXT_PUBLIC_BASE_PATH || ""` öneki zorunludur (dil değiştirici vakası). Yerelde basePath boş olduğundan bu hata sınıfını hiçbir yerel test yakalamaz — deploy sonrası `sh SMOKE_PROD.sh` + tarayıcı kontrolü şarttır.
14. **Lockfile npm-major uyumu (2026-07-06 vakası):** yerel npm 11 (node 26) lockfile'ı, CI'daki npm 10'un `npm ci`'ında "Missing: @swc/helpers@... from lock file" EUSAGE'ıyla düştü — npm 11 opsiyonel peer bağımlılıklarını lock'a yazmıyor, npm 10 arıyor. Kural: lockfile'a dokunan her işten sonra CI'ın npm major'ıyla doğrula: `npx npm@10 ci --dry-run` EXIT 0 olmalı; bozuksa lock'ı `npx npm@10 install --package-lock-only` ile yeniden üret. CI node sürümü `.nvmrc`'den okunur (`node-version-file` — deploy.yml), elle sabitlenmez.
