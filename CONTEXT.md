# CONTEXT.md — Manavgat Butik: Tam Proje Bağlamı

Son güncelleme: 2026-06-19 (Faz 10 + Faz 11 KOD TAMAMLANDI — migrations 0013-0017, vitrin sections/, layout_config, geo-locale.ts, StoreSettingsPage, DesignPage; tsc/eslint/prettier/messages-audit/next-build/vite-build hepsi sıfır; bekleyen kullanıcı adımları: `supabase db push` + `update store_settings set phone...` SQL + RLS smoke + Faz 9J Vercel deploy. Önceki: planlama (06-19), Studio yerel+editör hesabı (06-19), Pages canlı (06-18).)

> **Bu dosyanın amacı ve formatı:** Bağlam tamamen kaybolursa, bu dosyayı okuyan bir oturum projeyi SIFIRDAN devralabilmelidir. Format: kısa ve olgu-yoğun, pointer'lı (detayın tek sahibi PLAN.md), karar-gerekçeli. NOT: Bu dosya 2026-06-11'de bir build oturumunca yanlışlıkla ~1 MB tekrarlı içerikle bozuldu ve yeniden oluşturuldu; CONTEXT güncellemeleri artık KÜÇÜK, hedefli edit'lerle yapılır, dosya yeniden üretilmez (kural: Bölüm 10/2).

---

## 1. Proje Nedir? (5 cümle)

Manavgat'taki bir butik giyim mağazasının web vitrini. Müşteri sitede ürünleri gezer, filtreler, arar; satın alma sitede DEĞİL, her ürünün kendi Shopier linkinde gerçekleşir. İçerik Supabase'ten gelir (TR girilir; çeviri pipeline'ı EN/DE/RU/UK'yi üretir). Vitrin GitHub Pages'e statik export edilir; içerik değişince pipeline rebuild tetikler. Vitrin salt-okunur statiktir; içerik+tasarım yönetimi ayrı bir mobil-öncelikli app ile yapılacak (Faz 9 Studio, planlandı) — şimdilik Supabase Dashboard / seed.

## 2. Çalışma Düzeni (DEĞİŞMEZ — detay: PLAN Bölüm 18 + .claude/skills/manavgat-butik-kurallari)

- İki oturum modeli: planlama oturumu yalnız .md günceller; build oturumu ("Shop Project Builder", Sonnet) PLAN spec'lerini birebir uygular.
- Kalıcı kurallar (PLAN Bölüm 18): run.sh/RUN_PREVIEW/README senkronu · **PREVIEW DONDURULDU (2026-06-17)** — fixtures artık senkron tutulmaz, yalnız yedek; çıkış kontrolü `./run.sh` (canlı) · yeni dil = matcher+staticParams+messages ÜÇLÜSÜ (fixtures kapsam dışı) · hesap/anahtar envanteri (README tablosu) · **DÜRÜSTLÜK KURALI** (kanıtsız kutu işaretlenemez; yapılamayan iş "YAPILAMADI + neden") · **DETAYLI PLAN KURALI** (çok adım; her adımda dosya+eylem+gerekçe+doğrulama).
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

Ziyaretçi → Pages (statik vitrin, build-anı verisi, anon okuma) · İçerik yazma → service_role (Supabase Dashboard / seed); **Faz 9'da ayrı Studio app → Supabase Auth+RLS (`is_editor()`)** · "Satın Al" → products.shopier_url (Dashboard'dan elle; otomatik Shopier senkron Faz 8'de kaldırıldı) · TR değişikliği → pg trigger (yalnız tr değişince; Vault+pg_net) → Edge Fn translate-content (DeepL 456'da Google) → jsonb en/de/ru/uk + translation_jobs → repository_dispatch → deploy.yml → Pages.

