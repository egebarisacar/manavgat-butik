# CONTEXT.md — Manavgat Butik: Tam Proje Bağlamı

Son güncelleme: 2026-06-11 (Faz 5.7 build oturumu — K-10/K-8/K-9/K-7/K-11 kod adımları tamamlandı)

> **Bu dosyanın amacı ve formatı:** Bağlam tamamen kaybolursa, bu dosyayı okuyan bir oturum projeyi SIFIRDAN devralabilmelidir. Format: kısa ve olgu-yoğun, pointer'lı (detayın tek sahibi PLAN.md), karar-gerekçeli. NOT: Bu dosya 2026-06-11'de bir build oturumunca yanlışlıkla ~1 MB tekrarlı içerikle bozuldu ve yeniden oluşturuldu; CONTEXT güncellemeleri artık KÜÇÜK, hedefli edit'lerle yapılır, dosya yeniden üretilmez (kural: Bölüm 10/2).

---

## 1. Proje Nedir? (5 cümle)

Manavgat'taki bir butik giyim mağazasının web vitrini. Müşteri sitede ürünleri gezer, filtreler, arar; satın alma sitede DEĞİL, her ürünün kendi Shopier linkinde gerçekleşir. İçerik Supabase'ten gelir; owner panelden yalnız TÜRKÇE girer, çeviri pipeline'ı EN/DE/RU/UK'yi üretir. Vitrin GitHub Pages'e statik export edilir; içerik değişince pipeline rebuild tetikler. Admin+API yerelde ./run.sh ile çalışır.

## 2. Çalışma Düzeni (DEĞİŞMEZ — detay: PLAN Bölüm 18 + .claude/skills/manavgat-butik-kurallari)

- İki oturum modeli: planlama oturumu yalnız .md günceller; build oturumu ("Shop Project Builder", Sonnet) PLAN spec'lerini birebir uygular.
- Kalıcı kurallar (PLAN Bölüm 18): run.sh/RUN_PREVIEW/README senkronu · PREVIEW senkronu (fixtures + çıkış kontrolü ./RUN_PREVIEW.sh) · yeni dil = matcher+staticParams+messages+fixtures dörtlüsü · hesap/anahtar envanteri (README tablosu) · **DÜRÜSTLÜK KURALI** (kanıtsız kutu işaretlenemez; yapılamayan iş "YAPILAMADI + neden") · **DETAYLI PLAN KURALI** (çok adım; her adımda dosya+eylem+gerekçe+doğrulama).
- Tasarım: emoji yasak; yalnız lucide-react; Playfair Display + Montserrat; palet bone/linen/sand/taupe/clay/charcoal/ink (+rust yalnız hata); AI-slop yasak; TR ek uyumu.
- Kullanıcı: EgeB (go34rit@tum.de) — admin; macOS + conda (SİSTEM NODE YOK — node/npm/npx yalnız conda env 'manavgat-butik'; kullanıcıya asla çıplak npx komutu verme).

## 3. Tarihçe

| Faz       | Ne                                                                                                            | Durum                                                                                      |
| --------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1-2       | Statik vitrin + V2 editoryal redesign                                                                         | Tamam (legacy-static/, referans)                                                           |
| 3         | Next.js 16 + Supabase: CMS, RLS+roller, admin, Shopier senkron                                                | Kod tamam; CANLI KURULUM HİÇ YAPILMADI                                                     |
| 4         | Çeviri pipeline'ı (trigger→Edge Fn: DeepL→Google; dispatch→Pages) + statik export                             | Kod tamam; canlı doğrulama bekliyor                                                        |
| 4.5-4.7   | Kod incelemesi düzeltmeleri; önizleme modu (RUN_PREVIEW + fixtures); platform marker; Manavgat rebrand        | Tamam                                                                                      |
| 5 (5A-5G) | UK dili, menüler+gender, fiyat/kumaş/desen filtreleri, WhatsApp, Umami, SEO, yasal, site_content, admin giriş | Kod yazıldı                                                                                |
| 5.1-5.4   | Önizleme geri bildirimleri, demo admin, dil-404 düzeltmeleri, Playwright altyapısı                            | **TAMAM** — B4 yeşil kanıtıyla kapatıldı (2026-06-11)                                      |
| 5.5       | BUILD KIRIĞI ONARIMI + Playwright zinciri (PLAN Bölüm 50)                                                     | **TAMAM** — 7/7 yeşil, 2026-06-11                                                          |
| 5.6       | Dil 404 + port çakışması (K-4/K-5)                                                                            | Kod tamam; kullanıcı logu sıfır 404 kanıtladı; A5 test kanıtı 5.7'ye devredildi            |
| 5.7       | Dil tazeleme (K-10) + test onarımı (K-8/K-9) + lint fix (K-7)                                                 | **KOD ADIMLAR TAMAMLANDI** — A4 matris + B4 kırmızı/yeşil + tam yeşil koşu kullanıcı adımı |

## 4. Mimari ve Kritik Kararlar

Ziyaretçi → Pages (statik vitrin, build-anı verisi) · Owner/Admin → yerel ./run.sh → /admin (Supabase Auth+RLS) · Ürün kaydı → /api/shopier/sync → Shopier url → "Satın Al" · TR değişikliği → pg trigger (yalnız tr değişince; Vault+pg_net) → Edge Fn translate-content (DeepL 456'da Google) → jsonb en/de/ru/uk + translation_jobs → repository_dispatch → deploy.yml → Pages.

K1: Pages yalnız statik vitrin; admin+API yerel/Vercel. K4: çeviri döngü kilidi (elle düzeltilen çeviri tr değişmedikçe ezilmez). K5: pipeline kapsamı products/categories/filters/filter_options/sort_options(+site_content). P3 (revize): önizlemede admin, demo girişlerle (owner/demo, admin/demo) in-memory açılır — Supabase'siz, gerçek auth koduna dokunmadan. Diller: TR varsayılan + EN/DE/RU/UK (localePrefix always; kök / → /tr).

## 5. Yığın ve Dosya Haritası

Next.js 16 (App Router, TS) · Tailwind v4 · Supabase (DB/Auth/Storage/Edge/Vault) · next-intl v4 · Framer Motion · lucide-react · zod · @playwright/test ^1.60.0 (testler: tests/lang-switch.spec.ts, smoke.spec.ts; Chromium --test modunda otomatik kurulur).

app/[locale]/ vitrin (page, hakkimizda, yasal) · app/admin/(panel)/ guard'lı panel + app/admin/login/ (Bölüm 50 temizliği sonrası hedef yapı) · app/api/ shopier-sync, admin-users, admin-product · components/store/ Topbar, Header (mega menü+dil), Footer, ProductCard, FilterBar, CollectionClient (TÜM filtre/arama/sıralama client-side — statik export uyumu), WhatsAppButton, PreviewBadge · components/admin/ formlar + PreviewAdminProvider · lib/ supabase/{client,server,public,admin}, shopier.ts, sync-product.ts, queries.ts (isPreview seam'leri), validations.ts, i18n-content.ts, preview/{fixtures,admin-demo}.ts · supabase/migrations/ 0001-0006 · supabase/functions/translate-content/ · scripts/seed.mts · .github/workflows/deploy.yml · run.sh + RUN_PREVIEW.sh (V8: dev/seed/prod/export/check/test) · messages/{tr,en,de,ru,uk}.json · legacy-static/ (referans).

## 6. Veri Modeli ve Roller (SQL: PLAN Bölüm 3-4, 20; 0005 gender+whatsapp; 0006 site_content)