K1: Pages yalnız statik vitrin. K4: çeviri döngü kilidi (elle düzeltilen çeviri tr değişmedikçe ezilmez). K5: pipeline kapsamı products/categories/filters/filter_options/sort_options(+site_content). **Faz 8 (2026-06-15): admin/owner/auth/rol komple kaldırıldı → vitrin salt-okuma. Faz 9 (2026-06-16 planlandı): ayrı Studio app (Aile B: Supabase BaaS); sır yalnız Edge Function; tasarım yalnız whitelist token.** Diller: TR varsayılan + EN/DE/RU/UK (localePrefix always; kök / → /tr).

## 5. Yığın ve Dosya Haritası

Next.js 16 (App Router, TS) · Tailwind v4 · Supabase (DB/Auth/Storage/Edge/Vault) · next-intl v4 · Framer Motion · lucide-react · zod · @playwright/test ^1.60.0 (testler: tests/lang-switch.spec.ts, smoke.spec.ts; Chromium --test modunda otomatik kurulur).

**(Faz 8 sonrası — admin/api/auth katmanı silindi):** app/[locale]/ vitrin (page, hakkimizda, yasal) · app/page.tsx (client geo-akış — 11A) · components/store/ Topbar, Header (mega menü+dil+localStorage tercih), Footer, ProductCard, FilterBar, CollectionClient · components/store/sections/ Hero/CategoryTiles/CollectionSection/EditorialBand/AboutTeaser/MapBand/FooterCta (varyant+bg+fg) · components/ui/ · lib/ supabase/public.ts, queries.ts (LayoutConfig/DEFAULT_LAYOUT/sanitizeLayoutConfig/getLayoutConfig/getSiteImages+ThemeTokens), geo-locale.ts (COUNTRY_LOCALE+resolveLocaleFromCountry+localeFromNavigator), i18n-content.ts, json-ld.ts, preview/fixtures.ts · supabase/migrations/ 0001-0017 · supabase/functions/translate-content/ + trigger-rebuild/ · scripts/seed.mts · proxy.ts · .github/workflows/ · run.sh + RUN_PREVIEW.sh · messages/ · legacy-static/. **Studio app AYRI repodadır** (`/Users/egebaris/Desktop/Butik_Studio/`; Vite+React PWA; Faz 10'da eklendi: src/pages/DesignPage.tsx, StoreSettingsPage.tsx; App.tsx routes /tasarim+/ayarlar; Nav.tsx güncel).

## 6. Veri Modeli ve Roller (SQL: PLAN Bölüm 3-4, 20; 0005 gender+whatsapp; 0006 site_content)

**ROL MEKANİZMASI KALDIRILDI (2026-06-15):** profiles tablosu + user_role enum + staff_role() + admin/owner rolleri YOK. categories · products(status, gender kadin|erkek|unisex, images[], shopier_url) · filters+filter_options+product_filter_options · sort_options · store_settings(tek satır; phone=placeholder — 11C.2 USER SQL ile düzeltilecek; whatsapp_number +905512760207; adres Kumköy Mah., Manavgat/Antalya) · site_content(legal.\* dahil; KVKK+gizlilik → ipwho.is disclosure seed'de) · translation_jobs · **Faz 10:** layout_config (sections jsonb allow-list, density/grid_cols/card_style) + theme_tokens.typography + theme_presets + site_images + site-assets bucket. RLS: anon yalnız aktif içeriği OKUR (layout_config + site_images dahil); **is_editor() = yazma**; yazma yalnız is_editor() JWT oturumlarında veya service_role (seed/Edge). Müşteri üyeliği YOK; register/giriş yüzeyi yasak.

## 7. Dış Entegrasyonlar (doğrulanmış) ve Sırlar

Shopier API api.shopier.com/v1 (Bearer PAT; POST /products → id+url) · DeepL Free (456=kota; UK destekli) · Google Translate v2 fallback · GitHub repository_dispatch 'content-updated' + Pages(Actions) · Umami Cloud (1M olay/ay ücretsiz, çerezsiz). Sır envanterinin kanonik listesi README "Hesaplar ve API Anahtarları" tablosudur (kural). HİÇBİR hesap/anahtar henüz alınmadı; önizleme hiçbirini istemez.

## 8. GÜNCEL DURUM (2026-06-15)

0. **ADMIN/OWNER MEKANİZMASI KOMPLE KALDIRILDI (2026-06-15):** Kullanıcı iki personel üyeliğinden (Admin+Owner) vazgeçti. Silindi: `app/admin/**`, `app/api/**`, `components/admin/**`, önizleme admin demo (`lib/preview/admin-demo.ts`, `PreviewBadge`), `lib/supabase/{admin,server,client}.ts`, `lib/{sync-product,shopier,validations}.ts`. DB: profiles+user*role+staff_role+staff yazma politikaları kaldırıldı (0001/0002/0003/0006). Geriye salt-okunur statik vitrin + anon Supabase okuma kaldı; içerik yönetimi yalnız service_role (Dashboard/seed). Kanıt: `.next` temizliği sonrası tsc/eslint sıfır, messages-audit 4×57 tutarlı. Detay: CODE_PROGRESS en üst oturum. Düzenleme arayüzünün halefi → Faz 9 Studio (aşağıda).
   0.9. **FAZ 10 + FAZ 11 — KOD TAMAMLANDI (2026-06-19, BUILD oturumu):** Tüm adımlar uygulandı: migrations 0013-0017 (layout_config/typography/presets/site-assets/audit), vitrin `components/store/sections/`, `lib/queries.ts` LayoutConfig/DEFAULT_LAYOUT/sanitizeLayoutConfig, `app/[locale]/page.tsx` config-render, `buildThemeCSS` genişletme, Studio `DesignPage.tsx` (6 sekme: renk+kontrast, tipografi, düzen, görseller, preset'ler, geri-al), `StoreSettingsPage.tsx`, `lib/geo-locale.ts`, `app/page.tsx` geo-akış, Header localStorage, seed.mts telefon+KVKK, README ipwho.is envanter. Kanıt: tsc/eslint/prettier/messages-audit vitrin EXIT:0; Studio tsc/eslint/prettier EXIT:0; vite build 849ms; next build statik export bg-charcoal/h-[80vh] DEFAULT parite. Bekleyen kullanıcı adımları: `supabase db push` (0013-0017) + SQL `update store_settings` + RLS smoke + **Faz 9J Vercel deploy**.
   0.8. **FAZ 11 — GEO-DİL + İLETİŞİM DÜZELTMELERİ PLANLANDI (2026-06-19):** *(yukarıda tamamlandı; bu satır tarihsel kayıt)_ client-side geo-IP API (ipwho.is + navigator.language + localStorage; default `en`); KVKK metnine disclosure eklendi; seed telefon düzeltildi; Studio StoreSettingsPage eklendi.
   0.7. **FAZ 10 — STUDIO TASARIM GENİŞLETME PLANLANDI (2026-06-19):** _(yukarıda tamamlandı; bu satır tarihsel kayıt)\_ K-B "Tier 2" tam uygulaması; üç katman doğrulama; migrations 0013-0017; DEFAULT_LAYOUT regresyon güvencesi.
   0.6. **STUDIO YEREL ÇALIŞTIRMA ONARIMI + EDİTÖR HESABI (2026-06-19):** Studio ilk kez Mac'te `npm run dev` ile koşuldu → `@/...` import'ları çözülmüyordu. Kök neden: `Butik_Studio/vite.config.ts`'te `@`→`./src` alias yok (Vite tsconfig path'i otomatik okumaz); `resolve.alias` + `@types/node` eklendi. Kanıt: build (tsc sıfır + vite 1633 modül) + dev server `/`,`/src/main.tsx`,`/src/styles/globals.css` → 200. Editör hesabı (9B) şifresi bilinmiyordu → Dashboard'dan silinip yeniden oluşturuldu (yeni UID); `app_editors` cascade silindiği için yeniden INSERT yapıldı (service_role, HTTP 201). Uçtan uca doğrulandı: login + `is_editor()` true + products SELECT 200. PWA ikonları üretildi (`public/icon-192/512.png`). Detay: CODE_PROGRESS en üst oturum.
   0.5. **FAZ 9 — 9B SUPABASE DEV KURULUM TAMAMLANDI (2026-06-17, kullanıcı operasyonu):** Supabase DEV projesi `pimkdvhvqrridssfwbyu` açıldı. `supabase db push` → 12 migration sırayla uygulandı. product-images bucket + RLS policy (0012 via migration). Auth signup kapatıldı. 1 editör hesabı oluşturuldu + `app_editors` INSERT (id+email). `.env.local` dolduruldu. `./run.sh` → `GET /tr 200` kanıtı — vitrin Supabase'e canlı bağlandı. Eksik/sonraya: seed (`./run.sh --seed`), site-assets bucket (PLAN 9B.3'te var ama migration'da yok — tema görseli gerekince), Supabase MCP (9B.6, opsiyonel). Vitrin + Studio GitHub'a push edildi.
   0.4. **FAZ 9 — 9K .MD SENKRONU TAMAMLANDI (2026-06-16, BUILD oturumu):** README'ye "Butik Studio Kurulumu" bölümü eklendi (yerel dev, Vercel deploy, trigger-rebuild sırları, editör hesabı kurulumu). "Hesaplar ve API Anahtarları" tablosuna Vercel (row 9) + GITHUB_PAT/GITHUB_REPO/STUDIO_URL eklendi. CONTEXT §5 Dosya Haritası ve §8/§9 güncellendi. Sırada: 9B (kullanıcı operasyonu) + 9J (uçtan uca test).
   0.3. **FAZ 9 — 9I GÜVENLİK SERTLEŞTİRME TAMAMLANDI (2026-06-16, BUILD oturumu):** `supabase/migrations/0011_audit_log.sql` (audit_log + security-definer trigger: products/categories/theme_tokens/site_content) + `supabase/migrations/0012_storage_policies.sql` (product-images: 5MB, JPEG/PNG/WebP, SVG yasak) + `supabase/functions/trigger-rebuild` CORS düzeltmesi (jsonResponse tüm yanıtlarda) + Studio `.github/workflows/ci.yml` (tsc/eslint/prettier/npm audit). 5.2 tehdit tablosu 8/8 madde CODE_PROGRESS'te kanıtlandı. Vitrin + Studio tsc/eslint/prettier sıfır.
   0.2. **FAZ 9 — 9C-9H KOD TAMAMLANDI (2026-06-16, BUILD oturumu):** Vitrin repo'ya eklendi: `supabase/migrations/0007-0010` (app_editors, editor_write, theme_tokens, rebuild_log) + `supabase/functions/trigger-rebuild/index.ts` (JWT+is_editor+rate-limit+GitHub dispatch) + lib/queries.ts getThemeTokens + layout.tsx buildThemeCSS + fixtures.ts theme. Studio repo (`/Users/egebaris/Desktop/Butik_Studio/`) tam oluşturuldu: Vite+React PWA, tsc/eslint/prettier sıfır, tüm sayfalar (Login/Dashboard/Products/ProductForm/Categories/Filters/SortOptions/SiteContent/Theme/Publish). Kanıt: tsc EXIT:0 · eslint EXIT:0 · prettier EXIT:0.
   0.1. **FAZ 9 PLANLANDI — MANAVGAT BUTİK STUDIO (2026-06-16, PLAN Bölüm 62-73):** Kaldırılan gömülü admin yerine AYRI, mobil-öncelikli içerik+tasarım yönetim app'i (iPhone + Mac). **Kararlar SABİT (2026-06-16): K-A=PWA (Vite+React; iOS "Ana Ekrana Ekle"→standalone, ücretsiz+kalıcı, kamera yok—foto galeriden), K-B=Tier1+2, K-C=Aile B (Supabase BaaS: Auth+RLS+Storage+Edge), K-D=dev+prod, K-E=ayrı repo, K-F=Vercel.** Vitrin yine salt-okuma statik. Değişmezler: sır yalnız Edge Function (service_role/PAT/DeepL client'ta asla); tasarım yalnız whitelist token (serbest HTML/CSS/JS yok = stored-XSS sınırı); yazma yalnız `is_editor()` + nesne-düzeyi RLS (BOLA). Tier 3 (komple redesign) = kod+CI, app'ten yapılamaz. **İNŞA BUILDER'da; planlama oturumları yalnız .md işler.** Araştırma + gerekçe: CODE_PROGRESS 2026-06-16 oturumu.
1. **KOD TEMIZ:** `tsc --noEmit` → sıfır · `eslint .` → sıfır · `prettier --check .` → temiz (3 kayıt .md hariç; oturum sonunda format'lanır). (2026-06-15 son doğrulama.)
2. **FAZ 6A TAMAMLANDI (2026-06-14):** Prettier kurulumu tam. `TEST_P.sh`/`TEST.sh` prettier check adımı eksikti → eklendi (6A.12 gecikmeli). Dört scriptin tamamı V12 (Faz 6). Kullanıcı `git commit` baseline tamamladı. **Açık:** hook kanıtı (`git show --stat` biçimsiz commit).
3. **FAZ 6E TAMAMLANDI (2026-06-14):** `proxy.ts` aktif; deprecated uyarı yok; 12/12 test yeşil (Playwright retry fix sonrası).
4. **FAZ 6B TAMAMLANDI (2026-06-14/15):** Görseller + entegrasyon tam. `app/robots.ts` + `app/sitemap.ts` + `app/manifest.ts` → `force-static` eklendi (statik export uyumu). ~~`app/admin/(panel)/urunler/[id]/page.tsx` generateStaticParams placeholder~~ (o dosya Faz 8'de admin ile silindi — artık geçersiz). **Açık:** `./run.sh --export` → `<head>` link doğrulaması — Faz 6C/9B'de `.env.local` dolunca yapılacak.
5. **TEST ONARIMI (2026-06-15):** `lang-switch.spec.ts` Hakkımızda testi `toPass` retry pattern ile güçlendirildi (hydration timing — 11/12 → 12/12).
6. ~~`app/admin/` önizleme~~ — STALE: admin Faz 8'de komple kaldırıldı (item 0). Düzenleme arayüzü artık ayrı Studio app'i (item 0.1 / PLAN Faz 9).
7. Canlı kurulum (Supabase/Shopier/GitHub/DeepL) hâlâ yapılmadı — README İlk Kurulum + PLAN Bölüm 16/27.
8. **FAZ 7 PLANLANDI (2026-06-15, Bölüm 59-61):** araçlar + güvenlik taraması. Tespit: security-guidance/superpowers/gstack Cowork marketplace'inde (`knowledge-work-plugins`) YOK → Claude Code CLI'ye özel; Cowork-yerel eşdeğer = CI taraması + `engineering:code-review` + `design:*` skill'leri. 7C (npm audit→run.sh, Dependabot, CodeQL, Semgrep) repo-build, hemen yapılabilir. NOT: Faz Takibi'ndeki 6B satırı stale ("YAPILAMADI" yazıyor ama CONTEXT 8.4'e göre 6B TAMAMLANDI).
9. **FAZ 7 — 7A.5 UYGULANDI (2026-06-15):** `.claude/claude-security-guidance.md` (beş değişmez, 3053 B) + gitignore + çöp temizliği. CLI plugin (7A.2/7A.3) kullanıcı Mac'te tamamlandı.
10. **FAZ 7 — 7C REPO-BUILD UYGULANDI (2026-06-15):** (a) `run.sh` + `RUN_PREVIEW.sh` `--check` moduna `npm audit --audit-level=high` uyarı-only eklendi (V13). (b) README.md Komutlar tablosu + yeni CI/CD bölümü. (c) `.github/dependabot.yml` (npm+github-actions, weekly, limit 5). (d) `.github/workflows/codeql.yml` (javascript-typescript, push+PR+schedule). (e) `.github/workflows/semgrep.yml` (p/javascript/typescript/react/nextjs/secrets). **Kalan:** 7B (opsiyonel) + GitHub Actions yeşil kanıtı (push sonrası) + 7C.6/RLS (Faz 6C ile).

## 9. Sıradaki İşler (öncelik sırası)

> **NOT (2026-06-15):** Admin/owner kaldırıldığı için aşağıdaki Faz 6C/6D'nin admin-bağımlı kabulleri (admin panelden ürün ekleme, Shopier senkron tetikleme, kullanıcı yönetimi, rol RLS testleri) ARTIK GEÇERSİZ. Faz 6C yalnız "Supabase kur + `./run.sh --seed` ile içerik yaz + vitrin canlı doğrula + çeviri pipeline" kapsamına indi. Düzenleme arayüzünün halefi → **Faz 9 Studio** (2026-06-16'da planlandı; PLAN Bölüm 62-73).

0. **KULLANICI ADIMLARI (öncelik):**
   - `supabase db push` → DEV DB'ye migrations 0013-0017 uygula.
   - Supabase Dashboard SQL Editor: `update public.store_settings set phone = '+90 551 276 02 07' where id = 1;` + rebuild tetikle.
   - RLS smoke: editör JWT ile `layout_config` UPDATE → 200; anon UPDATE → reddedilir.
   - **Faz 9J: Vercel deploy + iPhone standalone** (EN SON, kullanıcı kararı).
     0b. **FAZ 9 STUDIO yerelde çalışıyor:** Studio Mac'te `@` alias fix + editör login uçtan uca doğrulandı. **Faz 10 + Faz 11 kodu tamamlandı (2026-06-19)** — Studio'ya DesignPage+StoreSettingsPage eklendi; vitrine geo-akış+sections eklendi; kanıtlar CODE_PROGRESS en üst oturumda.
1. **MAC KULLANICI ADIMLARI:**
   - Hook kanıtı: biçimsiz satır commit → `git show --stat`
   - `sh TEST_P.sh` → 12/12 yeşil teyidi (lang-switch retry fix sonrası)
1. **FAZ 6C (operasyon):** Bölüm 16 kurulumu (Supabase + Supabase MCP) → `./run.sh --seed` → canlı doğrulamalar (PLAN 13/14/25); sonra Bölüm 27 sırları → pipeline testi.
   2b. **FAZ 6D (PAT gated):** Shopier smoke-test → `lib/shopier.ts` adapter teyit → ayrı oturumda Shopier MCP (45.3).
   2c. (öneri) A4/A5 elle dil doğrulamaları + `./RUN_PREVIEW.sh` manuel gezinme (dil, WhatsApp, filtreler — admin toggle Faz 8'de kaldırıldı).
   1c. **FAZ 7 repo-build (araçlar+güvenlik):** 7A.5 + 7C **TAMAM (2026-06-15)**. Kalan: 7B operasyon (kullanıcı kararı); GitHub Actions yeşil kanıtı push sonrası; 7C.6/RLS Faz 6C ile.
1. Student Pack aktifleşince PLAN 45.6 (Pro + domain); Umami hesabı (45/40.2); canvas-design görsel üretimi (45.1); Shopier MCP (45.3, PAT sonrası).
1. Yasal metinler yayın öncesi avukat onayı (PLAN 42 şerhi).

## 10. Yeni Bir Oturum Nasıl Devralmalı

1. Bu dosya + PLAN.md Faz Takibi → en üstteki işaretsiz faz; spec'ine BİREBİR uy; kanıtsız kutu işaretleme (DÜRÜSTLÜK), planları çok adımlı yaz (DETAYLI PLAN).
2. CONTEXT güncellemeleri KÜÇÜK ve hedefli edit'lerle yapılır (bölüm 8/9 satırları); dosyanın tamamı asla script'le yeniden üretilmez veya döngüyle append edilmez (2026-06-11 bozulma dersi).
3. Bitişte: PLAN kutuları (kanıtla) + CODE_PROGRESS oturum kaydı + bu dosyanın 8-9. bölümleri + gerekiyorsa run scriptleri/README senkronu. (Preview fixtures senkronu 2026-06-17'de DONDURULDU — artık zorunlu değil.)
4. Emoji yasağı, tasarım ve güvenlik değişmezleri (Bölüm 2) sorgusuz geçerli; sırlar asla repoya yazılmaz.