profiles(role admin|owner|NULL) · categories · products(status, gender kadin|erkek|unisex, images[], shopier_url, sync_status) · filters+filter_options+product_filter_options (owner panelden filtre tipi ekler; vitrine otomatik) · sort_options · store_settings(tek satır; whatsapp_number +905512760207; adres Kumköy Mah., Manavgat/Antalya) · site_content(owner'ın içerik-tasarım yetkisi; legal.\* dahil) · translation_jobs. RLS: anon yalnız aktif içerik; yazma staff (admin+owner); kullanıcı yönetimi yalnız admin (go34rit@tum.de). Müşteri üyeliği YOK; register yüzeyi yasak.

## 7. Dış Entegrasyonlar (doğrulanmış) ve Sırlar

Shopier API api.shopier.com/v1 (Bearer PAT; POST /products → id+url) · DeepL Free (456=kota; UK destekli) · Google Translate v2 fallback · GitHub repository_dispatch 'content-updated' + Pages(Actions) · Umami Cloud (1M olay/ay ücretsiz, çerezsiz). Sır envanterinin kanonik listesi README "Hesaplar ve API Anahtarları" tablosudur (kural). HİÇBİR hesap/anahtar henüz alınmadı; önizleme hiçbirini istemez.

## 8. GÜNCEL DURUM (2026-06-14)

1. **KOD TEMIZ:** `tsc --noEmit` → sıfır · `eslint .` → sıfır · `prettier --check .` → temiz. (6B-entegrasyon sonrası doğrulandı, 2026-06-14.)
2. **FAZ 6A TAMAMLANDI (2026-06-14):** Prettier + prettier-plugin-tailwindcss + eslint-config-prettier + Husky + lint-staged kuruldu. `.prettierrc.json` + `.prettierignore` + `.husky/pre-commit` oluşturuldu. `eslint.config.mjs` sonuna `eslintConfigPrettier`. `package.json` scripts: format/format:check/prepare + lint-staged config. `run.sh`/`RUN_PREVIEW.sh` --check moduna prettier eklendi. README güncel. **Açık (Mac):** `git init + baseline commit + hook git show` kanıtı (sandbox git kısıtı).
3. **FAZ 6E TAMAMLANDI (2026-06-14):** `proxy.ts` oluşturuldu (default export createMiddleware, 5 locale, uk dahil). `middleware.ts` yorum satırına çevrildi (kullanıcı Mac'te sildi). Kırık ref yok. run.sh/RUN_PREVIEW.sh/README `proxy.ts` diyor. Kullanıcı: `./RUN_PREVIEW.sh` deprecated uyarı yok + `sh TEST_P.sh` 12 passed teyit etti. **Açık (Mac):** `STATIC_EXPORT=1 npm run build` export testi.
4. **FAZ 6B-entegrasyon TAMAMLANDI (2026-06-14):** canvas-design ile 5 görsel üretildi (favicon.svg, icon-32/180/512.png, og.jpg). `app/icon.png` + `app/apple-icon.png` kopyalandı. `app/layout.tsx` openGraph.images eklendi. `app/manifest.ts` oluşturuldu. tsc/eslint/prettier sıfır. **Açık (Mac):** `STATIC_EXPORT=1 npm run build` → `<head>` link'lerini + og:image'ı doğrula.
5. `app/admin/` — login yok; önizlemede `/admin` doğrudan açılır; `preview-role` cookie default `owner`; canlıda "yapılandırılmadı" ekranı.
6. Canlı kurulum (Supabase/Shopier/GitHub/DeepL) hâlâ yapılmadı — README İlk Kurulum + PLAN Bölüm 16/27.

## 9. Sıradaki İşler (öncelik sırası)

0. **MAC KULLANICI ADIMLARI (öncelik):**
   - `conda activate manavgat-butik && git add -A && git commit --no-verify -m "style: prettier baseline"` → hook kanıtı için biçimsiz satır commit → `git show --stat`
   - `STATIC_EXPORT=1 npm run build` → `out/` çıktısında `<link rel="icon">`, `<link rel="apple-touch-icon">`, `<meta property="og:image">`, `<link rel="manifest">` link'lerini doğrula
   - `./RUN_PREVIEW.sh` → sekme ikonunu gözle (6B.6 teyidi)
1. **FAZ 6C (operasyon):** Bölüm 16 kurulumu (Supabase + Supabase MCP) → `./run.sh --seed` → canlı doğrulamalar (PLAN 13/14/25); sonra Bölüm 27 sırları → pipeline testi.
   2b. **FAZ 6D (PAT gated):** Shopier smoke-test → `lib/shopier.ts` adapter teyit → ayrı oturumda Shopier MCP (45.3).
   2c. (öneri) A4/A5 elle dil doğrulamaları + `./RUN_PREVIEW.sh` manuel gezinme (admin rol toggle, dil, WhatsApp, filtreler).
2. Student Pack aktifleşince PLAN 45.6 (Pro + domain); Umami hesabı (45/40.2); canvas-design görsel üretimi (45.1); Shopier MCP (45.3, PAT sonrası).
3. Yasal metinler yayın öncesi avukat onayı (PLAN 42 şerhi).

## 10. Yeni Bir Oturum Nasıl Devralmalı

1. Bu dosya + PLAN.md Faz Takibi → en üstteki işaretsiz faz; spec'ine BİREBİR uy; kanıtsız kutu işaretleme (DÜRÜSTLÜK), planları çok adımlı yaz (DETAYLI PLAN).
2. CONTEXT güncellemeleri KÜÇÜK ve hedefli edit'lerle yapılır (bölüm 8/9 satırları); dosyanın tamamı asla script'le yeniden üretilmez veya döngüyle append edilmez (2026-06-11 bozulma dersi).
3. Bitişte: PLAN kutuları (kanıtla) + CODE_PROGRESS oturum kaydı + bu dosyanın 8-9. bölümleri + gerekiyorsa run scriptleri/README/fixtures senkronu.
4. Emoji yasağı, tasarım ve güvenlik değişmezleri (Bölüm 2) sorgusuz geçerli; sırlar asla repoya yazılmaz.
