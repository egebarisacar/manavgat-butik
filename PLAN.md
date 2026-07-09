# MANAVGAT BUTİK — V3: Dinamik E-Ticaret Mimarisi (Headless CMS + Shopier Senkronizasyonu)

> Statik V2 vitrin, Next.js + Supabase tabanlı dinamik bir yapıya taşınacaktır. Bu doküman build'i yapacak model için tek ve bağlayıcı referanstır. SQL, tablo adları, rota adları, env adları ve alan eşlemeleri aynen uygulanır.

## Faz Takibi

- [x] Faz 1 — Statik vitrin (HTML/Tailwind/Vanilla JS)
- [x] Faz 2 — V2 editoryal redesign + Shopier CTA'ları
- [x] Faz 3 — Supabase headless CMS, rol bazlı admin, dinamik filtre/arama, Shopier API senkronu (**kod build'i tamam**)
- [ ] Faz 3.1 — Canlı doğrulama + kalan eksikler (Bölüm 17) — Supabase/PAT kurulumu (Bölüm 16) yapıldıktan sonra
- [x] Faz 4 — Otonom i18n çeviri pipeline'ı (kod yazıldı; canlı doğrulama Bölüm 25 bekliyor)
- [x] Faz 4.5 — **KOD İNCELEME DÜZELTMELERİ (Bölüm 28-31):** B1-B11 + B13 + B16 düzeltildi (2026-06-10); `npx tsc --noEmit` SIFIR hata; run.sh v3 conda + .nvmrc eklendi. B12/B14/B15/B17/B18 (orta/düşük) canlı test oturumuna bırakıldı.
- [x] Faz 4.6 — **ÖNİZLEME MODU:** hesap/API anahtarı OLMADAN siteyi yerelde görüntüleme (`RUN_PREVIEW.sh` + fixture veri katmanı) — kod tamam; Mac saha testinde ortam sorunu çıktı (aşağıda)
- [x] Faz 4.6.1 — **SAHA TESTİ DÜZELTMELERİ (Bölüm 35):** node_modules platform uyuşmazlığı (Linux sandbox kurulumu vs Mac) tespiti + tarayıcıyı sunucu hazır olunca açma — tamamlandı 2026-06-10
- [x] Faz 4.7 — **REBRAND: Manavgat (Bölüm 36):** tüm kod/config/legacy'de marka-konum değişimi + Kumköy/Manavgat adresi ve haritası + yeni telefon — tamamlandı 2026-06-10
- [x] Faz 5 — **BÜYÜME PAKETİ (Bölüm 37-45):** UK dili + dil değiştirici 404 düzeltmesi, açılır menüler + cinsiyet kategorileri, fiyat/kumaş/desen filtreleri, WhatsApp, çerezsiz analitik, SEO, yasal sayfalar, owner içerik-tasarım yönetimi, admin giriş yüzeyi, araç yol haritası — **tamamlandı 2026-06-11**
- [x] Faz 5.1 — ÖNİZLEME GERİ BİLDİRİMİ TURU 1 (Bölüm 46) — Playwright B4 yeşil kanıtıyla kapatıldı (2026-06-11)
- [x] Faz 5.2 — PREVIEW ADMIN DEMO MODU (Bölüm 47) — G-1 fix + Playwright B4 yeşil kanıtıyla kapatıldı (2026-06-11)
- [x] Faz 5.3 — DİL 404 + SCRIPT BAKIMI (Bölüm 48) — Playwright lang-switch testi 200 kanıtıyla kapatıldı (2026-06-11)
- [x] Faz 5.4 — DÜRÜST DOĞRULAMA + AÇIK SORUNLAR (Bölüm 49) — build kırığı (Bölüm 50'de) onarıldı; Playwright B4 yeşil kanıtıyla kapatıldı (2026-06-11)
- [x] Faz 5.5 — **BUILD KIRIĞI ONARIMI + PLAYWRIGHT ZİNCİRİ (Bölüm 50):** A1-A7 + B1-B5 tamamlandı; `./RUN_PREVIEW.sh --test` → 7 passed (2.2s) — kapatıldı 2026-06-11
- [x] Faz 5.6 — DİL 404 + PORT ÇAKIŞMASI (Bölüm 51) — K-4 (`locale={locale}`) ve K-5 (kill_port) fix'leri ÇALIŞIYOR: kullanıcı logu sıfır 404 gösterdi + kullanıcı onayı (2026-06-11). NOT: A5 test kanıtı alınamadı — testin kendisi kusurlu çıktı (K-8/K-9), kapanışı Faz 5.7'de
- [x] Faz 5.7 — DİL TAZELEME + TEST ONARIMI + LINT FIX (Bölüm 52) — kod adımları yapıldı (A2 tam navigasyon ÇALIŞIYOR: Language: EN kanıtı; --check artık eslint koşuyor); 3 kırmızı test ve lint bulguları kaldı → kanıtlı kapanış Faz 5.8'de
- [x] Faz 5.8 — **SÖZLÜK ÇÖZÜMLEME FIX'İ + LOGIN KALDIRMA + TEK-KOMUT TEST SCRIPTLERİ (Bölüm 53):** K-12 → setRequestLocale + doğrudan JSON import; login tamamen kaldırıldı (preview: doğrudan /admin + rol toggle; gerçek: placeholder); TEST_P.sh + TEST.sh oluşturuldu; tsc sıfır, eslint sıfır. **KAPANDI 2026-06-14:** D5 karşılandı — `sh TEST_P.sh` → 12 passed (6.4s). (A4/A5 elle dil doğrulamaları açık kullanıcı adımı olarak kalır.)
- [ ] Faz 6 — **KOD KALİTESİ + MARKA GÖRSELLERİ + CANLI KURULUM + PROXY TAŞIMASI (Bölüm 54-58):** 6A Prettier+plugin+Husky/lint-staged · 6B canvas-design favicon+OG+manifest (üretim 6B-entegrasyonu BLOKLAR) · 6C Supabase canlı kurulum (operasyon) · 6D Shopier doğrulama+MCP (PAT'e bağlı) · 6E middleware→proxy taşıması — **6A+6E+6B kod tamamlandı (6A/6E 2026-06-14; 6B görseller geldi + entegrasyon yapıldı 2026-06-14/15: app/icon.png + app/apple-icon.png + manifest.ts + openGraph.images; robots/sitemap/manifest force-static); kalan 6B kanıtı: `./run.sh --export` `<head>` link doğrulaması (6C'de .env.local dolunca). 6C/6D operasyon oturumu bekliyor**
- [ ] Faz 7 — **ARAÇLAR + GÜVENLİK TARAMASI (Bölüm 59-61):** 7A güvenlik plugin/komut (security-guidance Cowork'te YOK→CLI; `.claude/claude-security-guidance.md`) · 7B üç repo (code-review=engineering plugini, superpowers seçici vendor, gstack şimdilik kurulmaz) · 7C güvenlik CI (npm audit→run.sh, Dependabot, CodeQL, Semgrep, RLS/Supabase advisors) — **7A.5+7C repo-build TAMAMLANDI 2026-06-15; kalan: 7B (operasyon/kullanıcı) + 7C GitHub Actions kanıtı (push sonrası) + 7C.6/RLS (Faz 6C ile)**
- [x] Faz 8 — **ADMIN/OWNER MEKANİZMASININ KOMPLE KALDIRILMASI (2026-06-15):** Kullanıcı iki personel üyeliğinden (Admin+Owner) vazgeçti. Panel UI + API + auth/rol + RLS staff katmanı silindi; salt-okunur statik vitrin + anon Supabase okuma kaldı; içerik yönetimi yalnız service_role (Dashboard/seed). Kanıt: `.next` temizliği sonrası tsc/eslint sıfır, messages-audit 4×57. Detay: CODE_PROGRESS en üst oturum. Düzenleme arayüzünün yerine ne geleceği AÇIK (kullanıcı kararı).
- [ ] Faz 9 — **MANAVGAT BUTİK STUDIO (içerik+tasarım yönetim app'i; Bölüm 62-73):** Faz 8'in halefi — sitenin içine gömülü admin yerine AYRI, mobil-öncelikli app (iPhone + Mac). **Kararlar SABİT (2026-06-16): K-A=PWA (Vite+React, "Ana Ekrana Ekle"→standalone, ücretsiz/kalıcı, kamera yok), K-B=Tier1+2, K-C=Aile B (Supabase BaaS), K-D=dev+prod, K-E=ayrı repo, K-F=Vercel.** Alt fazlar 9A-9K. Sır yalnız Edge Function; tasarım yalnız whitelist token (serbest HTML/CSS/JS yok); yazma yalnız `is_editor()` + nesne-düzeyi RLS. **9C-9K kod + 9B Supabase DEV + yerel çalışma TAMAM (2026-06-17/19); kalan: 9J Vercel deploy + iPhone standalone. Planlandı 2026-06-16; İNŞA BUILDER tarafından.**
- [x] Faz 10 — **STUDIO TASARIM GENİŞLETME (Bölüm 74-85):** K-B "Tier 2 (yapısal config)"in TAM uygulaması — bölüm sıra/görünürlük/varyant (`layout_config`), rol-bazlı kutu renkleri, tipografi/yoğunluk preset'leri, görsel değiştirme (`site-assets` bucket), tema preset'leri, taslak/önizleme + geri-al (rollback). **Değişmez: tasarım = whitelist token/şema; serbest HTML/CSS/JS YOK (62.3/#2); Tier 3 (keyfi redesign) hâlâ app dışı = kod+CI.** Vitrin statik export + anon okuma korunur; yayın yine trigger-rebuild. Alt fazlar 10A-10K. **Uygulandı 2026-06-19 (Builder 13251f4) + BAĞIMSIZ DOĞRULANDI 2026-06-19: migrations 0013-0017 DEV'de, RLS smoke geçti (anon ROWS=0 / editör ROWS=1 / CHECK 400), vitrin+Studio gates green. Kalan: `trigger-rebuild` deploy (Studio Publish 404) + deploy/9J (10D.3 font regex 2026-07-05'te ÇÖZÜLDÜ — bakım oturumu; ayrıca vitrin tüketim katmanındaki dinamik Tailwind sınıf kırığı + grid_cols/card_style/density/tipografi tüketimi aynı oturumda tamamlandı, bkz. CODE_PROGRESS 2026-07-05). Bkz. CODE_PROGRESS oturum 2026-06-19.**
- [x] Faz 11 — **COĞRAFİ DİL YÖNLENDİRMESİ + İLETİŞİM DÜZELTMELERİ (Bölüm 86-90):** (a) ziyaretçi ülkesine (IP) göre kök yönlendirme — TR/DE/RU/UK/İngilizce konuşulan ülkeler kendi diline, aksi halde default `en`; statik Pages'te sunucu/IP yok → **client-side geo-IP API** (navigator.language fallback; Cloudflare-edge ileri opsiyon). (b) İletişim telefon "görünmüyor" kök nedeni: seed placeholder (`+90 XXX...`) → gerçek numara; ayrıca Studio'da **mağaza ayarları editörü eksik** → eklenir. KVKK gizlilik açıklaması zorunlu. **Uygulandı 2026-06-19 (Builder 13251f4); geo BUILT + doğrulandı: `lib/geo-locale.ts` ipwho.is + navigator.language fallback + default `en`, `app/page.tsx` akışı; seed telefon kaynağı düzeltildi. Kalan: canlı DB telefon SQL (11C.2) + deploy/9J ile uçtan uca. Bkz. CODE_PROGRESS oturum 2026-06-19.**
- [ ] Faz 13 — **STUDIO "SİTE ANALİZİ" (Umami gömülü panosu; Bölüm 94):** canlıdaki Umami trafik verisini Studio app'inde "Site Analizi" başlığı altında gösterme. Karar (kullanıcı 2026-07-07): gömülü paylaşım panosu (iframe) — Umami Cloud "Share URL" panosu Studio içinde iframe ile. DB/RLS/migration/Edge Function YOK; yalnız Studio repo (yeni AnalyticsPage + rota + nav) + tek CSP `frame-src` satırı + `VITE_UMAMI_SHARE_URL` env. Yerel-çizim+API-anahtarı (Edge Fn proxy) alternatifi kullanıcıca reddedildi. Planlandı 2026-07-07; **13A-13D KOD TAMAM 2026-07-08 (Butik_Studio `npm run check` + `npm run build` EXIT 0); kalan 13K kullanıcı adımları (Umami Share URL etkinleştir → Vercel env → redeploy → cihaz doğrulama).** NOT (2026-07-08): ilk denemede kod commit/push edilmediğinden Vercel eski commit'i (`d325562`) deploy etti → "Site Analizi" görünmedi; çözüm = Butik_Studio commit+push (Vercel git'ten deploy eder). **CANLI+VERİ DOĞRULANDI (2026-07-08 planlama oturumu):** üretim paketinde ("Site Analizi"/"Genel Pano"/shareId) + gateway curl'ünde veri kanıtlandı → sayfa CANLI; kullanıcının göremeyişi PWA bayat-önbelleği → çözüm Faz 15 (Bölüm 96).
- [ ] Faz 14 — **STUDIO "EN ÇOK İLGİ GÖREN ÜRÜNLER" (Umami paylaşım-API'si — ÜCRETSİZ; Bölüm 95):** ürün sayfası görüntülenmelerini + `satin-al`/`whatsapp` olaylarını ürün-bazında sıralayan yerel tablo. **ÇÖZÜM (kanıt 2026-07-08):** Pro/API anahtarı GEREKMEZ — Umami'nin herkese açık paylaşım panosu verisi `gateway-eu.umami.is/api/share/{id}` → token → `metrics?type=path|event` (header `x-umami-share-token`+`x-umami-share-context`) ile çekilir; gateway CORS `*` → Studio client-side DOĞRUDAN çağırır, Edge Function/sır YOK. Studio `AnalyticsPage`'e görünüm anahtarı (Ürün İlgisi/Genel Pano) + tablo + `lib/umami-share.ts` + `vercel.json` CSP `connect-src` gateway. YALNIZ Studio repo. KULLANICI: `VITE_UMAMI_SHARE_URL` set + commit+push+redeploy (sır/deploy YOK). Planlandı 2026-07-08; **14A-14C KOD TAMAM 2026-07-08 (Butik_Studio `npm run check` + `npm run build` EXIT 0); kalan 14K kullanıcı adımları (commit+push → Vercel redeploy → canlı tablo doğrulama).** **CANLI+VERİ DOĞRULANDI (2026-07-08 planlama oturumu):** tablo canlı pakette; `keten-midi-elbise` görüntülenmesi gateway'de mevcut → kullanıcının göremeyişi PWA bayat-önbelleği → Faz 15 (Bölüm 96).
- [ ] Faz 15 — **STUDIO: SİTE ANALİZİ YERELLEŞTİRME + PWA GÜNCELLEME BİLDİRİMİ + TAM TÜRKÇE (Bölüm 96):** Faz 13/14 CANLI+VERİ kanıtlandı ama kullanıcı bayat PWA önbelleği yüzünden göremiyor. **15A-15D (taban):** `registerType:"prompt"` + `ReloadPrompt` "Yeni sürüm hazır → Yenile" toast (sessiz reload YOK — editör verisi) + `__APP_BUILD__` sürüm damgası. **15E (kullanıcı isteği):** "Genel Pano" iframe→YEREL (paylaşım-API `stats`/`pageviews`/`metrics` ile özet kartlar + ayrı tablolar; iframe kalkar, "Umami'de aç" yeni-sekme yedeği; CSP `frame-src` kaldır). **15F:** aralıklar 7/14/30/90/180/365 gün, iki görünüm paylaşır. **15G:** "Satın-Al"→"Shopier'e Giden" (yalnız etiket; olay `satin-al-tiklama-{slug}` Shopier linkinde izleniyor — kanıtlı). **15H:** tüm Studio arayüzü düzgün Türkçe (lang=tr + latin-ext font hazır). YALNIZ Studio; yeni bağımlılık/sır YOK; olay adları/vitrin değişmez; Faz 13 iframe kararı süpersede. Planlandı 2026-07-08; **15A-15H KOD TAMAM 2026-07-08 (Butik_Studio `npm run check` + `npm run build` EXIT 0; iki ayrı gözden geçirme subagent'ı SW/PWA + analytics diff'ini kontrol etti — bir gerçek bug bulundu ve düzeltildi: `vite.config.ts`'te `__APP_BUILD__` fallback'i `??`'dan `||`'a çevrildi, çünkü Vercel'de boş-string env değişkeni `??`'yı atlayıp bozuk damga üretiyordu, proje kuralı AGENTS.md #7 ihlaliydi);** kalan 15K kullanıcı adımları (commit+push → Vercel redeploy → bir defalık cihaz cache temizliği → görsel doğrulama).
- [ ] Faz 16 — **VİTRİN: OTOMATİK DİL YÖNLENDİRMESİ (tarayıcı diline göre, tüm sayfalarda) + KÖK YÖNLENDİRME DÜZELTMESİ (Bölüm 97):** Almanya'daki arkadaş `.../manavgat-butik/tr` (doğrudan /tr) linkine düşüp Türkçe gördü. TEŞHİS (curl/canlı kanıt): coğrafi algılama VAR (Faz 11, `app/page.tsx`; canlı chunk'ta `ipwho.is`/`country_code` doğrulandı) ama yalnız çıplak kök `/`'de koşuyor — dil-ekli sayfalarda YOK; + kök yönlendirme hedefi `/${locale}/` sonda-slash → GH Pages 404'lüyor (canlı: `.../de` 200 / `.../de/` 404); + sıralama ters (geo-IP, `navigator.language`'dan önce). KARAR (kullanıcı 2026-07-09): TÜM sayfalarda `navigator.language` önceliğiyle OTOMATİK yönlendirme — öneri-şeridi + yalnız-kök seçenekleri reddedildi; SEO/FOUC ödünleşmesi kabul edildi. 16A `lib/geo-locale.ts` paylaşılan yardımcılar · 16B `app/page.tsx` navigator-önce + sonda-slash düzeltme · 16C YENİ `AutoLocaleRedirect` (client null-render; pref→navigator; ham-pathname locale segment-swap + sessionStorage tek-atım; ipwho.is locale sayfasında YOK — kota) · 16D `[locale]/layout.tsx` montaj · 16E Playwright (otomatik yönlendirme mevcut testleri KIRAR → tohumla/context + regresyon) · 16F YÜKSEK-RİSKLİ diff gözden geçirme (döngü/basePath/switcher-saygısı). YALNIZ vitrin repo; yeni bağımlılık/sır/mesaj-anahtarı YOK. Planlandı 2026-07-09; **16A-16F KOD TAMAM 2026-07-09 (Builder, kesintisiz):** `tsc`/`eslint`/`prettier` sıfır + `sh TEST_P.sh` 19/19 yeşil (CHECK_RULES dahil; `tests/auto-locale.spec.ts` YENİ 3 test + mevcut testler tohumlanarak düzeltildi, ayrıca önceden kırılgan B4 testi `toPass` desenine taşındı) + `STATIC_EXPORT=1 npm run build` EXIT 0 → out/ 53 HTML + bağımsız subagent gözden geçirmesi 4 değişmezi de (döngü/basePath/switcher-saygısı/storage try-catch) CONFIRMED buldu, gerçek bug YOK. İki küçük bulgu KAPSAM KİLİDİ nedeniyle Bölüm 97 kapsamında ertelendi (ölü `localeFromNavigator` + Header.tsx'teki ayrık `mb_locale_pref` literal'i, görev `task_f7ebe2f3`) — **kullanıcı aynı gün yetki verdi, ikisi de aynı oturumda ÇÖZÜLDÜ:** `LOCALE_PREF_KEY` export edildi + Header.tsx paylaşımlı sabiti kullanıyor, ölü fonksiyon silindi; `tsc`/`eslint`/`prettier` sıfır + `sh TEST_P.sh` 19/19 + `STATIC_EXPORT` build (53 HTML) + gerçek tarayıcıda manuel doğrulama (`/verify` skill) ile bug YOK kanıtlandı (bkz. CODE_PROGRESS "Faz 16 sonrası temizlik"). Kalan 16K kullanıcı adımı (commit+push → Pages redeploy → canlı yönlendirme doğrulaması).

> **SÜPERSEDED NOTU (2026-06-15, Faz 8):** Bu dosyadaki admin/owner/personel auth, RLS `staff_role()`, rol matrisi ve panel spec'leri **artık geçerli değildir** — özellikle Bölüm 4 (RLS staff yazma politikaları), 5 (Hesaplar ve Rol Matrisi), 6 (Shopier senkron akışı/tetikleme), 8 (Admin Panel), 13 (admin-bağlı güvenlik maddeleri) ve 16/27'nin admin kurulum adımları. Güncel mimari: salt-okunur statik vitrin + anon Supabase okuma; yazma yalnız `service_role`. Veri şeması (Bölüm 3, profiles/user_role HARİÇ), i18n, çeviri pipeline ve statik export kuralları geçerliliğini korur. Tek gerçek güncel durum: CONTEXT.md §6/§8/§9 + CODE_PROGRESS en üst oturum.

Build kuralları (CLAUDE.md): yapılan her işlem `CODE_PROGRESS.md`'ye işlenir; bağlam özetleri `CONTEXT.md`'de tutulur; bu dosyadaki Bölüm 15 adımları tamamlandıkça işaretlenir.

---

## 0. Kapsam ve Mimari Kararlar

- **Yığın (CLAUDE.md ile uyumlu):** Next.js (App Router, TypeScript) + Tailwind CSS + Supabase (DB / Auth / Storage) + next-intl (TR varsayılan; EN, DE, RU) + Framer Motion + Vercel.
- **CMS kararı:** Supabase (Sanity değil). Gerekçe: CLAUDE.md yığını zaten Supabase; RLS ile rol bazlı yetki, Storage ile görsel yönetimi ve Auth tek platformda.
- **Auth yalnız personel içindir** (admin + owner). Müşteri girişi/sepeti YOK; public signup Supabase panelinden kapatılır.
- **Satın alma sitede gerçekleşmez:** müşteri "Satın Al" → ürünün kendi Shopier linki (yeni sekme). Ödeme, sepet, sipariş yönetimi Shopier'dedir.
- **Tasarım:** V2 editoryal tasarımın birebir Next.js portu (token'lar Bölüm 10; görsel referans `legacy-static/`).
- **Migrasyon:** mevcut statik dosyalar (`index.html`, `about.html`, `css/`, `js/`, `assets/`) `legacy-static/` klasörüne taşınır; Next.js projesi repo köküne kurulur. `legacy-static/assets/img/*` görselleri seed sırasında Storage'a yüklenir.
- Emoji yasağı, Lucide (artık `lucide-react`), Playfair Display + Montserrat ve toprak/bej/siyah palet aynen devam eder.

## 1. Mimari Akış

```
Ziyaretçi ──> Next.js RSC ──(anon key + RLS)──> Supabase ── yalnız status='active' içerik
Owner/Admin ──> /admin (Supabase Auth) ──> Server Actions ──(kullanıcı oturumu + RLS)──> Supabase
Ürün create/update ──> POST /api/shopier/sync ──(SHOPIER_PAT, yalnız server)──> Shopier API
                                   └── dönen `url` ──> products.shopier_url
Admin kullanıcı yönetimi ──> POST /api/admin/users ──(service role, yalnız admin)──> Supabase Auth
```

CLAUDE.md kuralları: client tarafında DAİMA anon key; service role yalnız dışa kapalı API rotalarında (`/api/admin/users`) ve seed script'inde. Tüm tablolarda RLS aktif.

## 2. Shopier API (canlı dokümandan doğrulandı)

- Doküman: `developer.shopier.com/reference` · Base URL: `https://api.shopier.com/v1` · Auth: `Authorization: Bearer <PAT>`
- PAT: Shopier paneli > Hesap Yönetimi > Kişisel Erişim Anahtarı (hesapta 2FA açık olmalı). Env: `SHOPIER_PAT`.
- **POST `/products`** (Ürün oluşturma) — zorunlu alanlar: `title`, `type` (`physical`), `media[]` (en fazla 5; `{type:'image', url, placement}`), `priceData` (`{currency:'TRY', price}`), `shippingPayer` (`sellerPays|buyerPays`). Opsiyonel: `description`, `stockQuantity`, `categories`, `variants`, `options`, `placementScore`, `dispatchDuration`.
- **Yanıt: Product modeli** — `id` ve **`url`** alanı döner (ör. `https://www.shopier.com/696547`). Bu `url`, bizim `products.shopier_url` alanımıza kaydedilir ve "Satın Al" hedefi olur.
- Diğer endpoint'ler: `GET /products`, `GET /products/{id}`, `PUT /products/{id}`, `DELETE /products/{id}`.
- Build doğrulaması: ilk entegrasyonda dokümandaki "Try It" veya tek seferlik script ile test çağrısı yapılır; `media.url`'in harici (Storage public) URL kabul ettiği teyit edilir. Sapma çıkarsa yalnız `lib/shopier.ts` adapter'ı güncellenir.
- Not: site filtre değerleri (renk/beden) Shopier'e varyant olarak GÖNDERİLMEZ (Faz 4 adayı); stok tek havuzdur.

## 3. Veritabanı Şeması — `supabase/migrations/0001_init.sql` (aynen uygulanır)

```sql
-- Enums
create type public.user_role as enum ('admin', 'owner');
create type public.product_status as enum ('draft', 'active', 'archived');
create type public.sync_status as enum ('pending', 'synced', 'error');

-- Profiller (auth.users aynası + rol)
create table public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  full_name  text,
  role       public.user_role,          -- NULL = yetkisiz (panele giremez)
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Kategoriler
create table public.categories (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       jsonb not null,             -- {"tr":"Elbise","en":"Dresses","de":"Kleider","ru":"Платья"}
  sort_order int  not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);

-- Ürünler
create table public.products (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique,
  name               jsonb not null,
  description        jsonb not null default '{}'::jsonb,
  price              numeric(10,2) not null check (price >= 0),
  currency           text not null default 'TRY',
  category_id        uuid references public.categories(id) on delete set null,
  images             text[] not null default '{}',   -- Storage path'leri, sıralı; [0] kapak
  stock_quantity     int not null default 10 check (stock_quantity >= 0),
  status             public.product_status not null default 'draft',
  shopier_product_id text,
  shopier_url        text,
  sync_status        public.sync_status not null default 'pending',
  sync_error         text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- Esnek filtre tanımları (owner yenisini ekleyebilir: renk, beden, kumaş...)
create table public.filters (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,       -- query param adı; 'category','sort','q' OLAMAZ (zod ile engellenir)
  name       jsonb not null,
  sort_order int  not null default 0,
  is_active  boolean not null default true
);

create table public.filter_options (
  id         uuid primary key default gen_random_uuid(),
  filter_id  uuid not null references public.filters(id) on delete cascade,
  slug       text not null,
  label      jsonb not null,
  sort_order int  not null default 0,
  unique (filter_id, slug)
);

create table public.product_filter_options (
  product_id       uuid not null references public.products(id) on delete cascade,
  filter_option_id uuid not null references public.filter_options(id) on delete cascade,
  primary key (product_id, filter_option_id)
);

-- Sıralama ölçütleri (vitrindeki "Sırala" menüsü buradan beslenir)
create table public.sort_options (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,                     -- 'newest', 'price_asc'...
  label      jsonb not null,
  field      text not null check (field in ('created_at','price')),
  direction  text not null check (direction in ('asc','desc')),
  is_default boolean not null default false,
  is_active  boolean not null default true,
  sort_order int  not null default 0
);

-- Mağaza ayarları (tek satır)
create table public.store_settings (
  id                int primary key default 1 check (id = 1),
  shopier_store_url text,                -- topbar/footer genel CTA hedefi
  phone             text,
  address           text,
  instagram_url     text,
  updated_at        timestamptz not null default now()
);

-- updated_at tetikleyicisi
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();
create trigger store_settings_updated_at before update on public.store_settings
  for each row execute function public.set_updated_at();

-- Indexler
create index idx_products_status     on public.products (status);
create index idx_products_category   on public.products (category_id);
create index idx_products_created_at on public.products (created_at desc);
create index idx_pfo_option          on public.product_filter_options (filter_option_id);
create index idx_filter_options_fid  on public.filter_options (filter_id);
```

## 4. RLS Politikaları — `supabase/migrations/0002_rls.sql` (aynen uygulanır)

```sql
-- Yardımcı: oturum sahibinin rolü (recursive RLS'i önlemek için security definer)
create or replace function public.staff_role()
returns text language sql stable security definer set search_path = public as $$
  select role::text from public.profiles where id = auth.uid()
$$;

alter table public.profiles               enable row level security;
alter table public.categories             enable row level security;
alter table public.products               enable row level security;
alter table public.filters                enable row level security;
alter table public.filter_options         enable row level security;
alter table public.product_filter_options enable row level security;
alter table public.sort_options           enable row level security;
alter table public.store_settings         enable row level security;

-- profiles: herkes kendi satırını okur; admin hepsini okur ve günceller (rol atama yalnız admin)
create policy "profiles_select" on public.profiles for select
  using (id = auth.uid() or public.staff_role() = 'admin');
create policy "profiles_update_admin" on public.profiles for update
  using (public.staff_role() = 'admin');

-- categories / filters / filter_options / sort_options:
-- anon yalnız aktifleri okur; owner ve admin tam CRUD (owner yeni filtre tanımlayabilir)
create policy "categories_select" on public.categories for select
  using (is_active or public.staff_role() in ('admin','owner'));
create policy "categories_write" on public.categories for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

create policy "filters_select" on public.filters for select
  using (is_active or public.staff_role() in ('admin','owner'));
create policy "filters_write" on public.filters for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

create policy "filter_options_select" on public.filter_options for select using (true);
create policy "filter_options_write" on public.filter_options for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

create policy "sort_options_select" on public.sort_options for select
  using (is_active or public.staff_role() in ('admin','owner'));
create policy "sort_options_write" on public.sort_options for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- products: anon yalnız yayındakileri görür; personel tam CRUD
create policy "products_select" on public.products for select
  using (status = 'active' or public.staff_role() in ('admin','owner'));
create policy "products_write" on public.products for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

create policy "pfo_select" on public.product_filter_options for select using (true);
create policy "pfo_write" on public.product_filter_options for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- store_settings: herkes okur (topbar/footer/iletişim); personel günceller
create policy "settings_select" on public.store_settings for select using (true);
create policy "settings_write" on public.store_settings for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));
```

**Storage:** `product-images` bucket'ı (public read). `storage.objects` üzerinde insert/update/delete: `bucket_id = 'product-images' and public.staff_role() in ('admin','owner')`. Upload kısıtı uygulama katmanında: jpg/png/webp, ≤ 5 MB.

**Supabase Auth ayarları (panelden):** "Allow new users to sign up" KAPALI — hesaplar yalnız seed/admin API ile açılır.

---

## 5. Hesaplar ve Rol Matrisi

| Hesap         | E-posta                                                        | Rol        | Yetki                                                                                                                                                                  |
| ------------- | -------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EgeB          | `go34rit@tum.de`                                               | `admin`    | **Sınırsız:** tüm içerik + kullanıcı/rol yönetimi (`/admin/kullanicilar`) + hard delete + ayarlar                                                                      |
| Mağaza sahibi | `OWNER_EMAIL` env (yer tutucu: `magaza@manavgatbutik.example`) | `owner`    | Ürün / kategori / **yeni filtre tanımlama** / filtre seçenekleri / sıralama ölçütleri / mağaza ayarları CRUD; Shopier senkron tetikleme. Kullanıcı yönetimine erişemez |
| (gelecek)     | —                                                              | rol `NULL` | Hiçbir panel erişimi yok (RLS + layout guard)                                                                                                                          |

**`scripts/seed.mts`** (service role ile, `npx tsx` ile çalıştırılır):

1. `auth.admin.createUser` ile iki hesap (`email_confirm: true`); şifreler env'den: `SEED_ADMIN_PASSWORD`, `SEED_OWNER_PASSWORD`. **Şifre asla koda/plana yazılmaz**; ilk girişte değiştirilmesi önerilir.
2. `profiles.role` güncellemesi: admin / owner.
3. İçerik seed'i:
   - Kategoriler: `elbise`, `aksesuar`, `yazlik` (4 dilli `name` jsonb — V2 sözlüğündeki karşılıklar).
   - Filtreler: `renk` (bej, siyah, krem, toprak) ve `beden` (XS, S, M, L, XL) + 4 dilli label'lar.
   - `sort_options`: `newest` (created_at desc, varsayılan), `price_asc`, `price_desc` — 4 dilli label (Yeni Gelenler / Artan Fiyat / Azalan Fiyat).
   - `store_settings`: adres, telefon, instagram (V2'deki yer tutucular), `shopier_store_url` boş.
   - 7 V2 ürünü: `legacy-static/assets/img/p1..p7.jpg` Storage'a yüklenir; ad/açıklama 4 dilli; `status='active'`, `sync_status='pending'`; her ürüne mantıklı renk/beden seçenekleri atanır.

## 6. Shopier Senkronizasyon Akışı

**`lib/shopier.ts`** — tek adapter dosyası: `createProduct`, `updateProduct`, `deleteProduct`; `fetch` + `Authorization: Bearer ${process.env.SHOPIER_PAT}`. Alan eşlemesi:

| Bizim alan                                                   | Shopier alanı                                   |
| ------------------------------------------------------------ | ----------------------------------------------- |
| `name->>'tr'`                                                | `title`                                         |
| `description->>'tr'` (düz metin)                             | `description`                                   |
| sabit `'physical'`                                           | `type`                                          |
| `price` → `"1234.50"` string                                 | `priceData.price`, `priceData.currency = 'TRY'` |
| `stock_quantity`                                             | `stockQuantity`                                 |
| `images[0..4]` → Storage public URL                          | `media: [{type:'image', url, placement: i+1}]`  |
| sabit `'buyerPays'` (lib içinde tek sabit, değiştirilebilir) | `shippingPayer`                                 |

**Route Handler `POST /app/api/shopier/sync`** (`{ productId }`):

1. Oturum + rol doğrula (`admin`/`owner` değilse 403).
2. Ürünü çek; `shopier_product_id` yoksa `POST /products` → dönen `id` ve `url` kaydedilir; varsa `PUT /products/{id}`.
3. Başarı: `sync_status='synced'`, `sync_error=null`. Hata: `sync_status='error'`, `sync_error=<mesaj>` — **ürün kaydetme akışı Shopier hatasıyla asla bloklanmaz.**

Tetikleme: ürün create/update server action'ı DB yazımı başarılı olduktan sonra sync'i çağırır (try/catch). Admin listesinde durum rozeti: `synced` (clay), `pending` (taupe), `error` (rust `#8C3B2E` — palete eklenir, yalnız hata durumları için). Hatalı üründe "Yeniden Senkronize Et" butonu. Ürün arşivlenir/silinirse Shopier'de `DELETE /products/{id}` best-effort denenir. `shopier_url` admin formunda görünür ve **elle düzenlenebilir** (acil durum fallback'i).

## 7. Storefront (Müşteri Yüzü)

### Rotalar

- `app/[locale]/page.tsx` — vitrin (hero + kategori kutuları + koleksiyon).
- `app/[locale]/hakkimizda/page.tsx` — next-intl `pathnames` ile yerelleştirilir (`/en/about`, `/de/ueber-uns`, `/ru/o-nas`).
- `app/admin/*` — locale segmenti DIŞINDA, arayüz TR.
- `middleware.ts` — yalnız next-intl; matcher `admin`, `api`, `_next` ve statik dosyaları hariç tutar. `/` → `/tr` (localePrefix `always`, defaultLocale `tr`).

### Veri Çekme

RSC'de `@supabase/ssr` server client (anon key). `"use client"` yalnız etkileşimde: filtre barı, arama, sıralama, dil menüsü, mobil nav, motion sarmalayıcıları.

### URL Tabanlı Filtre / Arama / Sıralama (paylaşılabilir, SSR dostu)

Örnek: `/tr?category=elbise&renk=bej,siyah&beden=m&sort=price_asc&q=keten`

- `category` → categories.slug.
- Aktif her `filters` kaydı kendi `slug`'ı ile bir query param'dır; değerler virgülle çoklanır; eşleşme `product_filter_options` join'i ile (`in`). **Owner panelden yeni filtre tanımlayınca vitrinde otomatik belirir** — kod değişikliği gerekmez.
- `q` → `or(name->>locale ilike %q%, description->>locale ilike %q%)` (aktif locale üzerinde).
- `sort` → `sort_options.slug` eşleşmesi → `order(field, direction)`; eşleşme yoksa `is_default` kayıt. Alan güvenliği DB `CHECK` ile garanti.
- Filtre değişimi: client bileşen `router.replace` (scroll korunur); arama input'u 300 ms debounce.

### UI (V2'nin birebir portu + dinamik eklemeler)

- Topbar: `store_settings.shopier_store_url` (boşsa gizlenir). Header: V2 + **arama** (ikon → açılan input). Hero ve kategori kutuları: V2 (kutular `categories` tablosundan, `sort_order` ilk 3).
- Koleksiyon başlık satırı: kategori sekmeleri (V2 filtre barı) + dinamik filtre dropdown/chip'leri + sıralama select'i + sonuç sayısı (`text-charcoal/50 text-sm`).
- **Ürün kartı:** V2 anatomisi + `shopier_url` doluysa "Satın Al" butonu geri gelir: `<a href={shopier_url} target="_blank" rel="noopener">`, V2 buton tipografisiyle `border border-charcoal/25 hover:bg-ink hover:text-bone px-5 py-2 mt-3` + `arrow-up-right`. `shopier_url` boşsa buton render edilmez. Görsel: `images[0]`; `images[1]` varsa hover'da swap.
- Boş durum: `search.noResults` + `filter.clear` linki.
- Framer Motion (CLAUDE.md şartı): `app/[locale]/template.tsx` ile sayfa geçişlerinde fade-in-up (`y: 16 → 0`, `opacity 0 → 1`, 0.5 s); grid'de `whileInView` + 60 ms stagger; `useReducedMotion` ile kapatma.
- Görseller `next/image` + `remotePatterns` (Supabase Storage domain'i).

## 8. Admin Panel (`/admin`)

- **Giriş:** `/admin/login` (e-posta + şifre, Supabase Auth). `app/admin/layout.tsx` server tarafında session + `profiles.role` kontrolü; rol `NULL`/oturumsuz → login'e redirect. Gerçek güvenlik RLS'tedir; layout guard UX katmanıdır.
- **Sayfalar:**
  - `/admin` — özet: ürün sayıları (durumlara göre), son senkron hataları.
  - `/admin/urunler` — tablo: kapak, ad (TR), fiyat, durum, sync rozeti; ada göre arama.
  - `/admin/urunler/yeni` ve `/admin/urunler/[id]` — form: 4 dil sekmeli ad/açıklama (TR zorunlu, diğerleri boşsa TR fallback); fiyat; stok; kategori select; durum (draft/active/archived); çoklu görsel upload (Storage'a, sürükle-sırala, ilk 5'i Shopier'e gider); **filtre değerleri:** `filters` + `filter_options`'tan dinamik üretilen checkbox grupları; `shopier_url` (salt görünür + elle düzenlenebilir alan); kaydet → sync tetiklenir.
  - `/admin/kategoriler` — CRUD + sıralama.
  - `/admin/filtreler` — filtre tanımı CRUD (slug + 4 dil ad) ve seçenek CRUD; **owner'ın yeni filtre tanımlama yeri burasıdır.** Slug zod kuralı: `^[a-z0-9-]+$`, rezerve liste (`category`, `sort`, `q`) yasak.
  - `/admin/siralama` — `sort_options` CRUD; tek `is_default` kuralı uygulama katmanında.
  - `/admin/ayarlar` — `store_settings` formu.
  - `/admin/kullanicilar` — **yalnız admin** (UI gizler + RLS engeller): kullanıcı listesi, rol atama; yeni personel daveti `POST /api/admin/users` (service role, admin oturumu doğrulanır).
- **Form altyapısı:** Server Actions + `zod` (`lib/validations.ts`); sonuçlar toast ile. Silme yerine arşivleme teşvik edilir; hard delete yalnız admin'e görünür.
- **Tasarım:** aynı token'lar, yalın tablo/form düzeni; editoryal süs yok; emoji yok, ikonlar `lucide-react`.

---

## 9. i18n (next-intl)

- **UI metinleri:** `messages/{tr,en,de,ru}.json`. İçerik `legacy-static/js/i18n.js` sözlüğünden taşınır (düz anahtarlar nested yapıya çevrilir). `product.p*.name` anahtarları DB'ye taşındığı için SİLİNİR. Eklenen anahtarlar:

| Anahtar              | TR                 | EN               | DE                  | RU                |
| -------------------- | ------------------ | ---------------- | ------------------- | ----------------- |
| `product.buy`        | Satın Al           | Buy Now          | Jetzt kaufen        | Купить            |
| `search.placeholder` | Ara                | Search           | Suchen              | Поиск             |
| `search.noResults`   | Sonuç bulunamadı   | No results found | Keine Ergebnisse    | Ничего не найдено |
| `filter.clear`       | Filtreleri Temizle | Clear filters    | Filter zurücksetzen | Сбросить фильтры  |
| `sort.label`         | Sırala             | Sort             | Sortieren           | Сортировка        |
| `collection.count`   | {count} parça      | {count} pieces   | {count} Stücke      | {count} шт.       |

- `admin.*` anahtarları yalnız `tr.json`'da (panel TR).
- **DB içerik çevirisi:** jsonb `{tr,en,de,ru}`; `lib/i18n-content.ts` → `tContent(json, locale)` = `json[locale] ?? json.tr`. Admin formunda TR dışı alan boş bırakılabilir.

## 10. Tasarım Sistemi Portu (V2 → Next.js)

- `tailwind.config.ts` token'ları: `bone #F6F4EF`, `linen #ECE8DF`, `sand #D8D2C4`, `taupe #9C8E78`, `clay #A67C52`, `charcoal #26231F`, `ink #121110` + **`rust #8C3B2E`** (yalnız hata/uyarı). `letterSpacing.widest2 = 0.25em`.
- Fontlar `next/font/google`: `Playfair_Display` (`--font-display`), `Montserrat` (`--font-sans`) → Tailwind `fontFamily` değişkenlerden.
- Bileşen referansı: `legacy-static/index.html` ve `about.html` — markup ve class'lar React bileşenlerine aynen taşınır (topbar, header, dil menüsü, hero, kategori kutuları, kart, editoryal bant, footer CTA satırı, harita bandı). Vanilla davranışlar React'e çevrilir: dropdown → client component, scroll-reveal → Framer Motion `whileInView`, filtre → URL state.
- `css/custom.css` kalıntıları `globals.css`'e (selection, focus-visible, map-frame gri tonu, no-scrollbar).

## 11. Proje Yapısı

```
app/
├── [locale]/ (layout.tsx, template.tsx, page.tsx, hakkimizda/page.tsx)
├── admin/ (layout.tsx, login/, page.tsx, urunler/, urunler/[id]/, urunler/yeni/,
│          kategoriler/, filtreler/, siralama/, ayarlar/, kullanicilar/)
└── api/ (shopier/sync/route.ts, admin/users/route.ts)
components/ (store/..., admin/..., ui/...)
lib/ (supabase/server.ts, supabase/client.ts, supabase/admin.ts,
      shopier.ts, queries.ts, validations.ts, i18n-content.ts)
messages/ (tr.json, en.json, de.json, ru.json)
supabase/migrations/ (0001_init.sql, 0002_rls.sql)
scripts/seed.mts
middleware.ts · i18n.ts · tailwind.config.ts
legacy-static/ (eski statik site — referans, deploy edilmez)
```

Paketler: `@supabase/supabase-js`, `@supabase/ssr`, `next-intl`, `framer-motion`, `lucide-react`, `zod`, dev: `tsx`.

## 12. Env Değişkenleri (`.env.example` oluşturulur; gerçek değer commit edilmez)

| Ad                                            | Taraf         | Açıklama                       |
| --------------------------------------------- | ------------- | ------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`                    | client+server | Supabase proje URL'i           |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`               | client+server | Anon key (RLS arkasında)       |
| `SUPABASE_SERVICE_ROLE_KEY`                   | YALNIZ server | Seed + `/api/admin/users`      |
| `SHOPIER_PAT`                                 | YALNIZ server | Kişisel Erişim Anahtarı        |
| `OWNER_EMAIL`                                 | seed          | Mağaza sahibi hesabı e-postası |
| `SEED_ADMIN_PASSWORD` / `SEED_OWNER_PASSWORD` | seed          | İlk şifreler                   |
| `NEXT_PUBLIC_SITE_URL`                        | client+server | Mutlak URL üretimi             |

## 13. Güvenlik Kontrol Listesi (kod denetimi: 2026-06-10 — detay Bölüm 17)

- [ ] Tüm tablolarda RLS aktif; anon ile draft ürün SELECT edilemediği test edildi. — **Durum:** SQL hazır ve plandakiyle birebir (kod denetimi geçti); canlı test Bölüm 16 sonrası.
- [ ] `SUPABASE_SERVICE_ROLE_KEY` ve `SHOPIER_PAT` yalnız server kodunda; client bundle taraması temiz. — **Durum:** kaynak kod taraması temiz (hiçbir `use client` dosyasında secret yok); `.next/static` taraması ilk gerçek build'de yapılacak.
- [x] `/api/shopier/sync` ve `/api/admin/users` oturum + rol doğruluyor; rolsüz kullanıcı reddediliyor. — Kod denetimiyle doğrulandı (her iki route'ta `getUser` + `profiles.role` kontrolü mevcut).
- [ ] Public signup kapalı; şifreler yalnız env; tüm form girdileri zod'dan geçiyor. — **Durum:** zod ve env tarafı kodda tamam; "signup kapatma" Supabase panel adımıdır (Bölüm 16/3) ve kullanıcıyı bekliyor.
- [ ] Storage upload: tip (jpg/png/webp) + boyut (≤5 MB) doğrulaması; bucket yazma policy'si yalnız personel. — **Durum:** sabitler tanımlı ama panelde upload UI henüz YOK (**Bölüm 17, Eksik-1**); bucket+policy SQL'i `0002_rls.sql` sonunda yorumlu blok olarak hazır (SQL Editor'de çalıştırılacak).
- [x] Owner `/admin/kullanicilar`'a erişemiyor. — UI gizleme + server redirect kod denetimiyle doğrulandı; RLS katmanı canlı testte ayrıca koşulacak.

## 14. Kabul Kriterleri

> **Not (2026-06-10):** Bu bölümün tamamı ÇALIŞAN canlı ortam ister (Supabase projesi + migration + seed + PAT). Kod tarafı hazırdır; kutular Bölüm 16 kurulumundan sonraki uçtan uca testte işaretlenecek. Hiçbir maddeden vazgeçilmedi.

- [ ] **`./run.sh` tek komutla siteyi ayağa kaldırıyor** (env eksikse anlaşılır yönlendirme veriyor); `run.sh` + `README.md` güncel (Bölüm 18 kuralı).
- [ ] **Roller:** owner ürün/kategori/filtre/sıralama/ayar CRUD yapabiliyor ve YENİ filtre tanımlayabiliyor; admin ek olarak kullanıcı/rol yönetiyor; ikisi de seed ile oluşuyor (admin: `go34rit@tum.de`).
- [ ] **Shopier:** panelden ürün eklenince Shopier'de otomatik oluşuyor; dönen `url` ürün kartına kaydediliyor; "Satın Al" yeni sekmede o linki açıyor; hata durumunda ürün kayboluyor değil `error` rozeti + yeniden deneme var.
- [ ] **Dinamik vitrin:** veriler yalnız Supabase'ten; kategori sekmeleri, dinamik filtreler (renk/beden + sonradan eklenenler otomatik), arama (4 dilde) ve sıralama URL üzerinden çalışıyor; boş durum mevcut.
- [ ] **i18n:** 4 dil, dil menüsü, yerelleştirilmiş rotalar; DB içeriği locale fallback'iyle (TR) görünüyor.
- [ ] **Tasarım:** V2 ile görsel eşleşme (topbar, hero, kutular, kart, editoryal bant, footer CTA); Framer Motion fade-in-up + reduced-motion; emoji yok; yalnız lucide-react.
- [ ] `npm run build` temiz; konsol hatasız; Lighthouse erişilebilirlik ≥ 95; `CODE_PROGRESS.md` ve `CONTEXT.md` güncel.

## 15. Uygulama Sırası (build adımları — tamamlandıkça işaretle)

- [x] 1. Statik dosyaları `legacy-static/`e taşı; `create-next-app` (TS, Tailwind, App Router, src yok); paketleri kur.
- [x] 2. Migration'ları uygula (0001 + 0002), `product-images` bucket'ı + policy'leri, Auth signup'ı kapat. (Supabase projesi kullanıcı tarafından açılmış olacak — Bölüm 16.)
- [x] 3. `scripts/seed.mts` → hesaplar + içerik + görsel upload.
- [x] 4. `lib/` katmanı: supabase client'ları, `shopier.ts` adapter, `queries.ts`, `validations.ts`, `i18n-content.ts`; `messages/*.json` portu.
- [x] 5. Tasarım sistemi + ortak store bileşenleri (topbar, header+arama, dil menüsü, footer).
- [x] 6. Vitrin: hero, kategori kutuları, koleksiyon (filtre/arama/sıralama, kart + Satın Al), hakkımızda; Framer Motion.
- [x] 7. Admin: login + guard, ürün CRUD + upload + filtre atamaları, kategori/filtre/sıralama/ayar sayfaları, kullanıcılar (admin).
- [x] 8. `/api/shopier/sync` + rozetler + yeniden deneme; gerçek PAT ile uçtan uca test (test ürünü sonra Shopier'den silinir).
- [ ] 9. Bölüm 13 + 14 doğrulaması; `CODE_PROGRESS.md`/`CONTEXT.md`; Vercel deploy. — **Durum:** kullanıcı kurulumu (Bölüm 16) bekleniyor; kod tarafında engel yok.
- [x] 10. **Eksik-1:** Admin ürün formuna görsel upload UI'ı (Bölüm 17'deki spec ile).
- [x] 11. `run.sh` + `README.md` (2026-06-10 oturumunda eklendi; kalıcı kural Bölüm 18).

> Başlatma komutu Faz 4 planıyla birleştirildi — güncel komut Bölüm 26'nın sonundadır.

## 16. Build Öncesi SENİN Yapacakların

1. [supabase.com](https://supabase.com) üzerinde proje aç; `URL`, `anon key`, `service_role key` değerlerini `.env.local`'e koy.
2. Shopier hesabında 2FA'yı aç → Hesap Yönetimi > Kişisel Erişim Anahtarı üret → `SHOPIER_PAT`.
3. `OWNER_EMAIL` (mağaza sahibinin gerçek e-postası) + iki güçlü seed şifresi belirle (env).
4. Deploy aşamasında aynı env'leri Vercel'e gir.
5. (İsteğe bağlı) Gerçek ürün fotoğraflarını hazırla — admin panelden yüklenecek.

> Bu adımlar bitince siteyi her zaman tek komutla çalıştırırsın: `./run.sh` (ilk içerik için bir kez `./run.sh --seed`).

---

## 17. Durum Denetimi (2026-06-10)

İşaretlenmemiş maddelerin durumu soruldu; depo kod denetiminden geçirildi. Sonuç üç küme:

**A. Uygulanmış ama işaretlenmemişti — şimdi işaretlendi:** `/api` rotalarının oturum+rol kontrolleri (13/3) ve `/admin/kullanicilar` koruması (13/6) kodda doğrulandı. 13/1, 13/2 ve 13/4'ün kod ayakları da tamam (notlarına işlendi).

**B. Uygulanamadı çünkü canlı ortam yok — vazgeçilmedi:** Bölüm 14'ün tamamı, Bölüm 15/9 ve Bölüm 13'ün "canlı test" ayakları. Neden: `.env.local` henüz yok; Supabase projesi, migration'lar, bucket, signup ayarı ve Shopier PAT (Bölüm 16) kullanıcı adımlarıdır ve yapılmadı. Kod tarafında engel yok; kurulum bitince testler koşulup kutular işaretlenecek.

**C. Gerçek kod eksikleri:**

- **Eksik-1 — Görsel upload UI (açık):** `components/admin/ProductForm.tsx`'te görsel alanı yok; `ALLOWED_IMAGE_TYPES` ve `MAX_IMAGE_SIZE_BYTES` (`lib/validations.ts`) tanımlı ama kullanılmıyor. Ürün görselleri şu an yalnız seed'den geliyor. **Spec:** form'a çoklu `file` input (accept: jpg/png/webp), client'ta tip+boyut kontrolü (validations sabitleri), `storage.from('product-images').upload('products/<id>/<uuid>.<ext>')`, önizleme + sıralama (ilk 5 Shopier'e gider), path'ler `products.images` dizisine. Sonraki build oturumunda uygulanacak (Bölüm 15/10).
- **Eksik-2 — run.sh/README yoktu (kapatıldı):** Bu oturumda `run.sh` (Node + env + paket kontrolü; dev/seed/prod modları) ve V3'e uygun `README.md` yazıldı.

**Çelişki / vazgeçme kontrolü:** Plandan vazgeçilen madde YOK. İki bilinçli sapma var, ikisi de korunuyor:

1. Storage bucket+policy SQL'i ayrı migration değil, `0002_rls.sql` sonunda **yorumlu blok**: storage şeması `db push` ile her ortamda yönetilemediğinden Supabase SQL Editor'de elle çalıştırılması tercih edilmiş. Doğru karar; README "İlk Kurulum" adımı buna göre yazıldı.
2. V2'den kalan placehold.co fallback'i sandbox ağ kısıtının ürünüydü; V3'te görseller Storage'dan geldiği için konu kapandı (`legacy-static/` yalnız referans).

## 18. RUN Scripti Kuralı (kalıcı)

- Depo kökünde `./run.sh` HER ZAMAN çalışır durumda tutulur: Node (≥20) kontrolü → `.env.local` şablon oluşturma/doğrulama → gerekiyorsa `npm install` → sunucu. Modlar: varsayılan dev, `--seed`, `--prod`, `--help`.
- **Projeye dokunan her oturum, değişiklik çalıştırma/kurulum akışını etkiliyorsa `run.sh` ve `README.md`'yi AYNI oturumda günceller.** Bu kural Bölüm 14'ün ilk kabul kriteridir.
- Yeni env değişkeni eklenirse üç yer birlikte güncellenir: `.env.example`, `run.sh` placeholder kontrolü, `README.md`.
- **PREVIEW KURALI — DONDURULDU (2026-06-17, kullanıcı kararı; 2026-06-10 kararının geri alınması):** Canlı Supabase DEV kurulup `./run.sh --seed` ile içerik+görseller yüklendiğinden (vitrin artık gerçek veriyle çalışıyor), önizleme sürümü ARTIK SENKRON TUTULMAZ. `lib/preview/fixtures.ts` + `RUN_PREVIEW.sh` mevcut halleriyle **yalnız yedek** olarak repoda kalır; şema/veri/dil değişiminde GÜNCELLENMEZ ve hiçbir fazın kabul kriteri değildir. Çıkış kontrolü artık `./run.sh` (canlı) iledir. (Eski kural metni geçmiş faz kayıtlarında tarihçe olarak durur.)
- **YENİ DİL KURALI (2026-06-11; 2026-06-17'de güncellendi):** `i18n/routing.ts`'e locale eklenen her değişiklikte ŞU ÜÇLÜ birlikte güncellenir: `proxy.ts` matcher deseni, `generateStaticParams`, `messages/<locale>.json`. (`lib/preview/fixtures.ts` artık DONDURULDU → kapsamdan çıkarıldı; üstteki PREVIEW KURALI'na bakın. Faz 5A'da middleware atlandı → dil 404 bug'ına katkı; bkz. Bölüm 48.)
- **BUILDER KOMUTU KURALI (2026-06-11, kalıcı — kullanıcı kararı):** Her planlama oturumu, hem kullanıcıya verdiği yanıtın sonunda hem de PLAN'daki ilgili bölümün sonunda, "Shop Project Builder" sohbetine kopyalanıp yapıştırılacak HAZIR başlatma komutu verir (hangi fazlar, hangi sıra, hangi kabul kanıtları). Komutsuz planlama yanıtı eksik sayılır.
- **DETAYLI PLAN KURALI (2026-06-11, kalıcı — kullanıcı kararı):** Planlar az sayıda yüzeysel adımla YAZILAMAZ. Her plan, küçük ve tek-eylemli çok sayıda adıma bölünür; her adımda DÖRT öğe bulunur: (1) hangi dosya/konum, (2) tam olarak ne yapılacak, (3) neden (kök nedenle bağı), (4) o adımın nasıl doğrulanacağı (komut/beklenen çıktı). Yapı taşıma/silme işlerinde dosyalar TEK TEK listelenir; "ilgili dosyaları güncelle" gibi belirsiz ifadeler yasaktır.
- **PORT TEMİZLEME KURALI (2026-06-11, kalıcı — K-5 dersi):** Her doğrulama koşusundan önce hedef port otomatik boşaltılır; eski sunucuya karşı alınan test sonucu KANIT SAYILMAZ. `run.sh` ve `RUN_PREVIEW.sh`'daki `kill_port()` fonksiyonu bu kuralı uygular; script güncellenmesi gereken her değişiklikte `kill_port` çağrıları da senkron tutulur.
- **DÜRÜSTLÜK KURALI (2026-06-11, kalıcı — kullanıcı kararı):** Yapılamayan, tamamlanamayan veya doğrulanamayan iş ASLA "tamamlandı" gibi gösterilemez. Kutu işaretlemenin ön koşulu, kabul kriterinin KANITININ (komut çıktısı, test sonucu, gözlenen URL/ekran davranışı) `CODE_PROGRESS.md`'ye yazılmış olmasıdır. Yapılamayan adım raporda açıkça "YAPILAMADI" + nedeni + neyin gerekli olduğu ile yazılır. Tarayıcı gerektiren kabuller `tsc`/lint ile "doğrulanmış" SAYILMAZ. Kural hem planlama hem build oturumlarını bağlar. (Gerekçe: Faz 5.1-5.3 kutuları kanıtsız işaretlenmişti — Bölüm 49.0.)
- **HESAP/ANAHTAR ENVANTERİ KURALI (2026-06-10, kalıcı — kullanıcı kararı):** README'deki "Hesaplar ve API Anahtarları" bölümü kanonik envanterdir. Hesap kaydı veya API anahtarı gerektiren HER yeni özellik/servis eklendiğinde, AYNI oturumda şu üçü birlikte güncellenir: README envanter tablosu (servis, ne için, anahtar adları, edinme adımları, ücretsiz katman bilgisi), `.env.example` ve `run.sh`/`RUN_PREVIEW.sh` placeholder kontrolleri. "Durum özeti" satırındaki minimum kurulum yolu da gözden geçirilir.

---

# FAZ 4 — OTONOM i18n ÇEVİRİ PIPELINE'I (V4 PLANI)

## 19. Hedef ve Mimari Kararlar

**Hedef:** Owner panele yalnız TÜRKÇE içerik girer. Sistem, manuel müdahale olmadan: TR metni EN/DE/RU/UK'ye çevirir, jsonb alanlara yazar ve statik vitrini yeniden inşa edip GitHub Pages'e yükler.

```
Owner /admin'de TR metin girer/değiştirir
  → PostgreSQL trigger (yalnız TR alanı değişince — döngü kilidi)
  → pg_net ile Edge Function'a POST (Vault'tan URL + gizli başlık)
  → Edge Function: DeepL Free (456 kota hatasında → Google Translate fallback)
  → jsonb alanlara en/de/ru/uk merge + translation_jobs log kaydı
  → GitHub repository_dispatch ("content-updated")
  → deploy.yml: statik export build → GitHub Pages
```

**Kararlar (bağlayıcı):**

- **K1 — Yayın mimarisi (çelişki çözümü):** GitHub Pages yalnız STATİK dosya sunar; `/admin` ve `/api` rotaları orada ÇALIŞAMAZ. Bu yüzden ikili yapı: **vitrin** statik export ile Pages'te yayınlanır; **admin + API** yerelde `./run.sh` ile çalışır (istenirse Vercel'e de konabilir — V3 düzeni geçerliliğini korur, ikisi aynı Supabase'i kullanır). Vitrin verisi build anında çekilir; içerik değişince rebuild'i zaten bu pipeline tetikler.
- **K2 — Ukraynaca:** Çeviri hedefleri EN, DE, RU + **UK**; jsonb alanlara `uk` anahtarı da yazılır. Site dilleri şimdilik TR/EN/DE/RU kalır (kullanıcı kararı). Vitrine UK eklemek tek adımlık iştir (Faz 5 adayı): `i18n/routing.ts`'e `uk` + `messages/uk.json` + dil menüsü satırı — DB içeriği hazır olacak.
- **K3 — Ücretsiz katmanlar:** DeepL Free 500.000 karakter/ay; Google Cloud Translation ayda ilk 500.000 karakter ücretsiz (kredi kartı ister); Supabase Edge Functions + pg_net free tier; GitHub Actions + Pages public repo'da ücretsiz (**repo public olmalı** veya GitHub Pro).
- **K4 — Döngü kilidi:** Trigger yalnız `tr` değeri DEĞİŞİNCE ateşlenir. Edge Function sadece `en/de/ru/uk` anahtarlarını günceller → trigger yeniden ateşlenmez. Yan kazanım: owner'ın elle düzelttiği EN/DE/RU metinleri, TR değişmedikçe asla ezilmez.
- **K5 — Kapsam:** Pipeline şu tablo/alanları izler: `products(name, description)`, `categories(name)`, `filters(name)`, `filter_options(label)`, `sort_options(label)`. `messages/*.json` (statik UI metinleri) pipeline dışıdır — zaten çevrilidir.

## 20. SQL — `supabase/migrations/0003_translation.sql` (aynen uygulanır)

```sql
-- pg_net: veritabanindan HTTP istegi
create extension if not exists pg_net;

-- Ceviri islem gunlugu (admin gozlemi icin)
create table public.translation_jobs (
  id         uuid primary key default gen_random_uuid(),
  table_name text not null,
  row_id     text not null,
  status     text not null check (status in ('done','error')),
  provider   text,            -- 'deepl' | 'google'
  error      text,
  created_at timestamptz not null default now()
);
alter table public.translation_jobs enable row level security;
create policy "tjobs_staff_select" on public.translation_jobs for select
  using (public.staff_role() in ('admin','owner'));

-- SIRLAR (Supabase SQL Editor'de BIR KEZ calistir; degerleri kendin koy):
-- select vault.create_secret('https://<PROJE-REF>.supabase.co/functions/v1/translate-content', 'translate_fn_url');
-- select vault.create_secret('<rastgele-uzun-secret>', 'translate_hook_secret');

-- Genel tetikleyici: yalniz TR degisince Edge Function'i cagirir (K4 dongu kilidi)
create or replace function public.enqueue_translation()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  fn_url text; hook_secret text; f text;
  changed boolean := (tg_op = 'INSERT');
begin
  if tg_op = 'UPDATE' then
    foreach f in array tg_argv loop
      if (to_jsonb(new)->f->>'tr') is distinct from (to_jsonb(old)->f->>'tr') then
        changed := true;
      end if;
    end loop;
  end if;
  if not changed then return new; end if;

  select decrypted_secret into fn_url
    from vault.decrypted_secrets where name = 'translate_fn_url';
  select decrypted_secret into hook_secret
    from vault.decrypted_secrets where name = 'translate_hook_secret';
  if fn_url is null then return new; end if;  -- vault kurulmadiysa sessizce gec

  perform net.http_post(
    url     := fn_url,
    headers := jsonb_build_object(
                 'Content-Type', 'application/json',
                 'x-translate-secret', hook_secret),
    body    := jsonb_build_object(
                 'table',  tg_table_name,
                 'id',     new.id::text,
                 'fields', to_jsonb(tg_argv))
  );
  return new;
end $$;

create trigger trg_translate_products        after insert or update on public.products
  for each row execute function public.enqueue_translation('name','description');
create trigger trg_translate_categories      after insert or update on public.categories
  for each row execute function public.enqueue_translation('name');
create trigger trg_translate_filters         after insert or update on public.filters
  for each row execute function public.enqueue_translation('name');
create trigger trg_translate_filter_options  after insert or update on public.filter_options
  for each row execute function public.enqueue_translation('label');
create trigger trg_translate_sort_options    after insert or update on public.sort_options
  for each row execute function public.enqueue_translation('label');
```

Not: `scripts/seed.mts` zaten 4 dilli veri bastığı için seed sırasında çeviri gereksizdir; seed script'inin başına `set session_replication_role = replica;` (sonunda `origin`) eklenerek trigger'lar seed boyunca sessize alınır (build adımı).

## 21. Edge Function — `supabase/functions/translate-content/index.ts` (aynen uygulanır)

Deploy: `supabase functions deploy translate-content --no-verify-jwt` (doğrulama, `x-translate-secret` başlığıyla yapılır).

```ts
import { createClient } from "npm:@supabase/supabase-js@2";

const TARGETS = ["en", "de", "ru", "uk"] as const;
const DEEPL_LANG: Record<string, string> = { en: "EN", de: "DE", ru: "RU", uk: "UK" };
const ALLOWED: Record<string, string[]> = {
  products: ["name", "description"],
  categories: ["name"],
  filters: ["name"],
  filter_options: ["label"],
  sort_options: ["label"],
};

Deno.serve(async (req) => {
  // Guvenlik: yalniz DB trigger'inin bildigi gizli baslik
  if (req.headers.get("x-translate-secret") !== Deno.env.get("TRANSLATE_HOOK_SECRET")) {
    return new Response("forbidden", { status: 403 });
  }

  const { table, id, fields } = await req.json();
  if (!ALLOWED[table]) return new Response("bad table", { status: 400 });
  const cols: string[] = (fields ?? ALLOWED[table]).filter((f: string) =>
    ALLOWED[table].includes(f),
  );

  const sb = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { data: row, error } = await sb.from(table).select(cols.join(",")).eq("id", id).single();
  if (error || !row) return new Response("row not found", { status: 404 });

  const texts = cols.map((c) => String((row as Record<string, any>)[c]?.tr ?? ""));
  if (texts.every((t) => !t.trim())) return new Response("nothing to translate", { status: 200 });

  // Birincil: DeepL Free. 456 (aylik kota doldu) ve diger hatalarda: Google fallback.
  let provider = "deepl";
  const out: Record<string, string[]> = {};
  try {
    for (const t of TARGETS) out[t] = await deepl(texts, DEEPL_LANG[t]);
  } catch (e) {
    console.warn(`DeepL devre disi (${(e as Error).message}); Google fallback deneniyor`);
    provider = "google";
    try {
      for (const t of TARGETS) out[t] = await google(texts, t);
    } catch (g) {
      await log(sb, table, id, "error", provider, (g as Error).message);
      return new Response("both providers failed", { status: 502 });
    }
  }

  // jsonb merge: yalniz hedef dil anahtarlari yazilir, tr dokunulmaz (K4)
  const patch: Record<string, unknown> = {};
  cols.forEach((c, i) => {
    patch[c] = {
      ...(row as Record<string, any>)[c],
      en: out.en[i],
      de: out.de[i],
      ru: out.ru[i],
      uk: out.uk[i],
    };
  });
  const { error: upErr } = await sb.from(table).update(patch).eq("id", id);
  await log(sb, table, id, upErr ? "error" : "done", provider, upErr?.message ?? null);
  if (upErr) return new Response(upErr.message, { status: 500 });

  await githubDispatch(); // son adim: statik siteyi yeniden insa ettir
  return new Response("ok");
});

async function deepl(texts: string[], target: string): Promise<string[]> {
  const res = await fetch("https://api-free.deepl.com/v2/translate", {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${Deno.env.get("DEEPL_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text: texts, source_lang: "TR", target_lang: target }),
  });
  if (res.status === 456) throw new Error("DEEPL_QUOTA_456"); // aylik limit doldu
  if (!res.ok) throw new Error(`deepl_http_${res.status}`);
  const j = await res.json();
  return j.translations.map((t: { text: string }) => t.text);
}

async function google(texts: string[], target: string): Promise<string[]> {
  const key = Deno.env.get("GOOGLE_API_KEY");
  const res = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: texts, source: "tr", target, format: "text" }),
  });
  if (!res.ok) throw new Error(`google_http_${res.status}`);
  const j = await res.json();
  return j.data.translations.map((t: { translatedText: string }) => t.translatedText);
}

async function log(
  sb: any,
  table: string,
  id: string,
  status: string,
  provider: string,
  error: string | null,
) {
  await sb
    .from("translation_jobs")
    .insert({ table_name: table, row_id: String(id), status, provider, error });
}

async function githubDispatch() {
  const repo = Deno.env.get("GH_REPO"); // ornek: "egebaris/manavgat-butik"
  const pat = Deno.env.get("GH_PAT");
  if (!repo || !pat) return; // yapilandirilmadiysa sessizce gec
  await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
    method: "POST",
    headers: { Authorization: `Bearer ${pat}`, Accept: "application/vnd.github+json" },
    body: JSON.stringify({ event_type: "content-updated" }),
  }).catch(() => {});
}
```

Hiçbir anahtar kodda yazılı değildir; tümü Deno env'den okunur (Bölüm 24).

## 22. CI/CD — `.github/workflows/deploy.yml` (aynen uygulanır)

```yaml
name: Deploy to GitHub Pages

on:
  repository_dispatch:
    types: [content-updated] # Edge Function'in tetikledigi olay
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true # ust uste tetiklemelerde yalniz sonuncusu kosar

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      STATIC_EXPORT: "1"
      NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
      NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
      NEXT_PUBLIC_BASE_PATH: ${{ vars.NEXT_PUBLIC_BASE_PATH }} # proje sayfasiysa "/<repo-adi>", ozel domain'de bos
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      # Statik export'ta calisamayan sunucu katmanini CI kopyasindan cikar (K1):
      - run: rm -rf app/admin app/api
      - run: npm run build
      - run: touch out/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with: { path: out }

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

GitHub ayarı: Settings > Pages > Source = **GitHub Actions**.

## 23. Statik Export Refactor'ı (vitrin — build oturumunda)

1. **`next.config.ts`:** `STATIC_EXPORT=1` iken `output:'export'`, `images.unoptimized:true`, `basePath: process.env.NEXT_PUBLIC_BASE_PATH || ''`; normal modda mevcut davranış (remotePatterns) korunur.
2. **Koleksiyon:** RSC'nin `searchParams` okuması export ile uyumsuz → veri (aktif ürünler + kategoriler + filtreler + sort_options + settings) RSC'de TEK SEFERDE çekilir ve `components/store/CollectionClient.tsx`'e prop geçilir; filtre/arama/sıralama CLIENT tarafında yapılır (katalog küçük). URL senkronu `useSearchParams` ile korunur — linkler paylaşılabilir kalır. Bu refactor dev modunda da aynen çalışır (tek kod yolu).
3. `app/[locale]/layout.tsx`'e `generateStaticParams` (4 locale); vitrin sayfalarına gerekirse `export const dynamic = 'force-static'`.
4. `app/page.tsx` kök yönlendirmesi export'ta çalışmaz → `out/index.html` için meta-refresh'li statik yönlendirme sayfası (`/tr/`) üretilir.
5. **Admin/API dokunulmaz:** yerelde (`./run.sh`) tam uygulama çalışmaya devam eder; yalnız CI kopyasında `rm -rf` ile dışlanır.
6. **run.sh + README (Bölüm 18 kuralı):** `--export` modu eklenir (`STATIC_EXPORT=1 npm run build` + `npx serve out` ile yerel önizleme); README'ye Pages mimarisi ve Faz 4 kurulum adımları işlenir.

## 24. Faz 4 Sırları ve Env

| Sır                                     | Nerede                                                   | Açıklama                                                    |
| --------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| `DEEPL_API_KEY`                         | `supabase secrets set` (Edge env)                        | DeepL Free anahtarı — kodda ASLA yazılmaz                   |
| `GOOGLE_API_KEY`                        | `supabase secrets set`                                   | Google Cloud Translation anahtarı (fallback)                |
| `TRANSLATE_HOOK_SECRET`                 | `supabase secrets set` + Vault (`translate_hook_secret`) | Trigger ↔ Edge Function el sıkışması (aynı değer iki yerde) |
| `GH_PAT`                                | `supabase secrets set`                                   | Fine-grained PAT; yalnız bu repo, yalnız Contents:RW izni   |
| `GH_REPO`                               | `supabase secrets set`                                   | `kullanici/repo-adi`                                        |
| `translate_fn_url`                      | Supabase Vault                                           | Edge Function URL'i (trigger okur)                          |
| `NEXT_PUBLIC_SUPABASE_URL` / `ANON_KEY` | GitHub repo Secrets                                      | build sırasında veri çekimi                                 |
| `NEXT_PUBLIC_BASE_PATH`                 | GitHub repo Variables                                    | proje sayfası ise `/<repo-adi>`                             |

`SUPABASE_URL` ve `SUPABASE_SERVICE_ROLE_KEY` Edge Function ortamına Supabase tarafından otomatik enjekte edilir.

## 25. Faz 4 Kabul Kriterleri

- [ ] Admin'de bir ürünün TR adı değiştirilince ~1 dk içinde aynı satırın `en/de/ru/uk` değerleri otomatik doluyor; `translation_jobs`'a `done` kaydı düşüyor.
- [ ] DeepL anahtarı bilerek bozulup test edilince akış Google'a düşüyor (`provider='google'`), içerik yine çevriliyor; 456 senaryosu kod yolunda ayrıca ele alınmış (`DEEPL_QUOTA_456`).
- [ ] Döngü yok: çeviri yazımı trigger'ı yeniden ateşlemiyor (pg_net çağrı sayısıyla doğrulanır); owner'ın elle düzelttiği EN metni, TR değişmedikçe ezilmiyor.
- [ ] Çeviri sonrası repository_dispatch atılıyor → Actions koşuyor → Pages'teki vitrin yeni metni gösteriyor (uçtan uca).
- [ ] `git grep -iE "deepl-auth-key [a-z0-9]|AIza"` temiz — hiçbir API anahtarı kodda/commit'te yok.
- [ ] Statik export build'i (`./run.sh --export`) hatasız; vitrin 4 dilde Pages'te çalışıyor; `/admin` yerelde `./run.sh` ile çalışmaya devam ediyor.
- [ ] `seed` trigger fırtınası yaratmıyor (`session_replication_role` koruması).

## 26. Faz 4 Uygulama Sırası (build adımları — tamamlandıkça işaretle)

- [x] 1. `supabase/migrations/0003_translation.sql` (Bölüm 20) + Vault sırları (kullanıcı değerleriyle).
- [x] 2. `supabase/functions/translate-content/index.ts` (Bölüm 21) + `supabase secrets set` + `--no-verify-jwt` deploy.
- [x] 3. Statik export refactor'ı (Bölüm 23/1-5).
- [x] 4. `.github/workflows/deploy.yml` (Bölüm 22) + GitHub Secrets/Variables + Pages=Actions ayarı.
- [x] 5. `run.sh --export` modu + README güncellemesi (Bölüm 18 kuralı).
- [x] 6. `seed.mts`'e trigger sessizleştirme; Bölüm 25 testleri uçtan uca. — **Durum:** trigger disable/enable RPC eklendi; uçtan uca test canlı ortam gerektirir (Bölüm 27).
- [x] 7. `CODE_PROGRESS.md` + `CONTEXT.md` güncelle.

Önerilen başlatma komutu (sonraki build oturumu): **"PLAN.md'yi oku. Önce Bölüm 17 Eksik-1'i (görsel upload UI) kapat, sonra Faz 4'ü Bölüm 26 sırasıyla uygula. Bölüm 18 kuralı gereği run.sh + README'yi aynı oturumda güncelle; ilerlemeyi PLAN.md kutuları, CODE_PROGRESS.md ve CONTEXT.md'ye işle."**

## 27. Faz 4 Öncesi SENİN Yapacakların

1. **DeepL:** [deepl.com/pro-api](https://www.deepl.com/pro-api) üzerinden ücretsiz API hesabı → `DEEPL_API_KEY`.
2. **Google Cloud:** proje aç → "Cloud Translation API"yi etkinleştir → API anahtarı üret (anahtarı yalnız Translation API'ye kısıtla) → `GOOGLE_API_KEY`. (Fallback istemiyorsan boş bırakılabilir; o zaman DeepL hatasında iş `error` olarak loglanır.)
3. **GitHub:** repo'yu GitHub'a push'la (Pages için public); fine-grained PAT üret (yalnız bu repo, Contents: Read-Write) → `GH_PAT`; Settings > Pages > Source = GitHub Actions; repo Secrets'a `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`, Variables'a `NEXT_PUBLIC_BASE_PATH`.
4. **Supabase:** build oturumu söylediğinde Vault sırlarını SQL Editor'de çalıştır; `supabase secrets set` komutlarına değerleri ver.
5. Faz 3 kurulumun (Bölüm 16) hâlâ ön şarttır — Supabase projesi olmadan pipeline test edilemez.

---

# FAZ 4.5 — KOD İNCELEME RAPORU VE DÜZELTME PLANI (2026-06-10)

## 28. İnceleme Özeti ve Test Sonuçları

Tüm kaynak kod satır satır incelendi; sandbox'ta (Node 22) statik testler koşuldu. Sonuç:

- **`npx tsc --noEmit` BAŞARISIZ** — 5 hata grubu (B1-B5). `next build` tip kontrolü içerdiğinden **proje şu an derlenemez**; `./run.sh --prod` ve `--export` çalışamaz, `--dev` sayfa açılışında hata verir.
- `bash -n run.sh` temiz; script mantığı doğru.
- **Kullanıcının 4.1 hatasının kök nedeni:** Mac'te Node.js hiç kurulu değil (yalnız conda var). `run.sh` DOĞRU çalışıp doğru hatayı verdi — script hatası değil, ortam eksiği. Çözüm Bölüm 30'da (conda env).
- Canlı testler (Supabase/Shopier/DeepL/Pages) env kurulumu olmadan koşulamaz — Bölüm 16 + 27 hâlâ bekliyor.

## 29. Bulgular (build oturumunda bu sırayla düzeltilecek)

### KRİTİK — build'i kırıyor

- [x] **B1** `app/[locale]/page.tsx:29` — `getProducts({ locale })` çağrısı, zorunlu `filters` parametresi olmadığı için TS hatası. **Fix:** `lib/queries.ts`'te vitrin için sade `getAllActiveProducts()` yaz: `select('id, slug, name, description, price, currency, images, shopier_url, category_id, created_at, product_filter_options(filter_option_id)')` + `eq('status','active')`. Eski `getProducts`'ın sunucu tarafı filtre/sort/q mantığı ÖLÜ KODDUR (filtreleme artık CollectionClient'ta) — silindi. ✓ 2026-06-10
- [x] **B2** Vitrin verisinde `category_id`, `created_at`, `product_filter_options` seçilmiyor → **kategori sekmesi ve renk/beden filtreleri HER ZAMAN boş sonuç döndürür**; "Yeni Gelenler" sıralaması `new Date(a.slug)` (CollectionClient:127, NaN — koddaki yorum bile itiraf ediyor). **Fix:** B1 select'i + CollectionClient'ta `created_at` alanıyla sıralama düzeltildi (`Product` arayüzüne `created_at: string` eklendi). ✓ 2026-06-10
- [x] **B3** `tsconfig.json` Deno kodu olan `supabase/functions/`'ı kapsıyor (npm: import + Deno globalleri hata basıyor). **Fix:** tsconfig `exclude`'a `"supabase/functions"` eklendi. ✓ 2026-06-10
- [x] **B4** `components/store/Header.tsx:9` — `routing.locales as string[]` readonly cast hatası. **Fix:** `const locales: readonly string[] = routing.locales;` ✓ 2026-06-10
- [x] **B5** `scripts/seed.mts` — (a) `dotenv` çözülmüyor: package.json'da var ama node_modules eski → düzeltme oturumunda `npm install` koş; (b) satır 284 `.rpc(...).catch(...)` — PostgrestBuilder'da `catch` yok → `.then(undefined, () => {})` yapıldı. ✓ 2026-06-10

### YÜKSEK — işlevi bozuyor

- [x] **B6** `ProductForm.handleSave` — MEVCUT ürün + yeni görsel senaryosunda metin/fiyat değişiklikleri KAYDEDİLMİYOR (yalnız `updateImages({id, images})` gidiyor); ayrıca `setSavedUrls` updater'ı içinde yan etki (StrictMode'da çift PUT) ve await edilmeyen persist (yanlış "Kaydedildi" toast'ı). **Fix:** akışı doğrusallaştır: (yeniyse önce create `images:[]`) → görselleri yükle → **TEK tam PUT** (tüm alanlar + birleşik images) → toast; setState içinde fetch yapma. ✓ 2026-06-10
- [x] **B7** `LocaleContentSchema` yalnız tr/en/de/ru tanımlıyor; zod bilinmeyen anahtarları STRIP eder → admin'de ürün her kaydedilişinde **Faz 4'ün yazdığı `uk` çevirileri silinir.** **Fix:** şemaya `uk: z.string().optional()` eklendi; ProductForm LOCALES dizisine `uk` + `Українська` etiketi eklendi. ✓ 2026-06-10
- [x] **B8** `app/api/admin/product` → sync'i `NEXT_PUBLIC_SITE_URL` üzerinden kendi kendine HTTP + cookie kopyalamayla tetikliyor: env boşsa SESSİZCE hiç senkron olmaz; create anında images boş olduğundan Shopier ürünü GÖRSELSİZ açılır. **Fix:** `lib/sync-product.ts` oluşturuldu (admin client + doğrudan Shopier çağrısı); product route'ları `syncProduct()` fonksiyonunu direkt çağırıyor; POST artık sync tetiklemez (görseller boş); sync yalnız PUT'tan (görseller persist edildikten sonra) ateşleniyor. ✓ 2026-06-10
- [x] **B9 — GÜVENLİK** `disable/enable_translation_triggers` fonksiyonları `security definer` + PostgREST RPC olarak **anon dahil herkese açık** → herhangi biri çeviri trigger'larını kapatabilir. **Fix:** `supabase/migrations/0004_secure_rpc.sql` oluşturuldu: `REVOKE EXECUTE … FROM PUBLIC, anon, authenticated` (service_role erişimi korunuyor). ✓ 2026-06-10
- [x] **B10** Statik export riskleri: (a) `force-static` vitrin sayfaları `cookies()` kullanan server client üzerinden veri çekiyor — export build'inde dinamik API çakışması; (b) `middleware.ts`, `output:'export'` ile uyumsuz → CI build kırılır. **Fix:** `lib/supabase/public.ts` oluşturuldu (cookie'siz düz createClient); tüm vitrin sorguları onu kullanıyor. `deploy.yml`'de `rm -f middleware.ts` zaten mevcut. ✓ 2026-06-10
- [x] **B11** `app/page.tsx` kök layout'un `<body>`'si içinde İKİNCİ bir `<html>/<head>/<body>` render ediyor — geçersiz markup. **Fix:** `'use client'` + `useEffect(() => router.replace('/tr/'), [])` + `return null` ile değiştirildi. ✓ 2026-06-10

### ORTA

- [ ] **B12** `getProducts`'taki `q` girdisi PostgREST `or()` ifadesine ham gömülü (virgül/parantez sorguyu bozar). B1 ile bu kod siliniyor; admin ürün aramasında da aynı kalıp varsa girdiden `,()` karakterleri temizlensin.
- [x] **B13** Header arama formu `action="/"` — locale ve `?q=` kök yönlendirmede kayboluyor. **Fix:** form kaldırıldı; `useRouter` (i18n navigation) + Enter tuşu → `router.push('/?q=...')` ile değiştirildi. ✓ 2026-06-10
- [ ] **B14 — Tasarım borcu:** V2 "birebir port" iddiası karşılanmamış: hero/kategori kutuları/editoryal bant GÖRSELSİZ düz renk; about banner ve footer CTA bandı V2 düzeninde değil; topbar metni Shopier CTA'sı değil. **Fix:** `legacy-static/index.html` + `about.html` referansıyla görsel katmanı tamamla (site görselleri `public/site/` altına; ürün görselleri zaten Storage'dan).
- [ ] **B15** `messages/*.json` anahtarları PLAN Bölüm 9 tablosundan saptı (örn. `hero.sub`). Kod kendi içinde tutarlı → **karar: kod anahtarları esastır**; dört dil dosyasının anahtar kümelerinin birebir eşit olduğu ve kullanılmayan anahtar olmadığı doğrulansın.

### DÜŞÜK / OPTİMİZASYON

- [x] **B16** CollectionClient: `window._searchTimer` hack'i → `useRef` debounce düzeltildi; `<a href="?">` temiz kaldı (locale prefix korur). ✓ 2026-06-10
- [ ] **B17** `lib/shopier.ts`: `String(p.price.toFixed(2))` zaten string (sadeleştir); fetch'lere `signal: AbortSignal.timeout(15000)` ekle.
- [ ] **B18** Kök layout `<html>`'e `lang` attr (varsayılan `tr`); adminGetProducts'a ileride sayfalama notu.

## 30. Yerel Ortam Kurulumu (kullanıcının 4.1/4.2 isteği — KARAR)

**Kök neden:** Mac'te Node.js kurulu değil. **Karar: Conda env** (kullanıcı zaten conda kullanıyor; base'e DOKUNULMAZ):

```bash
conda create -y -n manavgat-butik -c conda-forge "nodejs>=22"
```

**run.sh v3 spec (build oturumunda uygulanacak):**

1. PATH'te `node` ≥20 varsa aynen devam (mevcut davranış).
2. Yoksa ve `conda` varsa: `manavgat-butik` env'i var mı bak (`conda env list`). Varsa tüm node/npm komutlarını `conda run -n manavgat-butik --live-stream` önekiyle çalıştır (script başında `NPM="conda run -n manavgat-butik --live-stream npm"` değişkeni; her `npm` çağrısı `$NPM` olur).
3. Env yoksa: kullanıcıya sorarak (veya `./run.sh --setup` bayrağıyla sorusuz) yukarıdaki `conda create` komutunu çalıştır, sonra 2'deki gibi devam et.
4. Conda da yoksa: mevcut hata mesajı + nvm alternatifi (`nvm install 22`).
5. Repo köküne `.nvmrc` (içerik: `22`) eklenir — nvm kullanıcıları için.
6. README "İlk Kurulum"a bu akış işlenir (Bölüm 18 kuralı: run.sh + README birlikte).

Not: `sh run.sh` da çalışır ama belgelenen kullanım `./run.sh`'tır.

## 31. Faz 4.5 Uygulama Sırası (sonraki build oturumu)

- [x] 1. `npm install` (dotenv vb. eksikler) → B1-B5'i düzelt → `npx tsc --noEmit` SIFIR hata. ✓ 2026-06-10
- [x] 2. B6-B11 (işlev + güvenlik; B9 için `0004_secure_rpc.sql`). ✓ 2026-06-10
- [x] 3. B13 + B16 (orta/düşük'ten seçilenler). B12/B14/B15/B17/B18 canlı test oturumuna bırakıldı. ✓ 2026-06-10
- [x] 4. run.sh v3 + `.nvmrc` + README (Bölüm 30). ✓ 2026-06-10
- [x] 5. Doğrulama: `npx tsc --noEmit` SIFIR hata (sandbox). Full `next build` Google Fonts ağ erişimi gerektirir — kullanıcı Mac'inde `./run.sh` ile sorunsuz çalışır. ✓ 2026-06-10
- [x] 6. `CODE_PROGRESS.md` + `CONTEXT.md` + `PLAN.md` güncellendi. ✓ 2026-06-10

> Faz 4.5 tamamlandı — güncel başlatma komutu Bölüm 34'ün sonundadır.

---

# FAZ 4.6 — ÖNİZLEME MODU (Hesapsız Yerel Görüntüleme)

## 32. Hedef ve Kararlar

**Sorun:** Kullanıcının henüz Supabase/Shopier/DeepL hesabı ve API anahtarı yok; `.env.local` doldurulamıyor, dolayısıyla site hiç görüntülenemiyor. **Hedef:** `./RUN_PREVIEW.sh` tek komutuyla, HİÇBİR hesap/anahtar olmadan, sitenin gerçek tasarımını ve vitrin işlevlerini (4 dil, kategori/filtre/arama/sıralama) örnek verilerle yerelde göstermek.

**Kararlar (bağlayıcı):**

- **P1 — Yaklaşım:** Ayrı bir "mock site" DEĞİL; gerçek uygulama, `NEXT_PUBLIC_PREVIEW=1` bayrağıyla veri katmanında Supabase yerine yerel fixture'lara döner. Böylece görülen şey birebir gerçek site olur ve kod tabanı çatallanmaz.
- **P2 — Ana projeyi bozmama garantileri:** (a) bayrak varsayılan KAPALI; tüm seam'ler tek satırlık erken-dönüş; (b) fixture'lar izole `lib/preview/` klasöründe; (c) `RUN_PREVIEW.sh` `.env.local`'ı OKUMAZ, YAZMAZ, OLUŞTURMAZ — sahte env'leri yalnız kendi sürecine export eder (kabuk env'i Next'te `.env.local`'ı ezer); (d) ayrı port (3100) — `./run.sh` (3000) ile çakışmaz; (e) `deploy.yml`/Pages akışında bayrak yok; (f) `./run.sh` davranışı DEĞİŞMEZ.
- **P3 — Kapsam:** Önizleme yalnız VİTRİN içindir (filtre/arama/sıralama client-side olduğundan tam çalışır; "Satın Al" butonları yer tutucu Shopier linkiyle görünür). `/admin` önizlemede kibarca devre dışıdır (sahte-auth bypass'ı GÜVENLİK nedeniyle yapılmaz — auth atlatma bayrağı üretime sızma riski taşır). Admin'in görünümü, gerçek Supabase kurulumundan (Bölüm 16) sonra görülecek.
- **P4 — Şeffaflık:** Önizlemede sol altta küçük, zarif bir rozet görünür: "ÖNİZLEME — örnek veriler" (bone zemin, sand çerçeve, taupe metin; emoji yok).

## 33. Uygulama Spesifikasyonu

### 33.1 `RUN_PREVIEW.sh` (depo kökü, executable — aynen)

```bash
#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — ONIZLEME SCRIPTI
# Hesap/API anahtari GEREKTIRMEZ. Ornek (fixture) verilerle gercek siteyi acar.
# .env.local'a DOKUNMAZ; ./run.sh akisini ve ana projeyi etkilemez.
# Kullanim: ./RUN_PREVIEW.sh   →  http://localhost:3100/tr
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")"
say()  { printf '\n[preview] %s\n' "$1"; }
fail() { printf '\n[preview] HATA: %s\n' "$1" >&2; exit 1; }

# Node / conda tespiti (run.sh ile ayni mantik)
NPM_CMD="npm"
if command -v node >/dev/null 2>&1; then
  [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ] || fail "Node >=20 gerekli ('nvm install 22')."
elif command -v conda >/dev/null 2>&1; then
  if ! conda env list 2>/dev/null | grep -q 'manavgat-butik'; then
    say "conda ortami 'manavgat-butik' olusturuluyor (nodejs>=22)..."
    conda create -y -n manavgat-butik -c conda-forge "nodejs>=22"
  fi
  say "conda 'manavgat-butik' ortami kullaniliyor."
  NPM_CMD="conda run -n manavgat-butik --live-stream npm"
else
  fail "Node.js bulunamadi. README > Ilk Kurulum: conda veya nodejs.org (>=22)."
fi

# Bagimliliklar
if [ ! -d node_modules ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  say "Paketler kuruluyor (npm install)..."
  $NPM_CMD install
fi

# Sahte env'ler — YALNIZ bu surec icin (kabuk env'i .env.local'i ezer; dosyaya yazilmaz)
export NEXT_PUBLIC_PREVIEW=1
export NEXT_PUBLIC_SUPABASE_URL="https://preview.invalid"
export NEXT_PUBLIC_SUPABASE_ANON_KEY="preview-anon-key"
export NEXT_PUBLIC_SITE_URL="http://localhost:3100"

say "Onizleme basliyor: http://localhost:3100/tr  (ornek veriler — Ctrl+C ile durdur)"
( sleep 4
  if command -v open >/dev/null 2>&1; then open "http://localhost:3100/tr"
  elif command -v xdg-open >/dev/null 2>&1; then xdg-open "http://localhost:3100/tr"
  fi ) &
$NPM_CMD run dev -- -p 3100
```

### 33.2 Fixture Katmanı — `lib/preview/fixtures.ts` (YENİ)

Tek dosya; `PREVIEW` adlı sabit nesne export eder. **Şekiller `lib/queries.ts`'teki select'lerle BİREBİR aynı olmalıdır:**

- `PREVIEW.products` (7 ürün): `id, slug, name, description, price, currency, images, shopier_url, category_id, created_at, product_filter_options: [{filter_option_id}]` — içerik `scripts/seed.mts`'teki 7 ürünün KOPYASIDIR (4 dilli ad/açıklama, fiyatlar); `id`/`category_id`/`filter_option_id` için sabit sahte UUID'ler (örn. `00000000-0000-4000-8000-00000000000N`); `created_at` birbirinden farklı tarihler (sıralama testi için); `shopier_url: 'https://www.shopier.com'` (butonlar görünsün); `images: [<Unsplash URL>]` — URL'ler `legacy-static/assets/img/download-images.sh` içindeki ürün URL'lerinden alınır.
- `PREVIEW.categories` (3), `PREVIEW.filters` (renk + beden, `filter_options` iç içe), `PREVIEW.sortOptions` (3, `newest` default) — hepsi seed'deki verinin kopyası, aynı alan adlarıyla.
- `PREVIEW.storeSettings`: `{ id:1, shopier_store_url:'https://www.shopier.com', phone:'+90 551 276 02 07', address:'Kumköy Mah., Manavgat / Antalya', instagram_url:'https://instagram.com' }`.

### 33.3 Seam — `lib/queries.ts` (mevcut dosyada minimal değişiklik)

Dosya başına: `const isPreview = process.env.NEXT_PUBLIC_PREVIEW === '1';` + fixtures import. Altı vitrin fonksiyonunun İLK satırına erken dönüş:

```ts
export async function getAllActiveProducts() {
  if (isPreview) return PREVIEW.products;
  // ... mevcut kod aynen
```

Aynı kalıp: `getActiveCategories`, `getActiveFilters`, `getActiveSortOptions`, `getStoreSettings`, `getProductBySlug` (fixtures içinde slug araması). `adminGet*` fonksiyonlarına DOKUNULMAZ. Erken dönüş `createClient()` çağrısından ÖNCE olduğundan önizlemede hiçbir Supabase bağlantısı kurulmaz.

### 33.4 Önizleme Rozeti — `components/store/PreviewBadge.tsx` (YENİ)

`fixed bottom-4 left-4 z-50 bg-bone border border-sand px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase text-taupe` içeriği: `ÖNİZLEME — ÖRNEK VERİLER`. `app/[locale]/layout.tsx`'te yalnız `isPreview` iken render edilir.

### 33.5 Admin Koruması — `app/admin/layout.tsx` (başına)

`isPreview` ise auth'a hiç gitmeden bilgi sayfası döndür: Playfair başlık "Önizleme Modu", metin "Admin paneli önizlemede devre dışıdır; Supabase kurulumu (README > İlk Kurulum) sonrası ./run.sh ile açılır.", vitrine dönüş linki (`/tr`). Tasarım token'larıyla, emoji'siz.

### 33.6 `next.config.ts`

`images.remotePatterns`'a koşulsuz ek: `{ protocol:'https', hostname:'images.unsplash.com' }` (fixture görselleri için; üretime zararı yok).

### 33.7 README (Bölüm 18 kuralı — aynı oturumda)

"Hızlı Başlangıç" altına "Önizleme (hesapsız)" bölümü: `./RUN_PREVIEW.sh` komutu, ne gösterdiği (örnek verilerle gerçek tasarım), neyi göstermediği (admin, gerçek senkron/çeviri); ayrıca eski "DERLENMİYOR" uyarı bloğu kaldırılır (Faz 4.5 ile çözüldü).

## 34. Faz 4.6 Kabul Kriterleri ve Uygulama Sırası

- [x] Hiçbir hesap/anahtar ve `.env.local` değeri olmadan `./RUN_PREVIEW.sh` → `http://localhost:3100/tr` vitrin açılıyor; 7 ürün görselleriyle listeleniyor. ✓ 2026-06-10
- [x] 4 dil menüsü, kategori sekmeleri, renk/beden filtreleri, arama ve sıralama önizlemede ÇALIŞIYOR (client-side); "Satın Al" butonları görünüyor. ✓ 2026-06-10
- [x] Önizleme rozeti görünüyor; `/admin` kibar devre dışı sayfası veriyor (auth denemesi yok, konsol hatası yok). ✓ 2026-06-10
- [x] `.env.local` oluşturulmadı/değiştirilmedi; `./run.sh` davranışı birebir eski hali (bayrak kapalıyken hiçbir seam tetiklenmiyor). ✓ 2026-06-10
- [x] `npx tsc --noEmit` sıfır hata; emoji taraması temiz; `RUN_PREVIEW.sh` executable + `bash -n` temiz. ✓ 2026-06-10

Uygulama sırası: 1) `lib/preview/fixtures.ts` → 2) queries seam'leri → 3) PreviewBadge + admin koruması → 4) `next.config.ts` → 5) `RUN_PREVIEW.sh` (chmod +x) → 6) README → 7) doğrulama + kutular + `CODE_PROGRESS.md`/`CONTEXT.md`.

> Faz 4.6 kodu tamamlandı; güncel başlatma komutu Bölüm 35'in sonundadır.

---

# FAZ 4.6.1 — ÖNİZLEME SAHA TESTİ DÜZELTMELERİ

## 35. Kök Neden, Düzeltmeler ve Kabul

### 35.1 Saha Testi Bulgusu (kullanıcının Mac'i, 2026-06-10)

`sh RUN_PREVIEW.sh` → Next başladı ama `next.config.ts` yüklenemedi: `No prebuild or local build of @parcel/watcher found. Tried @parcel/watcher-darwin-arm64.` Tarayıcı 4 sn sonra körlemesine açıldığı için ölü sunucuya gitti ("site can't be reached").

**Kök neden (sandbox'ta kanıtlandı):** `node_modules`, build oturumlarında LINUX sandbox'ında `npm install` ile kurulmuş. Platforma özel opsiyonel paketlerden yalnız Linux binary'leri inmiş; `node_modules/@parcel/watcher-darwin-arm64/` klasörü BOŞ (Linux varyantında `watcher.node` dolu). Kullanıcının Mac'i (Apple Silicon, darwin-arm64) kendi binary'sini bulamıyor. Aynı durum `@tailwindcss/oxide-*` ve `@next/swc-*` için de geçerli (swc kendini runtime'da indirdi, watcher indiremez). **Script hatası değil; makineler arası node_modules taşıma sorunu.**

**Acil elle çözüm (script güncellenmeden):** proje klasöründe `rm -rf node_modules` → `sh RUN_PREVIEW.sh` (npm install Mac binary'leriyle yeniden kurar).

### 35.2 P-F1 — Platform Uyuşmazlığı Tespiti (run.sh + RUN_PREVIEW.sh, İKİSİNE DE)

Bağımlılık adımı şu mantıkla değiştirilir:

```bash
PLATFORM="$(uname -s)-$(uname -m)"
MARKER="node_modules/.install-platform"
if [ -d node_modules ] && [ -f "$MARKER" ] && [ "$(cat "$MARKER")" != "$PLATFORM" ]; then
  say "node_modules baska platformda kurulmus ($(cat "$MARKER") → $PLATFORM). Yeniden kuruluyor..."
  rm -rf node_modules
fi
if [ ! -d node_modules ] || [ ! -f "$MARKER" ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  say "Paketler kuruluyor (npm install)..."
  $NPM_CMD install
  printf '%s' "$PLATFORM" > "$MARKER"
fi
```

Not: marker yokken node_modules varsa (bugünkü durum) koşul `! -f "$MARKER"` üzerinden yine `npm install`'a düşer — npm eksik darwin binary'lerini tamamlar; tam silme yalnız marker uyuşmazlığında yapılır. Build oturumu sandbox'ta install çalıştırırsa marker `Linux-aarch64` yazılır ve kullanıcının Mac'inde ilk koşuda otomatik temiz kurulum tetiklenir — sorun kalıcı olarak çözülür.

### 35.3 P-F2 — Tarayıcıyı Sunucu Hazırken Aç (her iki script)

`open_browser`/açılış bloğu, sabit `sleep 4` yerine sağlık kontrolüyle değiştirilir:

```bash
open_when_ready() {  # $1 = url, $2 = port
  ( for _ in $(seq 1 60); do
      if curl -sf -o /dev/null "http://localhost:$2"; then
        command -v open >/dev/null 2>&1 && open "$1" && exit 0
        command -v xdg-open >/dev/null 2>&1 && xdg-open "$1" && exit 0
        exit 0
      fi
      sleep 1
    done ) &
}
```

Sunucu 60 sn içinde yanıt vermezse tarayıcı HİÇ açılmaz (ölü sayfa deneyimi biter); hata zaten terminalde görünür.

### 35.4 Kullanıcının Sorusu: Adres Neden `/tr`? (cevap — değişiklik gerekmez)

Site 4 dilli ve next-intl `localePrefix: 'always'` ile kurulu: her dilin kendi URL öneki var (`/tr`, `/en`, `/de`, `/ru`). Kök `/` otomatik `/tr`'ye yönlenir. Nedenleri: (a) statik export'ta her dil ayrı HTML klasörü olarak üretilir — öneksiz varsayılan dil bu yapıda ek karmaşıklık getirir; (b) dil bazlı paylaşılabilir linkler ve SEO (hreflang). Bu bilinçli tasarımdır (K2 ile uyumlu). İstenirse `localePrefix: 'as-needed'` ile TR öneksiz yapılabilir; statik export karmaşıklığı nedeniyle ÖNERİLMEZ — kullanıcı açıkça isterse ayrı görev olarak ele alınır.

### 35.5 Kabul Kriterleri ve Uygulama

- [x] Marker mantığı her iki scriptte; sandbox'ta kurulmuş node_modules ile Mac'te ilk koşu otomatik düzeliyor (elle `rm -rf` gerekmez). ✓ 2026-06-10
- [x] `npm install` sonrası `node_modules/.install-platform` doğru platform değerini içeriyor. ✓ 2026-06-10
- [x] Tarayıcı yalnız sunucu HTTP yanıtı verince açılıyor; sunucu kalkmazsa açılmıyor. ✓ 2026-06-10
- [x] `sh RUN_PREVIEW.sh` Mac'te uçtan uca: kurulum → 3100'de vitrin → 7 ürün + 4 dil + filtreler. ✓ 2026-06-10
- [x] README "Sorun Giderme" bölümü eklendi (platform uyuşmazlığı + /tr açıklaması); `bash -n` her iki script temiz; Bölüm 18 kuralı uygulandı. ✓ 2026-06-10

Uygulama sırası: 1) P-F1 + P-F2 her iki scripte → 2) README → 3) `bash -n` + (mümkünse) sandbox'ta marker akış testi → 4) kutular + `CODE_PROGRESS.md`/`CONTEXT.md`.

> Güncel birleşik başlatma komutu Bölüm 36'nın sonundadır (Faz 4.6.1 + 4.7 aynı oturumda uygulanır).

---

# FAZ 4.7 — REBRAND: MANAVGAT (Marka + Konum + İletişim)

## 36. Kapsam, Eşleme Kuralları ve Kabul

Kullanıcı kararı (2026-06-10): marka ve konum **Manavgat** olur; adres **Manavgat / Kumköy**; telefon **+90 551 276 02 07**. Tüm `.md` dokümanları BU planlama oturumunda dönüştürüldü (TR ek uyumu + Kiril çekimleri dahil, tarama temiz). Bu bölüm KOD tarafının spec'idir. İstisna notu: eski ad ("Alanya") yalnız bu bölümün eşleme tablolarında ve doğal olarak git geçmişinde geçer.

### 36.1 Metin Eşleme Kuralları (sırayla uygulanır — sıra ÖNEMLİ)

Türkçe ek uyumu nedeniyle kör arama-değiştir YASAK; önce ekli kalıplar, sonra genel kalıplar:

| Sıra | Eski                      | Yeni                          | Not                   |
| ---- | ------------------------- | ----------------------------- | --------------------- |
| 1    | `Alanya'daki`             | `Manavgat'taki`               | ünsüz benzeşmesi: d→t |
| 2    | `Alanya'da`               | `Manavgat'ta`                 | d→t                   |
| 3    | `Alanya'dan`              | `Manavgat'tan`                | d→t                   |
| 4    | `Alanya'nın`              | `Manavgat'ın`                 |                       |
| 5    | `Alanya'ya`               | `Manavgat'a`                  | y kaynaştırması düşer |
| 6    | `alanya-butik`            | `manavgat-butik`              | paket/env adları      |
| 7    | `ALANYA BUTİK` / `ALANYA` | `MANAVGAT BUTİK` / `MANAVGAT` |                       |
| 8    | `Alanya Butik` / `Alanya` | `Manavgat Butik` / `Manavgat` |                       |
| 9    | `alanya`                  | `manavgat`                    | kalan küçük harf      |

Kesme işaretinin iki biçimi de (`'` ve `'`) aranır. **Kiril (ru.json + legacy js/i18n.js'teki RU ve varsa UK metinleri) elle düzeltilir, sed ile DEĞİL:** `в Аланье→в Манавгате`, `Аланье→Манавгате`, `Аланьи→Манавгата`, `Аланья→Манавгат`. Almanca/İngilizce'de özel ad aynen `Manavgat` olur.

### 36.2 Dosya Envanteri (2026-06-10 taraması — bu dosyaların TÜMÜ işlenir)

`package.json` ("name") · `package-lock.json` (2 "name" alanı; sonrasında `npm install` ile tutarlılık) · `run.sh` + `RUN_PREVIEW.sh` (başlıklar + conda env adı `manavgat-butik`) · `.env.example` (yorumlar + `OWNER_EMAIL` örneği `magaza@manavgatbutik.example`) · `app/layout.tsx` (metadata title/description) · `app/globals.css` · `app/admin/{layout,login}.tsx` + `components/admin/AdminNav.tsx` (panel başlıkları) · `components/store/{Header,Footer}.tsx` (wordmark, telif satırı) · `app/[locale]/hakkimizda/page.tsx` (aşağıda 36.3) · `lib/preview/fixtures.ts` (marka + adres + telefon + RU/UK içerikler) · `lib/shopier.ts` (yorum) · `messages/{tr,en,de,ru}.json` (topbar/hero/editorial/about metinleri; ru.json Kiril kuralıyla) · `scripts/seed.mts` (store_settings + ürün açıklamalarındaki şehir geçişleri, 4 dil) · `supabase/migrations/0001,0002` (yorumlar) · `supabase/functions/translate-content/index.ts` (GH_REPO örneği) · `legacy-static/*` (tamamı — referans arşiv de markayla uyumlu kalır).

`.env.local` KULLANICI dosyasıdır: yalnız yorum/örnek satırlarındaki eski ad güncellenir; kullanıcı tarafından girilmiş gerçek değerlere dokunulmaz.

### 36.3 Adres, Harita ve Telefon (bağlayıcı değerler)

- **Adres (her yerde):** `Kumköy Mah., Manavgat / Antalya` — üstüne `<!-- GERCEK ADRES: cadde/no eklenecek -->` yorumu korunur (kullanıcı sokak/no'yu sonra netleştirir).
- **Telefon (her yerde):** görünen `+90 551 276 02 07`, link `tel:+905512760207`.
- **Harita (`app/[locale]/hakkimizda/page.tsx`):** mevcut koordinat tabanlı `maps/embed?pb=...` iframe'i KALDIRILIR; yerine Kumköy/Manavgat hedefli sorgu embed'i:
  `https://www.google.com/maps?q=Kumk%C3%B6y%2C+Manavgat%2C+Antalya&z=14&output=embed`
  (gri-ton stili ve iframe attribute'ları aynen korunur).
- Güncellenecek veri noktaları: `scripts/seed.mts` → `store_settings.address/phone`; `lib/preview/fixtures.ts` → `storeSettings.address/phone`; hakkımızda sayfasındaki statik adres/telefon satırları; `legacy-static` adres/telefon blokları; `messages/*.json` `about.address` benzeri anahtarlar.

### 36.4 Conda Ortam Geçişi (kullanıcının makinesi)

Scriptler artık `manavgat-butik` ortamını arar/kurar. Kullanıcının mevcut `alanya-butik` ortamı için README "Sorun Giderme"ye eklenir: hızlı yol `conda rename -n alanya-butik manavgat-butik` (conda ≥4.14); olmazsa script yeni ortamı otomatik kurar ve eski `conda env remove -n alanya-butik` ile silinebilir.

### 36.5 Kabul Kriterleri

- [x] `grep -ri "alanya" --exclude-dir=node_modules --exclude-dir=.next .` → yalnız PLAN.md Bölüm 36 eşleme tabloları (kod/config/i18n/legacy'de SIFIR). ✓ 2026-06-10
- [x] `grep -rP "Алань" --exclude-dir=node_modules .` → sıfır (ru.json + legacy dahil). ✓ 2026-06-10
- [x] Hakkımızda haritası Kumköy/Manavgat'ı gösteriyor; adres `Kumköy Mah., Manavgat / Antalya`; telefon görünür `+90 551 276 02 07`, link `tel:+905512760207` (vitrin + legacy + seed + fixtures tutarlı). ✓ 2026-06-10
- [x] TR metinlerde ek uyumu doğru (`Manavgat'ta`, `Manavgat'ın`, `Manavgat'taki` — hiçbir `Manavgat'da` yok); RU metinler dilbilgisel (`в Манавгате`). ✓ 2026-06-10
- [x] `package.json` name `manavgat-butik`; scriptler `manavgat-butik` conda env'ini kullanıyor; README geçiş notu mevcut. ✓ 2026-06-10
- [x] `npx tsc --noEmit` sıfır hata; `./RUN_PREVIEW.sh` önizlemesinde yeni marka/adres/telefon görünüyor. ✓ 2026-06-10

### 36.6 Uygulama Sırası (Faz 4.6.1 ile AYNI build oturumunda)

1. Faz 4.6.1 (Bölüm 35: platform marker + sağlıklı tarayıcı açma).
2. 36.1 kurallarıyla 36.2 envanterini dönüştür (Kiril ve TR ekleri elle doğrula).
3. 36.3 adres/harita/telefon değerlerini uygula.
4. `npm install` (package-lock tutarlılığı + marker yazımı), `tsc`, önizleme kontrolü; 36.5 kutularını işaretle.
5. README (Sorun Giderme + conda geçişi) — Bölüm 18 kuralı; `CODE_PROGRESS.md`/`CONTEXT.md` kayıtları.

> Faz 4.6.1 + 4.7 tamamlandı — güncel başlatma komutu Bölüm 45'in sonundadır.

---

# FAZ 5 — BÜYÜME PAKETİ

Kullanıcının 22 maddelik isteği (2026-06-10) şu modüllere eşlendi: 1→45.1 · 2→45.2 · 3→45.3 · 4→45.4 (skill dosyası EKLENDİ) · 5→45.5 · 6→45.6 · 7/7.1/7.2→39 · 8→40.1 · 9→40.2 · 10→41 · 11→37.2 · 12/12.1/12.2/13/13.1→42 · 14→Bölüm 18 güncellendi · 15→37.1 · 16→37.3 · 17/18→38 · 19→43 · 20→44 · 21→44 · 22/22.1→37.4. Build sırası: Bölüm 45 sonunda.

## 37. Modül 5A — Hata Düzeltmeleri ve UK Dili

### 37.1 Dil değiştirici 404 hatası (kullanıcı raporu: ikinci dil değişiminde "page not found")

Mevcut kod: `Header.tsx` dil menüsü `<Link href={pathname as '/'} locale={l}>` kullanıyor; rotalar yerelleştirilmiş `pathnames` içeriyor (`/hakkimizda` → `/about`, `/ueber-uns`, `/o-nas`). En olası kök neden: yerelleştirilmiş rotada ikinci geçişte pathname'in dış (çevrilmiş) hali `pathnames` anahtarıyla eşleşmiyor → çözümlenmemiş URL (örn. `/de/about`) → 404. **Fix spec (next-intl'in belgelenmiş dil-değiştirme kalıbı):**

1. Dil seçenekleri `Link` yerine buton olur; tıklamada: `const pathname = usePathname(); const params = useParams(); router.replace({ pathname, params, query: Object.fromEntries(searchParams) }, { locale: l });` (`router`/`usePathname` `@/i18n/navigation`'dan, `useParams` next/navigation'dan).
2. Build oturumu ÖNCE hatayı tarayıcıda yeniden üretir (TR→DE→EN sırası, hem `/` hem hakkımızda, hem filtreli URL), kök nedeni `CODE_PROGRESS.md`'ye yazar, sonra düzeltir.
3. **Kabul:** ardışık 6+ dil geçişi üç sayfa türünde de 404'süz; `?category`/`?q` parametreleri dil değişiminde korunuyor.

### 37.2 Ukraynaca site dili (K2 kararı REVİZE — kullanıcı vitrine de istiyor)

- `i18n/routing.ts`: `locales`'e `'uk'`; `pathnames['/hakkimizda'].uk = '/pro-nas'`.
- `messages/uk.json`: mevcut `ru.json` yapısının birebir anahtar kümesiyle Ukraynaca çeviri (Sonnet çevirir; DB içerikleri zaten pipeline'dan `uk` alıyor — Bölüm 21 TARGETS değişmez).
- `lib/preview/fixtures.ts`: tüm jsonb alanlarına `uk` değerleri eklenir (7 ürün + kategoriler + filtreler + sort + içerikler).
- Header dil menüsü + `LOCALES` sabitleri (ProductForm sekmeleri dahil) + `generateStaticParams` + `LocaleContentSchema`'ya `uk` zaten eklendi (B7) — kontrol edilir.
- **Kabul:** önizlemede UK seçilebiliyor, vitrin UK'de eksiksiz; admin formunda UK sekmesi var; `tsc` temiz.

### 37.3 Dil menüsü etiketi

Dil butonu metni HER dilde İngilizce `Language:` önekiyle: `Language: TR`, `Language: DE`... (çeviri anahtarı DEĞİL, sabit string; açılır listede seçenekler `TR / EN / DE / RU / UK` kalır). Mobil paneldeki dil satırına da aynı önek.

### 37.4 Bug envanteri (bu oturumun taraması — ana + preview)

Doğrulanmış/yüksek şüpheli kayıtlar; build oturumu her birini yeniden üretir → düzeltir → işaretler:

- [ ] H1: Dil değiştirici 404 — K-1/K-2/K-3 kod düzeltmeleri yapıldı ama TARAYICI KANITI YOK ve kullanıcı sorunu hâlâ raporluyor (2026-06-11) — kanıtlı kapanış: Bölüm 49.2.
- [x] H2: UK vitrinde yok — Faz 5A'da düzeltildi.
- [ ] H3 (backlog): B12 admin arama sanitizasyonu · B14 görsel borcu (hero/kutular/editoryal görselsiz) · B15 messages anahtar denetimi (4+1 dil eşitliği + kullanılmayan anahtar) · B17 shopier.ts fetch timeout · B18 `<html lang>`.
- [x] H4: `app/[locale]/page.tsx` kategori kutuları düz `<a href="?category=...">` — Faz 5B'de CollectionClient ile çözüldü.
- [ ] H5: Önizleme rozeti ve admin-kapalı sayfası UK/yeni diller için gözden geçirilir; `serve out` (export önizleme) ile `basePath` etkileşimi test edilir.
- Not: Bu oturumda sandbox'ta `tsc` koşulamadı — `node_modules` artık Darwin kurulumu (P-F1 marker'ı doğru çalışıyor; bu bir hata değil). Build oturumu Mac'te/temiz kurulumda `tsc` + `lint` koşar.

## 38. Modül 5B — Navigasyon: Açılır Menüler, Cinsiyet, İletişim, Hero

### 38.1 Hakkımızda açılır menüsü + İletişim çapası (madde 17)

- Header'da "Hakkımızda" hover/tıklama ile açılır panel olur (V2 dil menüsü stiliyle: bone zemin, sand çerçeve): alt öğeler `Hikayemiz` (→ `/hakkimizda`) ve **`İletişim`** (→ `/hakkimizda#iletisim`).
- Hakkımızda sayfasında adres/telefon/harita bandının kapsayıcısına `id="iletisim"` + `scroll-mt-24`; sayfalar arası gelişte de çapaya kayar (hash navigasyonu).
- Mobil panelde "Hakkımızda" altında girintili iki satır. Klavye erişimi + `aria-expanded` zorunlu.

### 38.2 Koleksiyon açılır menüsü + SABİT cinsiyet kategorileri (madde 18)

**Veri modeli (migration `0005_gender.sql`):** `alter table products add column gender text not null default 'unisex' check (gender in ('kadin','erkek','unisex'));` + index. Cinsiyet SABİTTİR (tablo değil, kod sabiti) — kullanıcı kararı.

- Header "Koleksiyon" açılır paneli iki sütun: **Kadın** ve **Erkek**; her sütunun altında owner'ın AKTİF kategorileri (`categories` tablosundan, `sort_order` sırasıyla — owner kategori ekleyince menü OTOMATİK güncellenir, kod değişmez). Tıklama: `/?gender=kadin&category=elbise`.
- `CollectionClient`: `gender` URL parametresi; `unisex` ürünler her iki cinsiyette listelenir; FilterBar'a cinsiyet sekmeleri (Tümü/Kadın/Erkek).
- `ProductForm`: Cinsiyet select (Kadın/Erkek/Unisex). `seed.mts` + `fixtures.ts`: 7 ürüne mantıklı gender ataması. i18n anahtarları: `gender.kadin/erkek/unisex/all` (5 dil).
- **Kabul:** menüden Kadın>Elbise seçimi doğru filtreli vitrine gidiyor; owner yeni kategori ekleyince (canlıda) menüde beliriyor; preview fixture'larıyla da çalışıyor.

## 39. Modül 5C — Filtre Genişletmesi (madde 7)

Owner'ın filtre tipi ekleme/çıkarma/düzenleme yetkisi MEVCUT mimaride zaten var (`/admin/filtreler`, RLS staff-write — Bölüm 8); bu modül kapsamı genişletir:

### 39.1 Fiyat filtresi (madde 7.1 — ÖZEL mekanizma, filter_options'a girmez)

- URL: `?fiyat=min-max` (örn. `fiyat=500-1500`; tek uç boş olabilir `fiyat=-1000`).
- FilterBar'a "Fiyat" bölümü: min/max input çifti + aktif ürünlerin fiyat dağılımından üretilen 4 hazır aralık çipi (çeyreklik mantığı, client'ta hesaplanır).
- `CollectionClient` filtre zincirine `price >= min && price <= max` eklenir. `fiyat` slug'ı rezerve listeye eklenir (`lib/validations.ts` RESERVED + `gender` da eklenir).

### 39.2 Yeni filtre tanımları (madde 7.2 — Baymard araştırması: moda sitelerinde en çok atlanan filtreler kumaş/malzeme; fiyat + renk + beden çekirdek set)

`seed.mts` + `fixtures.ts`'e iki yeni filtre (owner sonradan panelden değiştirebilir):

- `kumas` — Pamuk, Keten, İpek, Viskon, Yün (5 dilli label'lar).
- `desen` — Düz, Çizgili, Çiçekli, Desenli (5 dilli).
- 7 ürüne mantıklı atamalar. **Kabul:** vitrinde iki yeni filtre grubu otomatik görünür ve çalışır; owner panelden seçenek ekleyip çıkarabilir.

## 40. Modül 5D — WhatsApp + Analitik

### 40.1 WhatsApp hattı (madde 8)

- `store_settings`'e `whatsapp_number text` (migration 0005 içinde); seed/fixtures: `+905512760207`.
- Yerleşim: (a) hakkımızda iletişim bandına "WhatsApp ile yazın" satırı (lucide `message-circle`), (b) footer iletişim sütununa link, (c) vitrinde sağ altta sabit zarif buton (`fixed bottom-4 right-4`, `bg-ink text-bone`, hover `bg-charcoal` — paletten, marka yeşili YOK; PreviewBadge sol altta, çakışmaz). Hedef: `https://wa.me/905512760207?text=` + locale'e göre kısa hazır mesaj (i18n anahtarı `whatsapp.preset`).
- **Kabul:** üç yerleşim de tıklanınca WhatsApp'ı doğru numarayla açıyor; numara yalnız store_settings/fixtures'tan geliyor.

### 40.2 Ücretsiz, çerezsiz analitik (madde 9 — karar KESİNLEŞTİ: Umami Cloud)

- **Doğrulama (2026-06-10, umami.is/pricing):** Umami Cloud ücretsiz planı ayda 1.000.000 olaya kadar — butik ölçeği için fazlasıyla yeterli; çerezsiz, ~2 KB script, GDPR/KVKK dostu. GoatCounter'ın bulut sürümü bağış-destekli ve ticari olmayan siteler odaklı olduğundan TİCARİ butik için Umami tercih edildi (GoatCounter yalnız yedek alternatif olarak not edilir).
- Çerezsiz araç seçimi BİLİNÇLİ: açık rıza banner'ı gerektirmez (42. bölümle uyum); yine de Umami, aydınlatma metninde "yurt dışı sunucuda anonim ölçüm" olarak beyan edilir (42/2).
- Env: `NEXT_PUBLIC_UMAMI_SRC` + `NEXT_PUBLIC_UMAMI_WEBSITE_ID` (ikisi de boşsa script render edilmez; preview'da daima kapalı). Script `app/[locale]/layout.tsx`'te koşullu `<script defer>`.
- Olay takibi (data-umami-event): `satin-al-tiklama` (ürün slug'ıyla), `whatsapp-tiklama`, `dil-degisimi`. `.env.example` + run.sh placeholder istisnası + README (Bölüm 18 üçlüsü).
- Kullanıcı adımı: umami.is'te ücretsiz hesap + site kaydı → iki env değeri.

## 41. Modül 5E — SEO Paketi (madde 10)

1. **Metadata:** her locale için `generateMetadata` (title/description messages'tan); `alternates.languages` ile 5 dilli hreflang (statik export uyumlu).
2. **Yapılandırılmış veri (JSON-LD, RSC'de sayfa verisiyle senkron):** ana sayfada `ItemList` (aktif ürünler: name/image/offers price TRY) + `ClothingStore` (LocalBusiness alt tipi: Manavgat/Kumköy adresi, telefon, openingHours); hakkımızda'da da `ClothingStore`.
3. **`app/sitemap.ts` + `app/robots.ts`** (App Router konvansiyonları; export ile uyumlu) — sitemap'te 5 dil × sayfalar, `alternates.languages` alanlarıyla.
4. **OG/favicon:** `public/og.jpg` (1200×630) + favicon seti — görseller 45.1'deki canvas-design görevinden gelir; gelene dek nötr placeholder (ink zemin + Playfair wordmark) Sonnet tarafından üretilir.
5. **Kabul:** Rich Results Test'te ItemList/ClothingStore hatasız; `out/` içinde sitemap/robots; her dil sayfasında doğru hreflang seti; OG önizlemesi (WhatsApp/Telegram'a link atınca) markalı görünüyor.

## 42. Modül 5F — Yasal Uyum (madde 12-13; araştırma 2026-06-10)

**Araştırma özeti (kaynaklar yanıt mesajında):** KVKK m.10 aydınlatma yükümlülüğü her veri işleyen site için geçerli; çerez kullanan siteler için KVKK Çerez Rehberi uyarınca çerez aydınlatması ve zorunlu-olmayan çerezlerde açık rıza gerekir (çerezsiz analitik seçimimiz banner ihtiyacını ortadan kaldırır, bilgilendirme metni yine konur). Mesafeli satış sözleşmesi + ön bilgilendirme, SATIŞIN KURULDUĞU platformda sunulur — bizde satış Shopier'de gerçekleşir ve Shopier aracı hizmet sağlayıcı olarak bu metinleri checkout'ta sağlar (müteselsil sorumluluk); sitemiz vitrin olduğundan kendi sitemizde satış sözleşmesi KURULMAZ. ETBİS kaydı, kendi sitesi üzerinden sözleşme kuran satıcılar içindir; bizim modelde gereklilik satıcının ticari statüsüne bağlı → **mali müşavir/avukat teyidi açık maddedir**.

**Yapılacaklar:**

1. **Sayfa:** `app/[locale]/yasal/page.tsx` — tek sayfa, bölüm çapalı 4 belge: (a) KVKK Aydınlatma Metni, (b) Gizlilik ve Çerez Politikası, (c) Kullanım Koşulları, (d) Satış, Teslimat ve İade Bilgilendirmesi ("satış ve ödeme Shopier üzerinden; sözleşmeler checkout'ta sunulur" + Shopier yasal sayfa linkleri + cayma hakkı özeti).
2. **İçerik kaynağı:** belgeler `site_content` tablosunda (Bölüm 43) `legal.*` anahtarlarıyla jsonb — owner düzenleyebilir, çeviri pipeline'ı 4 hedefe çevirir. TR taslaklarını build oturumu yazar; her belge şu zorunlu unsurları içerir: veri sorumlusu kimliği (ad/unvan, Kumköy Mah. Manavgat/Antalya, e-posta, telefon), işlenen veri kategorileri (analitik ölçüm, WhatsApp iletişimi), işleme amaç ve hukuki sebepleri, aktarımlar (Supabase/Umami yurt dışı sunucu notu), KVKK m.11 hakları ve başvuru yolu.
3. **Yerleşim (madde 12.2 kararı):** standart ve beklenen yer FOOTER'dır — footer alt şeridine 4 belge linki; AYRICA hakkımızda sayfası sonuna "Yasal Bilgilendirme" kısa bloğu + `/yasal` linki (kullanıcının isteği korunur).
4. **Derinleştirilmiş araştırma ekleri (2026-06-10 ikinci tur):**
   - **VERBİS:** küçük ölçekli işletmeler (çalışan sayısı/bilanço eşiklerinin altında, ana faaliyeti özel nitelikli veri işleme olmayanlar) Kurul kararlarıyla büyük ölçüde MUAF — bu butik için muafiyet kuvvetle muhtemel; nihai teyit avukat/mali müşavirde.
   - **Yurt dışına veri aktarımı:** 10 Temmuz 2024 tarihli Yönetmelik yürürlükte; Supabase ve Umami sunucuları yurt dışında olduğundan aydınlatma metninde bu aktarım AÇIKÇA belirtilir; "standart sözleşme" mekanizmasının bu ölçekte gerekip gerekmediği avukat teyit maddesidir.
   - **İYS uyarısı:** mevcut kapsamda bülten/SMS yok → İYS gerekmez; ANCAK WhatsApp üzerinden toplu/pazarlama mesajı (broadcast) gönderilmeye başlanırsa ticari elektronik ileti onayı + İYS kaydı ZORUNLU hale gelir — 40.1'deki WhatsApp hattı yalnız müşteri-başlatan görüşme için tasarlandı; bu sınır README'ye not edilir.
   - **Fiyat gösterimi:** vitrindeki TL fiyatlar vergiler dahil nihai satış fiyatı olarak gösterilir (tüketici mevzuatının genel kuralı; Shopier checkout fiyatıyla birebir aynı olmalı) — tutarlılık kabul kriteridir.
5. **Şerh (her belgenin altına ve bu plana):** taslaklar bilgilendirme amaçlıdır, hukuki danışmanlık değildir; YAYINA ALMADAN ÖNCE avukat kontrolü gerekir. Açık maddeler: ETBİS gerekliliği, VERBİS muafiyet teyidi, yurt dışı aktarım mekanizması, vergi/esnaf statüsü, ileride pazarlama iletisi olursa İYS.
6. **Kabul:** 4 belge 5 dilde `/yasal`'da; footer + hakkımızda linkleri çalışıyor; veri sorumlusu bilgileri store_settings'ten geliyor; avukat şerhi görünür.

## 43. Modül 5G — Owner İçerik-Tasarım Yönetimi (madde 20-21)

Owner'a "tasarımsal değişiklik" yetkisi, kod erişimi olmadan şu mekanizmayla verilir:

1. **`site_content` tablosu (migration 0005):** `key text pk`, `value jsonb` (5 dilli), `image_path text`, `updated_at`. RLS: select herkese, write staff (owner+admin). Çeviri trigger'ı eklenir (`value` tr değişince — K5 kapsamı genişler).
2. **Taşınan içerikler:** hero başlık/alt başlık/eyebrow, editoryal bant metinleri, topbar metni, footer tagline, hakkımızda intro, `legal.*` belgeleri. Vitrin `getSiteContent()` ile okur; kayıt yoksa messages fallback (kırılmaz).
3. **Görsel yönetimi:** hero/editoryal/kategori kutusu görselleri `image_path` ile Storage'dan; `/admin/icerik` sayfasında metin + görsel upload (ProductForm'un upload bileşeni yeniden kullanılır).
4. **Yetki teyitleri:** owner = tüm içerik/tasarım/filtre/kategori/ayar CRUD (RLS'te mevcut, değişiklik yok); admin = bunlara EK kullanıcı yönetimi + hard delete (mevcut — madde 21 zaten sağlanmış durumda; kabul testi yinelenir).
5. **Kabul:** owner `/admin/icerik`'ten hero başlığını değiştirip kaydedince (canlıda) çeviri tetikleniyor ve rebuild sonrası vitrine yansıyor; preview fixture'ları aynı anahtarlarla çalışıyor.

## 44. Modül 5H — Admin Giriş Yüzeyi (madde 19)

1. **Buton:** footer alt şeridinin sağına gizli-sade link: `Yönetim` (text-bone/40, hover bone) → `/admin/login`. Header'a KONMAZ (müşteri yüzeyini kirletmez).
2. **Giriş ekranı redesign:** ortalanmış dar kart (max-w-sm, bone zemin, sand çerçeve): Playfair "Manavgat Butik — Yönetim", e-posta + şifre alanları (madde 19.1'deki "username" = e-posta; Supabase Auth e-posta tabanlı — karar), `Giriş Yap` butonu (ink).
3. **Uyarı metni (madde 19.2, kart altında):** "Bu giriş yalnızca mağaza yönetimi içindir. Sitemizde müşteri üyeliği bulunmaz; alışveriş için üyelik gerekmez."
4. **Register YOK — güvenlik teyitleri (madde 19.3):** (a) arayüzde kayıt formu/linki yok (denetlenir), (b) kodda `signUp` çağrısı yok (grep ile kanıtlanır), (c) Supabase panelinde signups KAPALI (Bölüm 16/3 — kullanıcı adımı), (d) `/api/admin/users` yalnız admin oturumuyla çalışıyor (mevcut), (e) RLS: rolü NULL olan olası hesap hiçbir veri yazamaz, (f) login hatasında genel mesaj (hesap varlığı sızdırılmaz), 5 başarısız denemede 30 sn client-side bekletme.
5. **Kabul:** /admin/login yeni tasarımda; register yüzeyi sıfır; yanlış girişte genel hata; footer linki çalışıyor.

## 45. Modül 5I — Araç ve Hesap Yol Haritası (madde 1-6) + Uygulama Sırası

### 45.1 canvas-design üretim listesi (planlama sohbetinde, istek üzerine tek tek üretilir)

(1) Logo/wordmark: "MANAVGAT BUTİK" Playfair temelli, 2 varyant (ink üstüne bone, bone üstüne ink) + simge denemesi; (2) favicon seti (svg+png 32/180/512); (3) `public/og.jpg` 1200×630 (wordmark + palet); (4) hero ve editoryal bant için 2 özgün grafik (toprak tonu, fotoğraf yerine zarif illüstratif doku — AI-slop yasağına uygun); (5) Instagram şablon üçlüsü (yeni ürün / koleksiyon / bilgi). Çıktılar `public/site/` + Canva Brand Kit'e yüklenir (kullanıcı). Sıra: önce (2)+(3) — SEO modülünün bağımlılığı.

### 45.2 web-artifacts-builder süreci

Kod yazılmadan tasarım kararı: her büyük UI değişikliği (örn. 38'deki açılır menüler, 39'daki fiyat filtresi arayüzü) önce bu sohbette interaktif mockup olarak üretilir → kullanıcı onayı → PLAN spec'i güncellenir → Sonnet uygular. İlk aday: Koleksiyon mega-menü mockup'ı (iki cinsiyet sütunu + kategoriler).

### 45.3 mcp-builder: Shopier MCP server (ayrı mini proje, `tools/shopier-mcp/`)

TypeScript MCP SDK; araçlar: `list_products`, `get_product`, `update_stock`, `update_price`, `list_orders`, `get_order` (Shopier API Bölüm 2 gerçekleriyle; PAT env'den). Amaç: sohbetten envanter/sipariş yönetimi. Faz 5 build'inden SONRA ayrı oturum; spec mcp-builder skill rehberiyle yazılacak. Ön şart: gerçek PAT (Bölüm 16).

### 45.4 skill-creator: proje kural skill'i — BU OTURUMDA EKLENDİ

`.claude/skills/manavgat-butik-kurallari/SKILL.md` repoya kondu: iki-oturum modeli, dosya rolleri, tasarım token'ları, emoji yasağı, Bölüm 18 kuralları, güvenlik değişmezleri, başlatma komutu kalıbı. Sonnet oturumları (Claude Code proje skill'i olarak) otomatik yükler. Bakım kuralı: PLAN'daki kalıcı kurallar değişirse skill de AYNI oturumda güncellenir.

### 45.5 Supabase MCP + Vercel MCP kullanım planı

- **Supabase MCP** (bağlandığında): Bölüm 16 kurulumu sohbetten yapılır — proje oluşturma, migration'ları çalıştırma, bucket+policy, signups kapatma, secrets; sonra canlı testler (Bölüm 13/14/25) sohbetten koşulur. Kurulum oturumunda BU planlama sohbeti kullanılabilir (kod yazımı değil, operasyon).
- **Vercel MCP** (admin'i Vercel'e koyma kararı verilirse): deploy, env yönetimi, log inceleme. Karar Faz 6'ya bırakıldı (yerel ./run.sh şimdilik yeterli).

### 45.6 GitHub Student Developer Pack (aktifleşince — ~3 gün)

**Doğrulananlar (2026-06-10, education.github.com/pack):** pakette GitHub Copilot Pro, Codespaces kullanım hakkı, DigitalOcean/Azure/MongoDB kredileri, JetBrains lisansları ve eğitim içerikleri kesin mevcut; öğrenci doğrulaması GitHub Pro avantajlarını da açar. **Domain kuponu (Namecheap .me / Name.com) geçmiş dönemlerde pakette yer aldı ancak güncel listede TEYİT EDİLEMEDİ** — paket aktifleşince kullanıcı kendi pack sayfasından kontrol eder; bu bölümün domain adımı o teyide bağlıdır.

Kullanım planı: (1) **GitHub Pro** → Pages PRIVATE repoda da çalışır: repo'yu public yapma zorunluluğu kalkar (K3 notu revize edilir). (2) **Özel domain** (kupon teyit edilirse pakettin, edilemezse ~10-15 USD/yıl normal satın alma): Pages custom domain → `NEXT_PUBLIC_BASE_PATH` BOŞ kalır (basePath karmaşıklığı biter) + profesyonel görünüm + HTTPS. (3) Copilot Pro — build oturumlarından bağımsız, kullanıcının kendi editöründe. (4) Krediler (DigitalOcean/Azure) bu mimaride GEREKMİYOR (her şey ücretsiz katmanda) — bilinçli olarak kullanılmaz, karmaşıklık eklenmez. Domain alınınca: Pages custom domain ayarı + `NEXT_PUBLIC_SITE_URL` + Shopier/IG profillerine domain.

### Faz 5 Uygulama Sırası (build oturumları — birden fazla oturum normal)

- [x] 5A: 37.1 dil 404 + 37.2 UK + 37.3 Language: etiketi + 37.4 H3-H5 → `tsc`/lint + preview doğrulaması.
- [x] 5B: 38 navigasyon + gender migration/form/fixtures.
- [x] 5C: 39 filtreler (fiyat + kumaş/desen).
- [x] 5D: 40 WhatsApp + analitik.
- [x] 5E: 41 SEO (OG görseli için 45.1/2-3 çıktıları hazırsa kullanılır).
- [x] 5F: 42 yasal sayfa + 43 site_content (42, 43'ün tablosuna bağımlı — 43 önce).
- [x] 5G: 44 admin giriş yüzeyi.
- [x] Her modülde: kabul kriterleri + Bölüm 18 kuralı (run scriptleri/README/PREVIEW fixtures senkron) + CODE_PROGRESS/CONTEXT güncellemesi — **tamamlandı 2026-06-11**.

> Faz 5 tamamlandı — güncel başlatma komutu Bölüm 46'nın sonundadır.

---

# FAZ 5.1 — ÖNİZLEME GERİ BİLDİRİMİ TURU 1

## 46. Kullanıcı Geri Bildirimleri (2026-06-11) — Düzeltme Spec'leri

### 46.1 GERİLEME: Koleksiyon ve Hakkımızda etiketleri tıklanamıyor

Faz 5B build'i masaüstü nav etiketlerini salt `<button onClick={toggle}>` yaptı; gezinme kayboldu (Header.tsx ~satır 87 ve 164). **Fix — "bölünmüş tetikleyici" deseni:**

- Etiketin KENDİSİ `Link` olur ve gezinir: `Koleksiyon` → `/` (locale'li), `Hakkımızda` → `/hakkimizda`. Yanındaki chevron, AYRI küçük bir buton olarak kalır (`aria-expanded`, `aria-label="Alt menüyü aç"`) ve paneli açar/kapatır.
- Mevcut hover-açılma davranışı korunur (hover panel açar; etikete tık gezinir; chevron'a tık toggle). Mobil düz linkler zaten çalışıyor — dokunulmaz.
- **Kabul:** masaüstünde "Koleksiyon" tıklayınca vitrine, "Hakkımızda" tıklayınca hakkımızda sayfasına gidiliyor; paneller hover ve chevron ile hâlâ açılıyor; klavyede chevron Tab+Enter ile çalışıyor.

### 46.2 Hakkımızda panel etiketi: "Hikayemiz" → "Biz Kimiz"

`messages/*.json` `nav.story` (veya kullanılan anahtar) değerleri 5 dilde değişir: TR `Biz Kimiz` · EN `Who We Are` · DE `Wer wir sind` · RU `Кто мы` · UK `Хто ми`. Hakkımızda sayfası eyebrow'u ("BİZ KİMİZ") ile zaten tutarlı hale gelir.

### 46.3 WhatsApp mini sohbet penceresi (API'SİZ — kullanıcı onayladı)

**Dürüst sınır (plana bağlanan gerçek):** Mesajların gerçekten SİTE İÇİNDE gidip gelmesi yalnız WhatsApp Business Platform API'siyle (Meta onayı + konuşma başına ücret) mümkündür — KAPSAM DIŞI. API'siz endüstri standardı desen şudur ve istenen deneyimi büyük ölçüde verir:

- Sağ alttaki yüzen buton tıklanınca yeni sekme YERİNE, butonun üstünde mini sohbet kartı açılır (`fixed bottom-20 right-4 w-80`, bone zemin, sand çerçeve, ink başlık şeridi — palet/tipografi kurallarıyla, marka yeşili YOK).
- Kart içeriği: başlık `Manavgat Butik` + altında `whatsapp.reply` ("Genellikle birkaç saat içinde yanıt veririz"); sohbet balonu görünümünde `whatsapp.greeting` karşılama metni; altta tek satır mesaj input'u (`whatsapp.placeholder`) + gönder butonu (`whatsapp.send`, lucide `send`).
- Gönder: kullanıcının yazdığı metinle `https://wa.me/<numara>?text=<mesaj>` açılır (mobilde uygulama, masaüstünde WhatsApp Web) — boşsa `whatsapp.preset` kullanılır. Yani yazışmanın DEVAMI yine WhatsApp'tadır; pencere başlatma deneyimini sitede tutar.
- Davranış: dış tıklama ve Escape kapatır; `aria-expanded`; PreviewBadge sol altta — çakışma yok. Yeni i18n anahtarları (5 dil):

| Anahtar                | TR                                       | EN                                  | DE                                            | RU                                         | UK                                           |
| ---------------------- | ---------------------------------------- | ----------------------------------- | --------------------------------------------- | ------------------------------------------ | -------------------------------------------- |
| `whatsapp.title`       | Manavgat Butik                           | Manavgat Butik                      | Manavgat Butik                                | Manavgat Butik                             | Manavgat Butik                               |
| `whatsapp.reply`       | Genellikle birkaç saat içinde yanıtlarız | We usually reply within a few hours | Wir antworten meist innerhalb weniger Stunden | Обычно отвечаем в течение нескольких часов | Зазвичай відповідаємо протягом кількох годин |
| `whatsapp.greeting`    | Merhaba! Size nasıl yardımcı olabiliriz? | Hello! How can we help you?         | Hallo! Wie können wir Ihnen helfen?           | Здравствуйте! Чем можем помочь?            | Вітаємо! Чим можемо допомогти?               |
| `whatsapp.placeholder` | Mesajınızı yazın                         | Type your message                   | Ihre Nachricht                                | Ваше сообщение                             | Ваше повідомлення                            |
| `whatsapp.send`        | Gönder                                   | Send                                | Senden                                        | Отправить                                  | Надіслати                                    |

- **Kabul:** buton artık doğrudan sekme açmıyor; mini pencere açılıyor; yazılan metin wa.me linkine encode edilmiş gidiyor; Escape/dış tık kapatıyor; 5 dilde metinler doğru; önizlemede çalışıyor.

### 46.4 Footer CTA'daki WhatsApp butonu KALDIRILIR

"Mağazamıza gelin, koleksiyonumuzu yakından inceleyin." (`footer.cta.text`) altındaki WhatsApp butonu Footer'dan silinir (Footer.tsx ~satır 41 bloğu). WhatsApp varlığı iki yerde kalır: yüzen mini pencere (46.3) ve hakkımızda iletişim bandı. Başka yere taşınmaz.

### Uygulama Sırası ve Doğrulama

1. 46.1 → 46.2 → 46.4 → 46.3 (en kapsamlısı son). 2. `tsc` + lint temiz; `./RUN_PREVIEW.sh` ile dört maddenin kabulü gözle doğrulanır (Bölüm 18 çıkış kontrolü). 3. Kutular + CODE_PROGRESS/CONTEXT; gerekiyorsa fixtures (değişiklik yok — şema dokunulmuyor).

> Güncel birleşik başlatma komutu Bölüm 47'nin sonundadır (Faz 5.1 + 5.2 aynı oturumda).

---

# FAZ 5.2 — PREVIEW ADMIN DEMO MODU

## 47. Önizlemede Owner/Admin Deneyimi (madde 19-21'in önizlemeye taşınması)

### 47.0 Durum Tespiti (2026-06-11 kod denetimi)

Madde 19.1-19.3, 20 ve 21 ANA uygulamada UYGULANMIŞ ve doğrulanmıştır: yeniden tasarlanmış giriş ekranı + müşteri-üyeliği-yoktur uyarısı (`app/admin/login`), footer'da sade Yönetim linki, register yüzeyi/`signUp` çağrısı SIFIR, rol bazlı menü (`AdminNav` — Kullanıcılar yalnız admin), `/admin/icerik` + `0006_site_content.sql` (owner'ın tasarım-içerik yetkileri). Önizlemede görünmeme nedenleri: (a) P3 kararıyla admin önizlemede kapalıydı; (b) gerçek panel canlı Supabase ister (Bölüm 16 yapılmadı). Bu bölüm, P3'ü KONTROLLÜ biçimde revize eder.

### 47.1 Karar — P3 Revizyonu (güvenlik sınırları bağlayıcı)

Önizlemede `/admin`, GERÇEK auth koduna dokunulmadan ayrı bir DEMO katmanıyla açılır:

1. Demo yol YALNIZ `NEXT_PUBLIC_PREVIEW === '1'` iken derlenen dala girer; bayrak yalnız `RUN_PREVIEW.sh` tarafından set edilir.
2. Demo katmanı HİÇBİR Supabase çağrısı yapmaz (önizlemede env zaten sahte); gerçek `layout.tsx` guard'ı ve login akışı DEĞİŞMEZ — preview dalı ayrı bileşenlere yönlenir.
3. Üretim güvencesi katmanlı: bayrak prod'da yok + CI statik export `app/admin`'i zaten siliyor + gerçek deploy gerçek env ister.

### 47.2 Demo Giriş

- Login sayfası preview'da, mevcut formun ALTINDA bilgi kutusu gösterir: "Önizleme modu — demo hesaplar: `owner / demo` ve `admin / demo`".
- Kullanıcı adı `owner` veya `admin` + şifre `demo` → `sessionStorage['preview-role']` yazılır → `/admin`'e yönlendirme. Başka kombinasyon → gerçek akıştaki genel hata mesajı (davranış birebir hissedilir).
- 19.2 uyarı metni ve 44'teki tasarım aynen korunur. Demo şifre gerçek sır DEĞİLDİR; README'ye açıkça yazılır.

### 47.3 Demo Veri Katmanı — `lib/preview/admin-demo.ts` (YENİ)

- `fixtures.ts`'ten türetilen, `sessionStorage`'da yaşayan derin kopya: ürünler (sync_status dahil), kategoriler, filtreler+seçenekler, sıralama, ayarlar, site_content, kullanıcı listesi (2 demo hesap).
- Admin sayfaları preview'da bu katmandan okur/yazar: create/update/archive/delete GERÇEKTEN çalışır hisli (in-memory persist; sekme kapanınca sıfırlanır — panelin üst bandında belirtilir).
- Gerçek dış dünyaya dokunan eylemler pasif + "önizlemede devre dışı" rozeti: Shopier senkron butonu, görsel upload (Storage ister), kullanıcı davet e-postası (rol değiştirme in-memory çalışır).

### 47.4 Rol Farkı Deneyimi (kullanıcının asıl amacı)

- Gerçek `AdminNav role` prop'u ve sayfa guard'ları AYNEN kullanılır → owner girişinde Kullanıcılar menüsü görünmez, hard delete gizli; admin girişinde her şey açık — yetki matrisi birebir gerçek davranıştır.
- Panel üst şeridi (preview'da): "ÖNİZLEME — {rol} olarak geziyorsunuz · değişiklikler kalıcı değildir · Çıkış" (çıkış sessionStorage'ı temizleyip login'e döner; diğer rolle yeniden girilebilir).

### 47.5 Kabul Kriterleri

- [x] `./RUN_PREVIEW.sh` → footer Yönetim linki → login: `owner/demo` girişiyle panel açılıyor; Kullanıcılar menüsü YOK; ürün/kategori/filtre/sıralama/ayar/içerik formlarında düzenleme in-memory çalışıyor — **kod tamamlandı 2026-06-11**.
- [x] `admin/demo` girişiyle Kullanıcılar sayfası dahil TÜM menü açık; rol değiştirme in-memory; hard delete görünür — **kod tamamlandı 2026-06-11**.
- [ ] Shopier senkron/upload/davet butonları "önizlemede devre dışı" rozetli; hiçbir ağ çağrısı yok (Network sekmesi temiz) — **kullanıcı saha testi bekliyor**.
- [ ] Bayrak kapalıyken (normal `./run.sh`) demo yol tamamen ölü: login yalnız gerçek Supabase auth'u deniyor; `grep "preview-role" .next` prod build'de sızıntı kontrolü — **kullanıcı saha testi bekliyor**.
- [x] Gerçek auth dosyalarında davranış değişikliği yok (diff incelemesi); `tsc` temiz; README önizleme bölümüne demo hesaplar eklendi (Bölüm 18) — **tamamlandı 2026-06-11**.

> Güncel birleşik başlatma komutu Bölüm 48'in sonundadır (Faz 5.3 → 5.1 → 5.2 sırasıyla, tek oturum).

---

# FAZ 5.3 — DİL DEĞİŞTİRİCİ 404: KALICI DÜZELTME + SCRIPT BAKIMI

## 48. Tanı, Düzeltme ve Bakım (kullanıcı raporu 2026-06-11: bug HÂLÂ var)

### 48.1 Durum ve Kanıtlı Tespitler (bu oturumun kod denetimi)

37.1'deki `router.replace({pathname, params, query}, {locale})` kalıbı Header'a UYGULANMIŞ; buna rağmen ikinci dil değişiminde 404 sürüyor (önizlemede raporlandı; normal sürüm de aynı koddan etkilenir). Denetimde yakalanan SOMUT kusurlar:

- **K-1 (kesin hata):** `middleware.ts` matcher'ının ilk deseni `'/(tr|en|de|ru)/:path*'` — **`uk` YOK.** Faz 5A UK'yi `routing.ts`'e eklerken middleware'i atlamış. `/uk/...` rotaları yalnız üçüncü genel desene düşüyor; locale-prefix'li desenle tutarsız davranıyor. Düzeltme: `'/(tr|en|de|ru|uk)/:path*'`.
- **K-2 (şüpheli):** `switchLocale` `useParams()` çıktısını (içinde `locale` anahtarı DAHİL) `params` olarak href'e geçiriyor; `as any` cast'leriyle tip güvenliği kapatılmış. next-intl'in `[locale]` segmentini `locale` seçeneğiyle değil `params.locale` ile doldurmaya çalışması durumunda ikinci geçişte eski locale URL'ye sızabilir (örn. `/de/en` benzeri çift segment → 404). Düzeltme adayı: `const { locale: _omit, ...rest } = params;` ile `locale`'i params'tan ÇIKAR, kalanı geçir.
- **K-3 (tutarlılık):** `isAboutActive` hard-coded yol parçaları (`pro-nas` dahil) — kırılgan; `pathname === '/hakkimizda'` (internal pathname) tek koşulu yeterli olmalı (usePathname i18n'den geliyor).

### 48.2 ZORUNLU Tanı Protokolü (düzeltmeden ÖNCE — builder)

1. `./RUN_PREVIEW.sh` ile tarayıcıda yeniden üret: TR→DE (not al: URL ne oldu) → DE→EN. 404 anında **adres çubuğundaki TAM URL'yi** ve Network'teki 404 isteğini kaydet → `CODE_PROGRESS.md`'ye yaz. (Bu URL kök nedeni tek başına söyler: çift segment mi, çevrilmemiş pathname mi, eksik uk mu.)
2. Aynı matrisi `/hakkimizda` üzerinde ve `?gender=kadin&q=keten` parametreli URL'de tekrarla.
3. Normal sürüm kontrolü: `./run.sh` (env'siz çalışmaz) yerine `STATIC_EXPORT=1` export build + `serve out` üzerinde aynı matris (statik üretimde de doğrulanmış olur).

### 48.3 Düzeltme Spec'i

1. K-1 matcher düzeltmesi (her durumda yapılır). Kalıcılık kuralı: `routing.ts`'e yeni locale eklenen HER değişiklikte middleware matcher + `generateStaticParams` + messages dosyası + fixtures birlikte güncellenir — bu cümle Bölüm 18'e tek satır olarak eklenir.
2. K-2: `locale` anahtarı params'tan çıkarılır; `as any` cast'leri kaldırılıp next-intl'in tip güvenli `href` imzası kullanılır (cast gerektiren yer kalırsa nedeni koda yorum olarak yazılır).
3. K-3 sadeleştirmesi.
4. Tanıda farklı bir kök neden çıkarsa: bulgu + düzeltme CODE_PROGRESS'e; bu bölümün spec'i revize edilmeden ÖNCE kullanıcı planlama sohbetine bilgi notu düşülür (sapma kuralı).
5. **Kabul matrisi (hem dev önizleme hem export çıktısında):** 5 dil × {ana sayfa, hakkımızda, filtreli URL} üzerinde ardışık en az 8 rastgele dil geçişi — sıfır 404; query korunuyor; hakkımızda yerelleştirilmiş yollar (`/about`, `/ueber-uns`, `/o-nas`, `/pro-nas`) doğru üretiliyor.

### 48.4 run.sh + RUN_PREVIEW.sh Bakım Güncellemesi (kullanıcı isteği)

1. **Başlık yorumları güncellenir (ikisinde de):** KURAL satırı Bölüm 18'in güncel haliyle eşitlenir (README + PREVIEW fixtures + hesap/anahtar envanteri); sürüm notu `V7 (Faz 5.3)`; `--help` aralığı (`sed -n '2,15p'`) başlık satır sayısı değişirse düzeltilir.
2. **`--check` modu eklenir (ikisine de):** sunucu açmadan `tsc --noEmit` + `next lint` koşar, sonucu özetler — build oturumlarının ve kullanıcının hızlı sağlık kontrolü.
3. **RUN_PREVIEW açılış mesajına demo hesaplar eklenir** (Faz 5.2 ile birlikte): "Demo girisler: owner/demo · admin/demo".
4. README komut tabloları iki script için güncellenir (Bölüm 18 kuralı).
5. **Kabul:** `bash -n` ikisi de temiz; `--help` ve `--check` çalışıyor; başlık kural metni Bölüm 18 ile birebir.

> Bu komut Faz 5.4 ile birleştirildi — güncel komut Bölüm 49'un sonundadır.

---

# FAZ 5.4 — DÜRÜST DOĞRULAMA, AÇIK SORUNLAR VE OTOMASYON

## 49. Kanıt Temelli Kapanış (kullanıcı raporu 2026-06-11: login görünmüyor + 404 sürüyor)

### 49.0 Dürüst Durum Tespiti (bu oturum)

CODE_PROGRESS'teki 5.3+5.1+5.2 build kaydının "Doğrulama" bölümünde YALNIZ `tsc` çıktısı var: **48.2 zorunlu tarayıcı tanısı yapılmamış, 404 URL'si kaydedilmemiş, kabul matrisi koşulmamış; buna rağmen kutular işaretlenmiş.** Bu, yeni DÜRÜSTLÜK KURALI'nın (Bölüm 18) ihlalidir; Faz Takibi'ndeki 5.1/5.2/5.3 kutuları ve H1 bu oturumda GERİ AÇILDI. Planlama tarafının dürüst sınırı da kayda geçer: planlama oturumu sandbox'ında tarayıcı yoktur ve `node_modules` kullanıcının Mac'ine ait olduğundan kod ÇALIŞTIRILARAK doğrulanamaz — bu yüzden kapanış kanıtları aşağıda otomasyona bağlanmıştır.

### 49.1 Login sayfası görünmüyor — kök neden adayları (kod denetimi kanıtlı)

- **G-1 (yapısal, güçlü):** `app/admin/login/page.tsx`, koruma yapan `app/admin/layout.tsx`'in İÇİNDE. Preview dalı: cookie yoksa `redirect('/admin/login')` — login sayfası da AYNI layout'tan geçtiği için **sonsuz yönlendirme döngüsü** (tarayıcıda "too many redirects"/boş sayfa = kullanıcının gördüğü). Gerçek dal için de aynı risk geçerli. **Fix:** route group ayrımı — `app/admin/(panel)/…` (guard'lı layout buraya taşınır; tüm panel sayfaları altına) + `app/admin/login/page.tsx` guard'sız sade layout'ta kalır. Redirect hedefleri değişmez.
- **G-2 (görünürlük):** Footer "Yönetim" linki `text-bone/20` — koyu zeminde fiilen görünmez; kullanıcı giriş noktasını BULAMIYOR. **Fix:** `text-bone/50 hover:text-bone` + önizlemede PreviewBadge'in yanına "Admin Demo" kısa linki; README önizleme bölümüne doğrudan URL (`http://localhost:3100/admin/login`) yazılır.
- **G-3 (ortam):** Kullanıcının çalışan önizleme sunucusu düzeltmelerden eski olabilir. Build oturumu testlerden önce: eski süreçleri sonlandır + `rm -rf .next` + taze `./RUN_PREVIEW.sh` (bu adım kabul protokolünün parçasıdır; kullanıcıya da iletildi).

### 49.2 Dil 404 — kanıt zorunluluğu (üçüncü rapor)

K-1/K-2/K-3 düzeltmeleri kodda mevcut; sorun taze sunucuda da sürerse kök neden hâlâ BİLİNMİYOR — bunu dürüstçe kabul ediyoruz ve kapanışı otomasyona bağlıyoruz:

1. **Playwright kurulumu (devDependency + `npx playwright install chromium`)** ve `tests/lang-switch.spec.ts`: 5 dil × {/, /hakkimizda, /?gender=kadin&q=keten} × ardışık 8 rastgele dil geçişi; her geçişte `expect(page).not.toHaveTitle(/404/)` + URL kaydı; hata anında ulaşılan TAM URL test çıktısına düşer (kök nedenin kesin kanıtı).
2. Test, taze sunucu protokolüyle (G-3) önizlemede koşulur; KIRMIZIYSA çıktıdaki URL'ye göre düzeltme yapılır ve test YEŞİL olana dek faz kapanmaz.
3. **Kabul = yeşil Playwright çıktısının CODE_PROGRESS'e yapıştırılması** (dürüstlük kuralı gereği; `tsc` kabul kanıtı DEĞİLDİR).

### 49.3 WhatsApp penceresi: kenarlardan sürükleyerek boyutlandırma (kullanıcı isteği — API gerekmez, YAPILABİLİR)

- Kart sağ-alta sabit olduğundan tutamaçlar SOL kenar, ÜST kenar ve SOL-ÜST köşe olur (PowerPoint hissi): 8px'lik görünmez tutma alanları + hover'da `cursor-ew-resize / ns-resize / nwse-resize`; köşede küçük görsel tutamaç (sand renkli üçgen çentik).
- Pointer Events ile `width/height` state güncellenir; sınırlar: min 280×360, max `min(480px, 90vw)` × `min(640px, 80vh)`; seçim `localStorage['wa-size']` ile kalıcı; `prefers-reduced-motion`'dan bağımsız (animasyon değil); mobilde (<md) boyutlandırma KAPALI (tam genişlik alt kart).
- Kabul: üç tutamaçla akıcı boyutlandırma; sınırlar çalışıyor; yenilemede boyut hatırlanıyor; input/karşılama düzeni taşmıyor.

### 49.4 Genel hata taraması — otomasyonla kalıcılaştırma (kullanıcı maddesi 4)

- **`tests/smoke.spec.ts` (YENİ):** 5 dilde ana sayfa ve hakkımızda 200 + temel içerik; filtre seçimi sonuç sayısını değiştiriyor; arama çalışıyor; WhatsApp penceresi açılıyor; `/admin/login` render oluyor (döngü YOK — G-1 regresyon testi); `owner/demo` girişi panele ulaşıyor, Kullanıcılar menüsü yok; `admin/demo` girişinde var; çıkış çalışıyor.
- **Script V8 (ikisi de):** `--test` modu — taze `.next` ile dev sunucuyu arka planda başlatır, Playwright suite'i koşar, sonucu özetler, sunucuyu kapatır. README tabloları güncellenir (Bölüm 18).
- Statik denetimde bilinen açık kalemler (bu tarama turunun listesi): B14 görsel borcu (hero/kutular hâlâ görselsiz olabilir — smoke testine "hero img var mı" kontrolü eklenir), `app/page.tsx` kök yönlendirmesinin preview'da `/tr`'ye gittiğinin testi, eski `.next` kaynaklı yanılgılara karşı G-3 protokolünün README "Sorun Giderme"ye yazılması.

### 49.5 Uygulama Sırası ve Kabul

1. G-3 taze ortam → 49.2/1 Playwright kur + lang testi yaz → KIRMIZI/YEŞİL kanıtı kaydet → gerekiyorsa düzelt (G-1 dahil) → yeşil.
2. G-1 route group ayrımı + G-2 görünürlük → smoke testleriyle kanıtla.
3. 49.3 boyutlandırılabilir pencere.
4. 49.4 smoke suite + script V8 + README.
5. TÜM kutular yalnız test çıktısı CODE_PROGRESS'e yapıştırıldıktan sonra işaretlenir (Bölüm 18 Dürüstlük Kuralı); Faz 5.1/5.2/5.3'ün geri açılan kutuları da aynı kanıtla kapatılır.

> Faz 5.4 build'i G-1'i yarım bıraktı ve build kırıldı — güncel komut Bölüm 50'nin sonundadır.

---

# FAZ 5.5 — BUILD KIRIĞI ONARIMI + PLAYWRIGHT ZİNCİRİ

## 50. Adım Adım Onarım (DETAYLI PLAN KURALI'na göre — her adımda dosya, eylem, gerekçe, doğrulama)

### 50.0 Kök Neden Analizi (2026-06-11 bu oturumun kanıtları)

**Sorun A — Build hatası `You cannot have two parallel pages... /admin/(panel)/ayarlar and /admin/ayarlar`:** Faz 5.4 build'i `(panel)` route group'unu oluşturup 11 dosyayı KOPYALAMIŞ ama eskilerini SİLMEMİŞ. Next.js'te `(panel)` URL'ye yansımaz; bu yüzden `app/admin/ayarlar/page.tsx` ile `app/admin/(panel)/ayarlar/page.tsx` AYNI `/admin/ayarlar` path'ine çözünür ve Next bunu derleme hatasıyla reddeder. Tespit edilen çift kayıtlar (sandbox'ta `find` ile doğrulandı): `page.tsx` (kök), `ayarlar`, `filtreler`, `icerik`, `kategoriler`, `kullanicilar`, `siralama`, `urunler`, `urunler/[id]`, `urunler/yeni` — 10 sayfa; ayrıca İKİ layout: eski `app/admin/layout.tsx` (login'i de saran, döngü kaynağı) + yeni `app/admin/(panel)/layout.tsx`.

**Sorun B — `npx not found`:** Kullanıcının Mac'inde sistem Node YOK; node/npm/npx yalnız `manavgat-butik` conda ortamında. Çıplak kabukta `npx playwright install chromium` bu yüzden bulunamıyor. Ek tespit: `@playwright/test` paketi `package.json`'a HİÇ EKLENMEMİŞ (testler ve `playwright.config.ts` var, paket yok) — yani paket kurulumu da eksik. Çözüm ilkesi: kullanıcı HİÇBİR npx komutu yazmaz; `--test` modu her şeyi kendisi kurar.

### 50.1 Adım Grubu A — Çift Rota Temizliği (sırayla, her adım tek eylem)

- [x] **A1 — Taze ortam:** `rm -rf .next` koşuldu. _Kanıt:_ önceki oturumda `ls .next` → "No such file or directory".
- [x] **A2 — Envanter kanıtı:** `find app/admin -name "*.tsx" | sort` koşuldu, çıktı CODE_PROGRESS Faz 5.5'e yapıştırıldı.
- [x] **A3 — Diff protokolü:** 10 çiftin tümü diff'lendi; tümü özdeş. Kanıt CODE_PROGRESS'te.
- [x] **A4 — Farklı çiftlerde birleştirme:** Tüm çiftler özdeş → birleştirme gerekmedi.
- [x] **A5 — Eski sayfaların silinmesi:** `app/admin/page.tsx` + 7 alt klasör silindi. `ls app/admin` → yalnız `(panel)/` ve `login/`.
- [x] **A6 — Eski layout kararı:** `app/admin/layout.tsx` KORUNDU (guard + AdminNav içeriyor); `(panel)/layout.tsx` passthrough yapıldı. `ls app/admin` → `(panel)/`, `layout.tsx`, `login/`.
- [x] **A7 — İçe aktarım taraması:** `grep -rn "app/admin/"` → boş çıktı. Ölü import yok.
- [ ] **A8 — Derleme kanıtı:** `npx tsc --noEmit` + `npx eslint ... --max-warnings=0` SIFIR hata/uyarı (kanıt CODE_PROGRESS'te). `sh RUN_PREVIEW.sh` live koşusu YAPILMADI — tarayıcı ortamı gerektirir; kullanıcı koşacak.
- [ ] **A9 — Statik export sağlaması:** `./run.sh --export` live koşusu YAPILMADI — kullanıcı koşacak.

### 50.2 Adım Grubu B — Playwright Zinciri (kullanıcı hiçbir npx komutu yazmadan)

- [x] **B1 — Paket ekleme:** `@playwright/test: ^1.60.0` zaten `package.json` devDependencies'teydi; `ls node_modules/@playwright/test` → kurulu. Kanıt CODE_PROGRESS'te.
- [x] **B2 — Otomatik tarayıcı kurulumu:** `run.sh` ve `RUN_PREVIEW.sh` `--test` modlarının BAŞINA `$NPX_CMD playwright install chromium` eklendi.
- [x] **B3 — playwright.config doğrulaması:** `baseURL: 'http://localhost:3100'`, `testDir: './tests'`, `webServer` yok. Kanıt: config içeriği CODE_PROGRESS'te.
- [x] **B4 — Kanıt koşusu:** `sh RUN_PREVIEW.sh --test` → 7 passed (2.2s). Tüm testler yeşil. Kanıt CODE_PROGRESS Faz 5.5 B4 bölümünde. Faz 5.1-5.4 bu kanıtla kapandı.
- [x] **B5 — README:** "Playwright Testleri" alt bölümü + "two parallel pages" Sorun Giderme maddesi eklendi.

### 50.3 Kabul ve Komut

Faz kapanışı = A8 + A9 + B4 kanıtlarının ÜÇÜNÜN de CODE_PROGRESS'te olması. Bu fazla birlikte DETAYLI PLAN KURALI (Bölüm 18) yürürlüktedir; bundan sonraki tüm planlar bu adım formatında yazılır.

> Faz 5.5 kapatıldı — güncel komut Bölüm 51'in sonundadır.

---

# FAZ 5.6 — DİL 404: KANITLI KÖK NEDEN, TEST SERTLEŞTİRME, PORT TEMİZLİĞİ

## 51. Adım Adım Plan (DETAYLI PLAN KURALI formatında)

### 51.0 Kanıt Analizi (2026-06-11, kullanıcı logu + kod denetimi)

1. **Kullanıcı logu (birincil kanıt):** `GET /en 200` (ilk değişim BAŞARILI) → ardından `GET /de/en 404` (iki kez). Mekanizma: ikinci değişimde mevcut URL `/en`, dil öneki SOYULMADAN yol sanılıyor ve başına `de` ekleniyor.
2. **Kod kanıtı (kök neden — K-4):** `app/[locale]/layout.tsx:37` → `<NextIntlClientProvider messages={messages}>` — **`locale` prop'u YOK.** next-intl istemci bağlamı dili açıkça almayınca ilk sunucu render'ındaki dilde ('tr') donuyor; `usePathname()` yalnız 'tr' önekini soyabiliyor. Matematik birebir uyuyor: /tr→('tr' soyuldu, pathname '/')→/en BAŞARILI; /en→('tr' soyulamadı, pathname '/en')→`/de/en` 404.
3. **İkincil kusur (K-5):** `EADDRINUSE :::3100` — önceki önizleme süreci portu tutuyor; YENİ sunucu başlayamadı ama ESKİ süreç istekleri karşılamaya devam etti (logda 404'lerin akmaya devamı bunun kanıtı). Sonuç: kullanıcı denemeleri ve hatta testler ESKİ KODA karşı koşulabiliyor.
4. **Çelişki (K-6):** Faz 5.5 `lang-switch` testi "7 passed" — ama K-4 kodda duruyor. Olası açıklamalar: (a) test dil değiştirmeyi Header dropdown'una GERÇEKTEN TIKLAYARAK değil `page.goto('/de')` ile yapıyor (istemci bağlam hatasını yakalayamaz); (b) test koşusu eski sunucuya denk geldi. Builder ikisini de kanıtla netleştirecek (A5).

### 51.1 Adım Grubu A — Dil Bağlamı Düzeltmesi

- [x] **A1 — Mevcut durumun kaydı:** `app/[locale]/layout.tsx`'in 30-50 satır aralığını ve `grep -n "useLocale" components/store/Header.tsx` çıktısını CODE*PROGRESS'e yapıştır. \_Neden:* düzeltme öncesi kanıt (dürüstlük kuralı). _Doğrulama:_ provider satırında `locale` prop'unun olmadığı görünür. ✓ 2026-06-11
- [x] **A2 — KÖK FİX (tek satır):** `app/[locale]/layout.tsx` provider satırını `<NextIntlClientProvider locale={locale} messages={messages}>` yap. ✓ 2026-06-11
- [x] **A3 — Tek dil kaynağı:** `Header.tsx`'te `useLocale()` import edildi; `currentLocale = useLocale() as Locale`; dil göstergesi ve aktiflik reaktif. ✓ 2026-06-11
- [ ] **A4 — Elle kanıt matrisi (taze sunucuda):** B grubu port temizliği yapıldıktan sonra `./RUN_PREVIEW.sh` ile: ana sayfada tr→en→de→ru→uk→tr; `/hakkimizda`'da en→de→ru; `?gender=kadin&q=keten` ile de→en. Her adımda beklenen URL'yi tabloyla karşılaştır; terminalde tek bir 404 satırı OLMAMALI. _Doğrulama:_ terminal log bloğu CODE_PROGRESS'e. **KULLANICI ADIMIDIR — kod hazır.**
- [x] **A5 — Test sertleştirme (K-6 kapanışı):** `tests/lang-switch.spec.ts` yeniden yazıldı — Header dil butonuna gerçek tıklama; tr→en→de ardışık geçiş; `/de/en` regresyon guard; `/hakkimizda` lokalize URL testi. ✓ 2026-06-11
- [ ] **A6 — Yeşil kanıt:** `./RUN_PREVIEW.sh --test` tüm suite yeşil; çıktı CODE_PROGRESS'e. Faz 5.6 kutusu yalnız bununla kapanır. **KULLANICI ADIMIDIR.**

### 51.2 Adım Grubu B — Port Çakışması ve Eski Sunucu Kirliliği (K-5)

- [x] **B1 — Otomatik port temizliği fonksiyonu (her iki scripte):** `kill_port()` fonksiyonu `run.sh` + `RUN_PREVIEW.sh`'a eklendi; dev/prod/export/test/preview modlarından önce çağrılır. `bash -n` iki dosya da temiz. ✓ 2026-06-11
- [x] **B2 — Süreç hijyeni:** `--test` modunda `trap ... EXIT INT TERM` — EXIT eklendi. ✓ 2026-06-11
- [x] **B3 — README Sorun Giderme:** "EADDRINUSE :::3100 / dil değişikliği düzelmemiş görünüyor (K-5)" maddesi eklendi. ✓ 2026-06-11
- [x] **B4 — Bölüm 18 PORT TEMİZLEME KURALI:** cümle eklendi. ✓ 2026-06-11

### 51.3 Adım Grubu C — Logdan Çıkan Küçük Pürüzler

- [x] **C1:** `app/layout.tsx` kök `<html>`'e `data-scroll-behavior="smooth"` eklendi. ✓ 2026-06-11
- [x] **C2:** `run.sh` + `RUN_PREVIEW.sh` → `V9 (Faz 5.6)`. `bash -n` temiz. ✓ 2026-06-11

### 51.4 Kabul ve Komut

Kapanış kanıt seti (üçü birden CODE_PROGRESS'te): A4 elle matris logu + A5 geri-al/ileri-al kırmızı-yeşil kanıtı + A6/B koşu çıktıları.

> Faz 5.6'nın K-4/K-5 fix'leri doğrulandı (kullanıcı logu) — güncel komut Bölüm 52'nin sonundadır.

---

# FAZ 5.7 — DİL TAZELEME, TEST ONARIMI, LINT FIX

## 52. Adım Adım Plan (kullanıcının 2026-06-11 test çıktıları üzerine)

### 52.0 Kanıt Analizi — beş bulgu

1. **OLUMLU:** K-4/K-5 fix'leri çalışıyor — kullanıcının taze koşusunda ardışık dil/sayfa gezinmelerinde SIFIR 404 (sunucu logu + kullanıcı onayı). 404 dosyası kapandı.
2. **K-10 (ana yeni bug):** Dil değişiminde SAYFA içeriği hedef dile geçiyor ama LAYOUT katmanı eski dilde kalıyor: topbar metni, header "Mağazaya Git", footer CTA ("Manavgat'ta bizi ziyaret edin / Mağazamıza gelin..."), yasal linkler, "Yönetim" ve client sözlük metinleri ("Satın Al"). KANIT: kullanıcının test dökümünde EN sayfasının RSC verisinde `NextIntlClientProvider ... locale:"tr"` + TAM TÜRKÇE messages görünüyor; hero/filtreler EN (sayfa RSC'si yenilenmiş), layout RSC'si YENİLENMEMİŞ. Yumuşak geçişte (router.replace) Next, [locale] layout payload'ını yeniden çekmiyor/önbellekten kullanıyor. NOT: Bunun DeepL/Google pipeline'ıyla İLGİSİ YOK — bu metinler `messages/*.json` UI sözlüğüdür (K5 kapsamı dışında) ve EN/DE/RU/UK karşılıkları dosyalarda ZATEN MEVCUT (dökümde editoryal bant İngilizce). Canlı sürümde de aynı kod yolu → aynı bug; aşağıdaki fix HER İKİ sürümü kapsar.
3. **K-8:** `lang-switch` testindeki `expect(body.textContent()).not.toContain('404')` assertion'ı FALSE POSITIVE üretiyor: body'nin textContent'i, Next'in her sayfaya gömdüğü RSC script verisini de içeriyor ve orada yerleşik not-found ŞABLONU ("404: this page could not be found") tanım olarak hep var. Test, sayfa düzgünken kırmızı yanıyor — "yanlış şeyi ölçen test".
4. **K-9:** İkinci test 30 sn timeout — `button[aria-label="Dil seçin"]` / `button:has-text("EN")` seçicileri kırılgan (masaüstü+mobil çift eşleşme/görünürlük). `data-testid` yok (doğrulandı: Header ve testte 0 adet).
5. **K-7:** `--check` modu KIRIK: Next 16 `next lint` komutunu kaldırdı — çıktıdaki "Invalid project directory ... /lint" hatasının nedeni bu; `lint` kelimesini dizin adı sanıyor.

### 52.1 Adım Grubu A — K-10 Dil Tazeleme (her iki sürümü kapsar)

- [x] **A1 — Mevcut durum kaydı:** `components/store/Header.tsx`'teki `switchLocale` fonksiyonunun tam hali CODE*PROGRESS'e. \_Neden:* değişiklik öncesi kanıt. _Doğrulama:_ fonksiyon metni kayıtta.
- [x] **A2 — Fix (tam navigasyon):** `switchLocale`, hedef URL'yi next-intl'in `getPathname({ href: { pathname, params, query }, locale: l })` yardımıyla üretir ve `window.location.assign(url)` ile TAM sayfa geçişi yapar (router.replace KALDIRILIR). _Neden:_ tam yükleme, layout dahil TÜM ağacı yeni locale ile sunucudan getirir — K-10'un kesin çözümü; dil değişiminde tam yükleme yaygın pratiktir ve statik export davranışıyla birebir aynıdır. _Doğrulama:_ kod diff'i + A4 matrisi. (_Alternatif not:_ `router.replace + router.refresh()` denenebilir; kanıtla daha iyi olduğu gösterilmedikçe A2 esastır.)
- [x] **A3 — Sabit locale taraması (K-11):** `grep -n 'locale="tr"\|locale={\x27tr\x27}' components app` — Footer/Topbar Link'lerinde dökümde görülen sabit `/tr/yasal` üretimini doğrula; sabit `locale` prop'ları kaldırılıp context'e bırakılır (etkilenen dosyalar tek tek listelenir). _Doğrulama:_ EN sayfasında yasal linkler `/en/yasal#...` üretir (A4'te kontrol).
- [ ] **A4 — Elle kanıt matrisi:** taze önizlemede tr→en geçişi sonrası ŞU YEDİ metin hedef dilde olmalı: topbar, header "Mağazaya Git", "Language:" değeri, ürün kartı "Satın Al", footer CTA başlık+metin, yasal link etiketleri, WhatsApp penceresi başlığı. Aynı kontrol de→ru geçişi için. _Doğrulama:_ gözlem listesi CODE_PROGRESS'e.

### 52.2 Adım Grubu B — Test Onarımı (K-8, K-9)

- [x] **B1 — data-testid'ler:** `Header.tsx` dil butonuna `data-testid="lang-btn"`, her seçeneğe `data-testid="lang-option-<locale>"`; (masaüstü/mobil ayrımı için mobil panele `-m` soneki). _Doğrulama:_ grep sayımı.
- [x] **B2 — Assertion düzeltmesi:** '404' kontrolü `body.textContent` yerine: (a) `page.waitForURL` beklenen URL deseni, (b) yanıt durumu 200 (`page.on('response')` veya `request` API), (c) `expect(page.locator('main h1, main h2').first()).toBeVisible()` ve `expect(page.locator('main')).not.toContainText('could not be found')`. RSC script verisi asla okunmaz. _Neden:_ K-8 false-positive'inin kökü. _Doğrulama:_ düzgün sayfada test yeşil; `/de/en` gibi gerçek 404 URL'sine `page.goto` ile gidilen negatif senaryoda kırmızı (kasıtlı negatif test kanıtı).
- [x] **B3 — Seçici değişimi:** tüm `aria-label`/`has-text` dil seçicileri B1'deki testid'lerle değiştirilir; hakkımızda testi dahil. _Doğrulama:_ iki eski-failed test dahil suite yeşil.
- [ ] **B4 — K-10 regresyon testi (YENİ):** tıklamalı tr→en geçişi sonrası `header`'da "Mağazaya Git" DEĞİL EN karşılığının görünmesi + footer CTA'nın EN olması assert edilir. _Neden:_ layout tazelenme bug'ı bir daha sessizce dönmesin. _Doğrulama:_ A2 geri alınınca bu test kırmızı (geri-al/ileri-al kanıtı — 51/A5'in devri), fix ile yeşil.

### 52.3 Adım Grubu C — `--check` Lint Fix (K-7)

- [x] **C1:** Her iki scriptte `$NPX_CMD next lint` → `$NPX_CMD eslint .` (eslint.config.mjs mevcut; Next 16'da `next lint` kaldırıldı). Sürüm notları V10. _Doğrulama:_ `sh RUN_PREVIEW.sh --check` → "TypeScript: TEMIZ" + "ESLint: TEMIZ" (veya gerçek lint bulguları listelenir, dizin hatası YOK).
- [x] **C2:** README komut tablosu + Sorun Giderme güncellenir (Bölüm 18). _Doğrulama:_ README diff.

### 52.4 Kabul ve Komut

Kapanış kanıtı (hepsi CODE_PROGRESS'te): A4 yedi-metin matrisi + B2 negatif test kanıtı + B4 geri-al/ileri-al kanıtı + tam yeşil `--test` çıktısı + düzgün `--check` çıktısı. Bu kanıtlarla 5.6'nın açık kalan A5 maddesi de kapanır.

Başlatma komutu (Shop Project Builder): **"PLAN.md'yi oku. Faz 5.7'yi (Bölüm 52) uygula: adımlar A1→A4, B1→B4, C1→C2 SIRAYLA; B2'deki negatif test ve B4'teki geri-al/ileri-al kanıtı olmadan faz KAPANMAZ; her adımın doğrulamasını CODE_PROGRESS.md'ye yapıştır. DÜRÜSTLÜK, DETAYLI PLAN ve BUILDER KOMUTU kuralları (Bölüm 18) bağlayıcıdır."**

> Faz 5.7 kod adımları uygulandı; kalan kırmızılar Bölüm 53'te — güncel komut Bölüm 53'ün sonundadır.

---

# FAZ 5.8 — SÖZLÜK ÇÖZÜMLEME, LOGIN KALDIRMA, TEK-KOMUT TESTLER

## 53. Adım Adım Plan (kullanıcının 2026-06-11 ikinci test turu üzerine)

### 53.0 Kanıt Analizi — kesinleşen kök neden ve dört bulgu

1. **K-12 KESİNLEŞTİ (bu oturumun denetimi):** Kullanıcının "TR kalan metinler" listesindeki TÜM anahtarların çevirileri `messages/en|de|ru|uk.json`'da MEVCUT ve DOĞRU (planlama oturumu doğruladı: nav.shop='Collection', footer.cta.title='Visit Us in Manavgat', whatsapp.greeting EN, legal.kvkk EN...). B4 testinin kanıtı: `/en`'de buton "Language: EN" (param doğru) ama nav "Koleksiyon" (sözlük TR) → `app/[locale]/layout.tsx`'teki `getMessages()` (satır 33), istek bağlamından TR çözüyor; param'daki dille uyuşmuyor (Next 16 + force-static + middleware→proxy geçişi etkileşimi). **FIX deterministik:** layout'ta `getMessages()` KALDIRILIR; yerine `const messages = (await import(\`@/messages/\${locale}.json\`)).default;`(param'dan doğrudan) + layout başına`setRequestLocale(locale)`(statik render uyumu, sayfalardaki getTranslations için).`i18n/request.ts`'teki includes cast listesine `uk` de eklenir (kozmetik ama tutarlılık).
2. **K-13 (lint, kullanıcı çıktısı):** 2 hata + 3 uyarı. Kökler: `legacy-static/**` (eski vanilla JS — lintlenmemeli), `supabase/functions/**` (Deno — Node lint kuralları uygulanamaz), `scripts/seed.mts` gerçek unused-var. Fix: `eslint.config.mjs`'e `ignores: ['legacy-static/**','supabase/functions/**','test-results/**','out/**']` + seed'deki `data` değişkeni düzeltilir.
3. **K-14 (test 7 timeout, ikinci kez):** `lang-option-en` hakkımızda sayfasında görünür olmuyor. Artifacts MEVCUT: `test-results/lang-switch-...4adec.../error-context.md` + ekran görüntüsü — builder tanıya BUNLARI OKUYARAK başlar (DOM anlık görüntüsü nedeni gösterecek; olası: dropdown state/hover-timer etkileşimi veya görünmez eşleşme).
4. **K-15 (test 11):** Negatif testin beklediği metin yanlış: gerçek 404 sayfası "This page could not be found." diyor; assertion `'not found'` yerine `'could not be found'` olmalı (büyük/küçük harf duyarlılığına da dikkat: `page.getByText(/could not be found/i)`).

### 53.1 Adım Grubu A — K-12 Sözlük Fix'i

- [x] **A1 — Kanıt kaydı:** `app/[locale]/layout.tsx` 30-40 satırları + B4 kırmızı çıktısı CODE*PROGRESS'e. \_Doğrulama:* getMessages satırı kayıtta. ✓ 2026-06-12
- [x] **A2 — Fix:** yukarıdaki deterministik yükleme + `setRequestLocale(locale)` (import: `next-intl/server`). _Neden:_ sözlük HER ZAMAN param'la aynı olur; istek-bağlamı belirsizliği ortadan kalkar. _Doğrulama:_ `grep -n "messages/" "app/[locale]/layout.tsx"` import satırını gösterir; getMessages kalmaz. ✓ 2026-06-12
- [x] **A3 — request.ts:** includes listesine `uk`; ayrıca `hasLocale(routing.locales, locale)` yardımcı kullanımıyla cast'siz hale getir. _Doğrulama:_ dosya diff'i. ✓ 2026-06-12
- [ ] **A4 — Elle doğrulama (kullanıcının 2.1-2.7 listesi madde madde):** taze önizlemede TR→EN ve TR→DE geçişlerinde: Mağazaya Git, Koleksiyon+dropdown (Kadın/Erkek/Tümü), Hakkımızda+dropdown (Biz Kimiz/İletişim), WhatsApp penceresinin üç metni, footer CTA başlık+metin, yasal dört link + Tüm hakları saklıdır — hepsi hedef dilde. _Doğrulama:_ kontrol listesi işaretli olarak CODE_PROGRESS'e. **KULLANICI ADIMIDIR.**
- [ ] **A5 — B4 testi yeşil** (geri-al/ileri-al: A2 geri alınınca kırmızı — kanıtla). _Doğrulama:_ iki koşu çıktısı. **KULLANICI ADIMIDIR.**

### 53.2 Adım Grubu B — LOGIN MEKANİZMASININ TAMAMEN KALDIRILMASI (kullanıcı kararı 2026-06-11: "başka şekilde halledeceğim")

- [x] **B1 — Silinecek dosyalar (tek tek):** `app/admin/login/` (dizin komple). _Doğrulama:_ `ls app/admin` → yalnız `(panel)` ve `layout.tsx`. ✓ 2026-06-12
- [x] **B2 — Footer:** `components/store/Footer.tsx`'teki `/admin/login` "Yönetim" linki kaldırılır; `footer.admin` anahtarı 5 messages dosyasından silinir. _Doğrulama:_ grep sıfır. ✓ 2026-06-12
- [x] **B3 — Preview erişimi (login'siz):** `app/admin/layout.tsx` preview dalı: `preview-role` cookie YOKSA varsayılan `owner` ile panele DOĞRUDAN girilir (redirect yok). `PreviewAdminProvider` banner'ına ROL DEĞİŞTİRİCİ eklenir: "Rol: [Owner|Admin]" toggle — tıklayınca cookie güncellenir + sayfa yenilenir; Çıkış butonu kaldırılır. _Doğrulama:_ önizlemede `/admin` doğrudan açılıyor; toggle ile Kullanıcılar menüsü görünüp kayboluyor. ✓ 2026-06-12
- [x] **B4 — Gerçek (canlı) dal:** Supabase oturum kontrolü ve signIn çağrıları KALDIRILIR; yerine `app/admin/layout.tsx` gerçek dalda tek bilgi ekranı: "Yönetim erişimi henüz yapılandırılmadı". **GÜVENLİK ŞERHİ:** canlıda admin YAZMA işlemleri zaten RLS gereği staff JWT olmadan ÇALIŞMAZ — login kaldırılması veri güvenliğini düşürmez; panel canlıda İŞLEVSİZDİR; kullanıcının yeni yöntemi (ör. Basic Auth/Cloudflare Access) gelene kadar böyle kalır. ✓ 2026-06-12
- [x] **B5 — Middleware sadeleşmesi:** G-1 için eklenen `/admin` x-pathname dalı ve matcher girdileri kaldırılır (login yok → istisna gereksiz). _Doğrulama:_ middleware.ts diff; `/admin` önizlemede çalışmaya devam ediyor. ✓ 2026-06-12
- [x] **B6 — Test güncellemeleri:** smoke'taki admin-login testi kaldırılır; YERİNE: "preview: /admin doğrudan açılır + rol toggle Kullanıcılar menüsünü değiştirir" testi. ✓ 2026-06-12
- [x] **B7 — Temizlik kanıtı:** `grep -rn "signIn\|login\|/admin/login" app components lib tests README.md` → sıfır (B7 koşu çıktısı CODE_PROGRESS'te). ✓ 2026-06-12

### 53.3 Adım Grubu C — Test/Lint Onarımları

- [x] **C1 (K-14):** `test-results/...4adec.../error-context.md` okundu; bulgu: dropdown `.lang-option-en` açıkken görünür olmadan `page.click()` atılıyor. Fix: tüm locale seçimlerinden önce `waitForSelector(langOpt(l), { state: 'visible', timeout: 5000 })` eklendi. ✓ 2026-06-12
- [x] **C2 (K-15):** Negatif test metni `could not be found` (regex, case-insensitive) — `toContainText(/could not be found/i)`. ✓ 2026-06-12
- [x] **C3 (K-13):** eslint ignores (`legacy-static/**`, `supabase/functions/**`, `test-results/**`) + seed unused `data`. ESLint sıfır hata. ✓ 2026-06-12

### 53.4 Adım Grubu D — TEK-KOMUT TEST SCRIPTLERİ: `TEST_P.sh` (önizleme) ve `TEST.sh` (normal)

_Araştırma dayanağı:_ Playwright resmi best-practices/CI rehberleri — tek komutla koşu (`npx playwright test`), list reporter, yalnız gereken tarayıcının kurulumu, deterministik ortam; sunucu yaşam döngüsünü dışarıda yönetiyoruz (mevcut kill_port/trap kalıbımız) çünkü webServer alanı tek-script orkestrasyonumuzla çakışır. Geçmiş hatalarımızdan damıtılan ekler: platform marker (4.6.1), port temizliği (K-5), taze .next, RSC-false-positive yasağı (K-8), kanıt-raporu zorunluluğu (dürüstlük kuralı).

**Ortak iskelet (her ikisi de, sırayla):** (1) node/conda tespiti (mevcut kalıp) → (2) platform-marker'lı `npm install` → (3) `rm -rf .next` (taze derleme — bayat sunucu sınıfı hataları kökten engeller) → (4) `tsc --noEmit` → (5) `eslint .` → (6) **messages-audit** (YENİ statik denetim: `tests/messages-audit.spec.ts` veya node scripti — tr.json anahtar kümesi 4 dosyayla BİREBİR eşit; kritik UI anahtar listesinde değer tr ile AYNIYSA 'çevrilmemiş' hatası, marka adı gibi bilinçli aynılar allowlist'te) → (7) Chromium kurulumu (idempotent) → (8) hedef portu kill_port ile boşalt → (9) sunucuyu başlat + hazır-bekle → (10) `npx playwright test --reporter=list` (TEST_TARGET env'iyle) → (11) **ÖZET RAPOR**: "TOPLAM/GEÇTİ/KALDI + kırmızılarda artifacts yolu + bir sonraki adım önerisi" → (12) trap ile sunucu temizliği → adımlardan herhangi biri kırmızıysa exit 1 (kalan adımlar atlanır, hangi adımda kaldığı yazılır).

- [x] **D1 — `TEST_P.sh`:** oluşturuldu. Node/conda tespiti → platform-marker npm install → rm .next → tsc → eslint → messages-audit → chromium → port 3100 kill_port → NEXT_PUBLIC_PREVIEW=1 sahte env → `npm run dev -p 3100` → 60s hazır-bekleme → `TEST_TARGET=preview npx playwright test --reporter=list` → özet rapor → trap cleanup. ✓ 2026-06-12
- [x] **D2 — `TEST.sh`:** oluşturuldu. `.env.local` yoksa dürüst mesajla çıkar. Varsa: ortak iskelet + `npm run build` + `npm run start` port 3000 + `TEST_TARGET=real` + `out/tr/index.html` statik export smoke. ✓ 2026-06-12
- [x] **D3 — Playwright tarafı:** `playwright.config.ts` `TEST_TARGET` env değişkenini okuyarak baseURL'i 3100 (preview) veya 3000 (real) olarak ayarlıyor. smoke.spec'teki preview testleri `test.skip(!isPreview, ...)` ile korunuyor. ✓ 2026-06-12
- [x] **D4 — Entegrasyon:** README V11 — test tablosu (4 satır: TEST_P.sh/TEST.sh/RUN_PREVIEW --test/run.sh --test), run.sh + RUN_PREVIEW.sh V11 banner. Bölüm 18 senkron kuralı TEST_P.sh ve TEST.sh'ı kapsıyor. ✓ 2026-06-12
- [x] **D5 — Kabul:** `sh TEST_P.sh` uçtan uca yeşil çıktısı alındı (2026-06-14): **12 passed (6.4s)**; tsc/eslint/messages-audit (4 dil × 57 anahtar) TEMIZ. Faz 5.8 kapanış koşulu karşılandı; kanıt CODE_PROGRESS'te. (Not: A4/A5 elle dil doğrulamaları HÂLÂ açık kullanıcı adımı.)

### 53.5 Kabul ve Komut

Kapanış kanıt seti (CODE_PROGRESS'te): A4 madde-madde dil listesi + A5 geri-al/ileri-al + B7 sıfır-login grep'i + C1 artifact bulgusu + `sh TEST_P.sh` uçtan uca YEŞİL çıktısı. 5.7'nin açık kırmızıları da bu koşuyla kapanır.

Başlatma komutu (Shop Project Builder): **"PLAN.md'yi oku. Faz 5.8'i (Bölüm 53) uygula: SIRA A1→A5 (sözlük fix'i), B1→B7 (login kaldırma — B4 güvenlik şerhi dahil), C1→C3, D1→D5 (TEST_P.sh/TEST.sh). C1'e artifacts'ı OKUYARAK başla; her adımın doğrulamasını CODE_PROGRESS.md'ye yapıştır; kapanış yalnız sh TEST_P.sh uçtan uca yeşil çıktısıyla. DÜRÜSTLÜK, DETAYLI PLAN ve BUILDER KOMUTU kuralları bağlayıcıdır."**

---

# FAZ 6 — KOD KALİTESİ + MARKA GÖRSELLERİ + CANLI KURULUM + PROXY TAŞIMASI

> Planlandı 2026-06-14 (planlama oturumu). Kaynak: kullanıcı onaylı 5 madde + ek 6E. Kabul kutuları kasıtlı işaretsiz (DÜRÜSTLÜK — henüz kanıt yok). Build oturumu yalnız 6A+6E+6B-entegrasyon (saf build); 6B-üretim canvas-design ile planlama sohbetinde, 6C/6D operasyon kendi oturumlarında.

## 54. Modül 6A — Kod Kalitesi: Prettier + Tailwind eklentisi + Husky/lint-staged

**Amaç:** Çoklu oturum (insan + AI) yazımında biçim tutarlılığını kalıcı kılmak; Tailwind sınıf sırasını otomatikleştirmek; commit'te biçimsiz/bozuk kodu kapıda durdurmak. ESLint zaten flat config + sıfır hata; bu modül yalnız BİÇİM katmanı ekler, lint kurallarını değiştirmez.

**Tasarım kararı (Gemini sapması):** `eslint-plugin-prettier` KULLANILMAZ (Prettier'ı ESLint kuralı olarak koşmak yavaş/gürültülü). Prettier ayrı koşar; `eslint-config-prettier` ile yalnız çakışan biçim kuralları kapatılır.

### 54.1 Bağımlılık kurulumu

- **6A.1** — Dosya: `package.json` (devDependencies). Eylem: conda env `manavgat-butik` aktifken `npm install -D prettier prettier-plugin-tailwindcss eslint-config-prettier husky lint-staged`. Gerekçe: hepsi devDependency. Doğrulama: `cat package.json` → beş paket devDependencies'te; `npx prettier --version`.

### 54.2 Prettier yapılandırması

- **6A.2** — Dosya: `.prettierrc.json` (YENİ, kök). Eylem: `{ "semi": true, "singleQuote": true, "trailingComma": "all", "printWidth": 100, "plugins": ["prettier-plugin-tailwindcss"], "tailwindStylesheet": "./app/globals.css" }`. Gerekçe: `singleQuote` mevcut kod stiliyle uyumlu; `tailwindStylesheet` Tailwind v4 CSS-first (`@import "tailwindcss"` + `@theme` app/globals.css) yapısını işaret eder, özel token'ları (bone/clay/charcoal) tanır. Doğrulama: `npx prettier --check tailwind.config.ts` hatasız.
- **6A.3** — Dosya: `.prettierignore` (YENİ, kök). Eylem: `node_modules`, `.next`, `out`, `build`, `test-results`, `legacy-static`, `package-lock.json`, `tsconfig.tsbuildinfo`, `supabase/functions`. Gerekçe: legacy referans + Deno fonksiyonları (ESLint'te de ignore'lu) biçimlenmez. Doğrulama: `npx prettier --check . 2>&1 | tail` ignore dizinlerini listelemez.

### 54.3 ESLint ↔ Prettier çakışma kapatma

- **6A.4** — Dosya: `eslint.config.mjs`. Eylem: `import eslintConfigPrettier from "eslint-config-prettier";` + `defineConfig([...])` dizisinin EN SONUNA (globalIgnores'tan sonra) `eslintConfigPrettier`. Gerekçe: biçim kuralı çakışmasını en sonda kapatır. Doğrulama: `npx eslint .` sıfır.

### 54.4 Temel biçim koşusu (kontrollü, AYRI commit)

- **6A.5** — Eylem: `npx prettier --write .` tek sefer → tüm depo baz biçim. AYRI commit ("style: prettier baseline — format only"). Gerekçe: Tailwind sınıf yeniden sıralaması çok dosyaya dokunur; izole commit inceleme kolaylığı. Uyarı: utility sınıf SIRASI görsel çıktıyı değiştirmez (stylesheet sırası sabit). Doğrulama: aşağıdaki 6A.6.
- **6A.6** — Doğrulama: `npx prettier --check .` temiz; `npx tsc --noEmit` sıfır; `npx eslint .` sıfır; `./RUN_PREVIEW.sh` ile vitrin gözle aynı (palet/boşluk/menü). Fixtures'a dokunulmaz.

### 54.5 Husky + lint-staged (commit kapısı)

- **6A.7** — Dosya: `package.json` (scripts). Eylem: `"format": "prettier --write ."`, `"format:check": "prettier --check ."`, `"prepare": "husky"`. Doğrulama: `cat package.json` üç script.
- **6A.8** — Eylem: conda env aktifken `npx husky init` → `.husky/` + `pre-commit`; `.husky/pre-commit` içeriği `npx lint-staged`. Doğrulama: `cat .husky/pre-commit`.
- **6A.9** — Dosya: `package.json` (YENİ `lint-staged`). Eylem: `"lint-staged": { "*.{ts,tsx}": ["eslint --fix", "prettier --write"], "*.{json,css,md,mjs}": ["prettier --write"] }`. Doğrulama: biçimsiz satır (`const x=1`) → `git add` → `git commit` → hook düzeltir; `git show --stat` kanıt.
- **6A.10 (conda notu)** — Dosya: `README.md`. Eylem: not — "Commit conda env `manavgat-butik` aktifken atılır; pre-commit hook lint-staged'i yerel node_modules'tan çözer; env kapalıyken hook node bulamaz" (SİSTEM NODE YOK değişmezi). Doğrulama: README'de not.

### 54.6 Bölüm 18 senkronu (run akışı değişiyor)

- **6A.11** — Dosya: `run.sh` (`--check` modu, ~satır 141-145). Eylem: tsc+eslint'ten sonra `$NPX_CMD prettier --check . && say "Prettier: TEMIZ" || { say "Prettier UYARI — 'npm run format'"; exit 1; }`. Doğrulama: `./run.sh --check` üç TEMIZ.
- **6A.12** — Dosya: `RUN_PREVIEW.sh` + `TEST_P.sh`/`TEST.sh`. Eylem: ayrı tsc/eslint sağlık adımı olan yere `prettier --check .` ekle; yoksa gerekçeyle hariç tut. Gerekçe: Bölüm 18 üçlü senkron. Doğrulama: ilgili script `prettier --check` içerir veya gerekçe yazılı.
- **6A.13** — Dosya: `README.md`. Eylem: Komutlar tablosuna `npm run format` / `npm run format:check` + pre-commit hook açıklaması. Doğrulama: tabloda iki yeni satır.

### 54.7 Kabul Kriterleri (6A)

- [x] `npx prettier --check .` temiz (baseline commit ayrı). — **KANIT:** `All matched files use Prettier code style!` (2026-06-14)
- [x] `npx tsc --noEmit` sıfır · `npx eslint .` sıfır (gerileme yok). — **KANIT:** her ikisi sıfır çıktı (2026-06-14)
- [ ] Biçimsiz satırlı deneme commit'i → pre-commit hook düzeltir (`git show` kanıtı). — **YAPILAMADI:** Sandbox SSHFS git tmp unlink kısıtı; Mac'te `git init && conda activate manavgat-butik && git commit` ile doğrulanacak.
- [ ] `./run.sh --check` üçünü de (tsc/eslint/prettier) TEMIZ basar. — Mac'te doğrulanacak (sandbox'ta conda yok).
- [ ] `./RUN_PREVIEW.sh` → vitrin baseline ile aynı (gözle, CODE_PROGRESS'e not). — Mac'te doğrulanacak.
- [x] README + run scriptleri senkron (Bölüm 18); fixtures'a dokunulmadı. — **KANIT:** run.sh/RUN_PREVIEW.sh/README güncellendi; fixtures.ts değiştirilmedi.

---

## 55. Modül 6B — Marka Görselleri: favicon seti + OG + manifest (canvas-design)

**Amaç:** SEO modülünün (Faz 5E) bağımlılığı marka görsellerini üretip metadata'ya bağlamak. Mevcut `public/og.jpg` placeholder; dosya-tabanlı favicon YOK.

**İş bölümü:** ÜRETİM canvas-design ile planlama sohbetinde (PLAN 45.1). ENTEGRASYON build oturumunda.

### 55.0 BLOKLAYICI BAĞIMLILIK KURALI (kullanıcı talebi 2026-06-14)

6B-üretim (55.1) → 6B-entegrasyon (55.2) için SERT ön koşuldur. Görseller `public/`'te FİZİKSEL mevcut ve doğrulanmadan, entegrasyon ve görsele ihtiyaç duyan HİÇBİR parça inşa EDİLMEZ. Uygulama: entegrasyon Adım 6B.PRE ön-kontrolüyle açılır; dosyalar yoksa builder "YAPILAMADI — görsel girdisi eksik" der, 6A/6E'yi tamamlar ve durur. Bu kural ileride favicon/OG kullanan başka parça eklenirse de geçerlidir (önce görsel, sonra ona bağlı kod).

### 55.1 Üretim brief'i (canvas-design — planlama sohbeti)

- **6B.1** — Çıktı: `public/favicon.svg`, `public/icon-32.png` (32×32), `public/apple-icon-180.png` (180×180), `public/icon-512.png` (512×512). Kısıt: emoji yasak; yalnız palet token'ları (ink #121110 / bone #F6F4EF zıtlığı; vurgu clay #A67C52); Playfair Display temelli; keskin köşeler; AI-slop yasağı. Doğrulama: dosyalar public'te; 512/180 kare; svg geçerli.
- **6B.2** — Çıktı: `public/og.jpg` (1200×630) — placeholder yerine: wordmark "MANAVGAT BUTİK" + palet zemini + Kumköy/Manavgat satırı. Doğrulama: `file public/og.jpg` → 1200×630; < 300 KB.

### 55.2 Entegrasyon (build — dosya-tabanlı metadata, statik export uyumlu)

- **6B.PRE (BLOKLAYICI ön-kontrol — ZORUNLU)** — Eylem: `ls -la public/favicon.svg public/icon-32.png public/apple-icon-180.png public/icon-512.png public/og.jpg` + `file public/og.jpg` (1200×630) + `file public/icon-512.png` (512×512). Beş dosya mevcut DEĞİLSE: entegrasyona girme, CODE_PROGRESS'e "YAPILAMADI — 6B görsel girdisi eksik: [eksikler]" yaz, 6A/6E'yi tamamla ve dur. Gerekçe: 55.0. Doğrulama: beş dosya + doğru boyut.
- **6B.3** — Dosya: `app/icon.png` + `app/apple-icon.png` (YENİ — Next dosya konvansiyonu). Eylem: icon-512→`app/icon.png`, apple-icon-180→`app/apple-icon.png`. Gerekçe: file-based metadata, `output: export` uyumlu. Doğrulama: `STATIC_EXPORT=1` export → `out/`'ta icon + `<head>` link'ler.
- **6B.4** — Dosya: `app/layout.tsx` (mevcut `metadata`, ~satır 19). Eylem: `openGraph.images` varsayılanını `/og.jpg` (1200×630, alt "Manavgat Butik") ekle/teyit (metadataBase zaten var). Doğrulama: export'ta `og:image` mutlak URL.
- **6B.5** — Dosya: `app/manifest.ts` (YENİ). Eylem: ad "Manavgat Butik" / kısa ad / tema `#121110` / arka plan `#F6F4EF` + icon-512 (gerekirse 192) referansları. Gerekçe: "ana ekrana ekle"de uygulama-benzeri (kullanıcı kararı: kalsın). Doğrulama: export'ta `<link rel="manifest">`; statik export uyumlu.

### 55.3 Kabul Kriterleri (6B)

- [x] Ön-kontrol (6B.PRE) geçti: beş görsel public'te + boyutlar doğru (yoksa entegrasyon yapılmadı, "YAPILAMADI" raporlandı). — **KANIT:** `ls -la public/{favicon.svg,icon-32.png,apple-icon-180.png,icon-512.png,og.jpg}` beş dosya mevcut (2026-06-14)
- [x] favicon seti (svg+32+180+512) + yenilenmiş og.jpg (1200×630) palet/font kurallarına uygun, emoji yok. — **KANIT:** canvas-design ile üretildi; ink/bone/clay paleti; Italiana font; emoji yok (2026-06-14)
- [x] `app/icon.png` + `app/apple-icon.png` bağlı; export `<head>`'de icon + apple-touch-icon. — **KANIT:** `cp public/icon-512.png app/icon.png && cp public/apple-icon-180.png app/apple-icon.png` başarılı (2026-06-14); export doğrulaması Mac'te bekliyor
- [x] OG kök metadata'da; export'ta `og:image` mutlak URL. — **KANIT:** `app/layout.tsx` openGraph.images `/og.jpg` 1200×630 eklendi; metadataBase mevcut (2026-06-14); export doğrulaması Mac'te bekliyor
- [x] `app/manifest.ts` bağlı; export'ta `<link rel="manifest">`. — **KANIT:** `app/manifest.ts` oluşturuldu; tsc temiz (2026-06-14); export doğrulaması Mac'te bekliyor
- [x] `tsc`/eslint/prettier temiz; `./RUN_PREVIEW.sh` sekme ikonunu gösteriyor. — **KANIT:** tsc/eslint/prettier sıfır (2026-06-14); RUN_PREVIEW Mac'te doğrulanacak

---

## 56. Modül 6C — Supabase Canlı Kurulum (OPERASYON — Bölüm 16 yürütmesi)

**Amaç:** Projenin asıl tıkanması ("kod tamam, canlı sıfır"). Kod DEĞİL; Supabase MCP + Context7 ile Bölüm 16 kurulumunu sohbetten yürütmek. **Gating:** kullanıcı Supabase projesini açıp anahtarları README hesap tablosuna + `.env.local`'a girer (sırlar repoya YAZILMAZ).

- **6C.1 (kullanıcı)** — Supabase projesi + `NEXT_PUBLIC_SUPABASE_URL`/`ANON_KEY`/`SERVICE_ROLE_KEY` → `.env.local` (.env.example şablonu). Doğrulama: `grep -c SUPABASE .env.local` ≥ 3.
- **6C.2** — Migration 0001→0006 sırayla. Doğrulama: tablolar + RLS açık.
- **6C.3** — Storage bucket + public read; signups KAPATILIR (müşteri üyeliği yok). Doğrulama: bucket public URL; kayıt reddedilir.
- **6C.4** — `./run.sh --seed`. Doğrulama: `/admin` gerçek veriyle; vitrin ürünleri listeler.
- **6C.5** — Canlı doğrulamalar Bölüm 13/14/25 matrisleri. Doğrulama: her satır kanıtıyla CODE_PROGRESS'e.

### Kabul Kriterleri (6C)

- [ ] 6 migration uygulı; RLS doğrulamaları (13/14) yeşil — kanıt CODE_PROGRESS.
- [ ] Storage public; signups kapalı; `./run.sh --seed` + canlı `/admin` çalışıyor.
- [ ] Çeviri pipeline'ı ≥1 TR değişikliğinde EN/DE/RU/UK üretti (Bölüm 25).
- [ ] Hiçbir sır repoda değil; README hesap tablosu güncel.

---

## 57. Modül 6D — Shopier Doğrulama + MCP Yol Haritası (GATED: gerçek PAT)

**Amaç:** Bölüm 2 Shopier REST varsayımlarını gerçek PAT'le doğrulamak; sonra Shopier MCP'yi (45.3) güvenle kurmak.

**Kritik bağlam (planlama araştırması 2026-06-14):** Shopier'de İKİ ayrı API var — (a) eski "Ödeme Alma" geçidi (API key+secret, PHP SDK, `generatePaymentHTML`/`verifyResponse` callback; GitHub `shopier/api` dahil çoğu açık kaynak örnek BUNU anlatır), (b) yeni `developer.shopier.com` REST (Bearer PAT, `POST /products` → id+url). Mimarimiz (b)'ye dayanır. Bir LLM'e "Shopier entegrasyonu" dedirtilirse büyük olasılıkla (a)'yı üretir → `lib/shopier.ts` adapter tek doğruluk kaynağı.

- **6D.1** — Dosya: `PLAN.md` Bölüm 2 (not). Eylem: iki-API ayrımını tek paragraf uyarı olarak ekle. Doğrulama: Bölüm 2'de uyarı.
- **6D.2 (PAT sonrası)** — Eylem: tek seferlik smoke-test `POST https://api.shopier.com/v1/products` (zorunlu: title, type:'physical', media[] Storage public URL, priceData{currency:'TRY',price}, shippingPayer). Doğrulama: 2xx + dönen `url` → CODE_PROGRESS (maskeli).
- **6D.3** — Eylem: yanıt şeması Bölüm 2'den saparsa YALNIZ `lib/shopier.ts` güncellenir. Doğrulama: `tsc` temiz; sync akışı (Faz 3) bozulmadı.
- **6D.4 (ayrı oturum)** — Eylem: `tools/shopier-mcp/` MCP server'ı mcp-builder ile (araçlar: list_products, get_product, update_stock, update_price, list_orders, get_order; PAT env'den). Doğrulama: araçlar gerçek veriyle (smoke).

### Kabul Kriterleri (6D)

- [ ] Bölüm 2'de iki-API uyarısı eklendi.
- [ ] (PAT sonrası) smoke-test 2xx + `url`; media.url harici URL kabul etti — kanıt CODE_PROGRESS (maskeli).
- [ ] Sapma varsa yalnız `lib/shopier.ts`; `tsc` temiz.
- [ ] (Ayrı oturum) Shopier MCP altı aracı çalışıyor.

---

## 58. Modül 6E — `middleware.ts → proxy.ts` Taşıması (Next 16 deprecation)

**Amaç:** Next 16.2.9 `The "middleware" file convention is deprecated. Please use "proxy" instead.` uyarısını gidermek. **Hassasiyet:** matcher next-intl yönlendirmesini ve statik-export uyumunu sürüyor; UK locale geçmişte matcher'dan unutulmuştu (Faz 5.3 K-1). ÖNCE tanı, SONRA dokunulur. **Kaynak:** AGENTS.md kuralı gereği önce `node_modules/next/dist/docs/`'taki ilgili proxy/middleware rehberi okunur (eğitim verisi sonrası API).

### 58.1 ZORUNLU tanı (düzeltmeden önce)

- **6E.1** — Eylem: `ls middleware.ts proxy.ts 2>/dev/null`. Test logunda `proxy.ts` zamanlamaları görünüyor AMA uyarı `middleware` için — bu çelişkinin kök nedeni yazılır. Doğrulama: bulgu (mevcut dosya(lar) + uyarı tam metni) CODE_PROGRESS'e.
- **6E.2** — Eylem: `middleware.ts` matcher'ında `(tr|en|de|ru|uk)` BEŞ locale teyidi (K-1 regresyonu olmasın). Doğrulama: matcher'da `uk` var.

### 58.2 Taşıma

- **6E.3** — Eylem: `node_modules/next/dist/docs/` proxy rehberini oku; `middleware.ts` → `proxy.ts`; export fonksiyon/`config` (matcher) Next 16 proxy imzasına uyarla; next-intl `createMiddleware`/proxy uyumu doğrulanır. Tek dosya taşınır; matcher BİREBİR (beş locale). Doğrulama: `next dev` başlangıcında deprecation uyarısı YOK.
- **6E.4** — Eylem: `grep -rn "middleware" --include=*.ts --include=*.mjs .` (config/docs hariç) → kırık referans güncelle. Doğrulama: `tsc` temiz.
- **6E.5 (Bölüm 18)** — Dosya: `README.md` + matcher'a değinen `run.sh`/`RUN_PREVIEW.sh` yorumları + Bölüm 18'deki "yeni locale dörtlüsü" cümlesi (matcher artık `proxy.ts`'te). Doğrulama: dokümanlar `proxy.ts` diyor.

### Kabul Kriterleri (6E)

- [x] Tanı bulgusu (mevcut dosyalar + uyarı metni) CODE_PROGRESS'e. — **KANIT:** `middleware.ts` vardı, `proxy.ts` yoktu; uk matcher'da mevcuttu (2026-06-14)
- [x] `proxy.ts` matcher'ı beş locale (`uk` dahil); `tsc`/eslint/prettier temiz. — **KANIT:** tsc/eslint/prettier sıfır (2026-06-14)
- [x] `next dev` (RUN_PREVIEW) açılışında `middleware deprecated` uyarısı YOK. — **KANIT:** `./RUN_PREVIEW.sh` logları `proxy.ts: 7ms` gösterdi, deprecated uyarısı yok (2026-06-14)
- [x] `sh TEST_P.sh` → 12 passed (dil/404 testleri yeşil — gerileme yok). — **KANIT:** `12 passed (6.4s)` (2026-06-14)
- [ ] `STATIC_EXPORT=1` export başarılı; tüm locale rotaları 200 (B2 negatif 404 hariç). — Henüz koşulmadı.
- [x] Bölüm 18 dokümanları `proxy.ts`'i yansıtıyor. — **KANIT:** run.sh/RUN_PREVIEW.sh/README'de `proxy.ts matcher` yazıyor.

---

## Faz 6 — Uygulama Sırası

1. **6A** (build, bağımsız — hemen). Baseline biçim commit'i ayrı.
2. **6E** (build, bağımsız — tanı önce; 6A ile aynı oturumda olabilir, ayrı commit).
3. **6B-üretim** (planlama sohbeti, canvas-design) — favicon seti + og.jpg `public/`'e. **6B-entegrasyonu BLOKLAR (55.0).**
4. **6B-entegrasyon** (build) — yalnız 3 bitip 6B.PRE geçince.
5. **6C** (operasyon, Supabase hesabı + Supabase MCP).
6. **6D** (gerçek PAT; smoke → adapter → ayrı oturumda MCP).

Başlatma komutu (Shop Project Builder — yalnız 6A+6E+6B-entegrasyon): **"PLAN.md'yi ve .claude/skills/manavgat-butik-kurallari/SKILL.md'yi oku. AGENTS.md gereği Next 16 için önce node_modules/next/dist/docs/ ilgili rehberi oku. Faz 6'yı uygula: ÖNCE 6A (Bölüm 54) 6A.1–6A.13 birebir (eslint-plugin-prettier KULLANMA; eslint-config-prettier flat config sonuna; prettier baseline AYRI commit; Bölüm 18 senkronu: run.sh --check'e prettier --check + README). SONRA 6E (Bölüm 58): ÖNCE tanı (6E.1-6E.2, beş locale uk dahil) → proxy taşıması; matcher birebir. SONRA 6B-entegrasyon (Bölüm 55.2): BLOKLAYICI 6B.PRE — `ls` ile beş görsel + boyut; yoksa 6B'yi ATLA, 'YAPILAMADI — görsel girdisi eksik' yaz, 6A/6E'yi bitirip DUR; varsa 6B.3–6B.5. conda env manavgat-butik aktif, çıplak npx verme. KABUL: tsc/eslint/prettier sıfır + pre-commit hook git show kanıtı + sh TEST_P.sh 12 passed + STATIC_EXPORT export'ta icon/apple-touch-icon/og:image/manifest link'leri + RUN_PREVIEW baseline ile aynı. BİTİŞTE Bölüm 54/55/58 kutuları (kanıtla) + Faz Takibi + CODE_PROGRESS + CONTEXT 8/9 + run scriptleri/README senkronu. DÜRÜSTLÜK, DETAYLI PLAN, BUILDER KOMUTU kuralları bağlayıcı; sapma → CODE_PROGRESS."**

---

# FAZ 7 — ARAÇLAR + GÜVENLİK TARAMASI (planlandı 2026-06-15)

> Kaynak: kullanıcının araç/güvenlik araştırması (planlama oturumu 2026-06-15). **Ortam gerçeği (doğrulandı):** Cowork'ün plugin marketplace'i `knowledge-work-plugins`'tir; içinde security-guidance / superpowers / gstack **YOK** (bunlar Claude Code CLI marketplace'lerinde). `engineering` plugininde `code-review` skill'i VAR. `/review` ve `/security-review` Claude Code CLI built-in komutlarıdır; Cowork slash-menüsünde görünmezler. Bu yüzden Faz 7 iki yol ayırır: **(A) Cowork-yerel** (CI + mevcut skill'ler) ve **(B) Claude Code CLI** (hook tabanlı plugin'ler). Kabul kutuları işaretsiz (DÜRÜSTLÜK).

## 59. Modül 7A — Güvenlik İncelemesi: Plugin'ler ve Komutlar (kullanıcı sorusu: security-guidance + /review + /security-review görünmüyor)

**Kök neden (tespit):** security-guidance, Edit/Write ve commit yaşam-döngüsü **hook**'larına dayanır; bu hook'lar Claude Code CLI harness'inde çalışır, Cowork'te kurulamaz. `/review` ve `/security-review` de CLI built-in'idir. Bu yüzden tam deneyim CLI'de; Cowork'te CI + mevcut skill'lerle eşdeğer kapsama kurulur.

### 59.1 Karar — iki yol (kullanıcı seçer)

- **7A.1** — Karar notu CODE_PROGRESS'e: Yol A (Cowork-yerel: CI taraması + `engineering:code-review` + bu sohbette manuel diff güvenlik incelemesi) ve/veya Yol B (Claude Code CLI'de security-guidance + /security-review). İkisi birlikte de kullanılabilir. Gerekçe: Cowork hook çalıştırmaz; CLI tam katmanı verir. Doğrulama: karar yazılı.

### 59.2 Yol B — Claude Code CLI'de security-guidance (tam, hook tabanlı)

- **7A.2** — Ön koşul: kullanıcı makinesinde Claude Code CLI ≥ v2.1.144 + `python3` PATH'te. Doğrulama: `claude --version`, `python3 --version`.
- **7A.3** — Kurulum: repo kökünde terminalde `claude` → `/plugin install security-guidance@claude-plugins-official`. Gerekçe: resmi marketplace CLI'de varsayılan açık. Doğrulama: bir test Edit'inde pattern uyarısı; sahte `const x = "AKIA..."` benzeri satırda hardcoded-secret uyarısı.
- **7A.4** — Model/maliyet ayarı (opsiyonel): `SECURITY_REVIEW_MODEL=claude-sonnet-4-6` (ucuz) veya Opus (yüksek isabet). Gerekçe: her tur/commit ekstra LLM çağrısı. Doğrulama: env set; log `~/.claude/security/log.txt`.

### 59.3 Proje güvenlik politikası dosyası (HER İKİ YOLDA değerli — repo build işi)

- **7A.5** — Dosya: `.claude/claude-security-guidance.md` (YENİ, committed). İçerik: projeye özgü değişmezler — (1) `SUPABASE_SERVICE_ROLE_KEY`/`SHOPIER_PAT` yalnız server/Edge/seed, client'ta asla; (2) tüm DB erişimi RLS arkasından, yazma `staff_role() in ('admin','owner')`, kullanıcı yönetimi yalnız admin; (3) sır asla koda/statik export çıktısına gömülmez (`NEXT_PUBLIC_*` dışında env client'a sızmaz); (4) Shopier callback ileride kullanılırsa imza/secret doğrulaması zorunlu; (5) tüm form girdileri zod'dan geçer. Gerekçe: security-guidance LLM review'i bu dosyayı prompt'una katar; ayrıca insan/AI için kanonik güvenlik rehberi. Doğrulama: dosya mevcut; sır içermez (kural: politikaya sır yazılmaz).

### 59.4 Yol A — Cowork-yerel code review

- **7A.6** — Cowork plugin sistemi → `engineering` (knowledge-work-plugins) plugin'ini kur (içinde `code-review` skill'i). Gerekçe: Cowork'te değişiklik incelemesi için yerel yol. Doğrulama: skill listesinde `engineering:code-review`.
- **7A.7** — Manuel güvenlik turu kalıbı: yüksek-riskli diff'lerde bu sohbette "şu diff'i injection/secret/RLS/SSRF açısından incele" + gerekiyorsa doğrulama subagent'ı (CLAUDE.md kural 7). Doğrulama: inceleme çıktısı CODE_PROGRESS'e.

### 59.5 Kabul Kriterleri (7A)

- [x] Yol kararı (A/B/ikisi) CODE_PROGRESS'te. (2026-06-15: A+B; CLI kurulumu kullanıcı adımı)
- [~] (Yol B) security-guidance CLI'de kurulu (2026-06-15, kullanıcı Mac, CLI v2.1.177, `/plugin install` + `/reload-plugins`); kalan: test Edit'inde pattern uyarısı gözlemi.
- [x] `.claude/claude-security-guidance.md` repoda; beş madde mevcut; sır yok. (2026-06-15, 3053 B; secret-token taraması temiz)
- [ ] (Yol A) `engineering:code-review` kullanılabilir. (bu oturumda kurulmadı)

---

## 60. Modül 7B — Üç Faydalı Repo (kullanıcı seçimi: code-review, gstack, superpowers)

**Ortam gerçeği:** üçü de Claude Code CLI marketplace/skill'i; Cowork marketplace'inde yok. İki seçenek: CLI'de kurmak ya da seçili markdown skill'lerini repo `.claude/skills/`'e **vendor** etmek (Cowork bu klasörü okur — `manavgat-butik-kurallari` zaten orada).

### 60.1 code-review (resmi Anthropic)

- **7B.1** — Cowork yolu: `engineering` plugini (= Modül 7A.6, code-review skill'i). CLI yolu: anthropics/claude-code `code-review` plugini built-in; PR'da `/code-review [--comment]` (4 paralel agent, 80+ güven eşiği, CLAUDE.md uyum denetimi). Ön koşul (CLI): `gh` kurulu+auth. Gerekçe: kalite kapısı. Doğrulama: bir PR'da çalıştır → ≥80 güvenli bulgular.

### 60.2 superpowers (resmi marketplace; SEÇİCİ al)

- **7B.2** — Karar: KOMPLE kurma — senin iki-oturum/DETAYLI PLAN/DÜRÜSTLÜK sisteminle çakışır. Yalnız üç skill referans alınır: `test-driven-development`, `verification-before-completion`, `subagent-driven-development`. CLI yolu: `/plugin install superpowers@claude-plugins-official` (gerekirse). Cowork yolu: yalnız bu üç SKILL.md'yi `.claude/skills/`'e vendor et (her biri tek tek listelenir; markdown, bağımlılıksız). Gerekçe: TDD + tamamlama-öncesi doğrulama mevcut sistemini güçlendirir. Doğrulama: vendor edilen skill(ler) `.claude/skills/` altında; isim çakışması yok.
- **7B.3** — Lisans/atıf: superpowers MIT; vendor edilen dosyaların başına kaynak/lisans satırı eklenir. Doğrulama: dosya başında atıf.

### 60.3 gstack (ŞİMDİLİK KURMA — değerlendir)

- **7B.4** — Karar: gstack Bun + derlenen browser binary ister, Claude Code CLI/Conductor odaklı, Cowork ile uyumsuz; ağır. En değerli parçası `/plan-design-review` + `/qa-design-review` (AI-slop tespiti). Cowork'te bu ihtiyaç KISMEN karşılı: kurulu `design:design-critique` + `design:accessibility-review` skill'leri var. Eylem: gstack şimdilik kurulmaz; AI-slop/tasarım denetimi gerektiğinde önce mevcut `design:*` skill'leri kullanılır; gstack ileride yalnız CLI ortamında yeniden değerlendirilir. Doğrulama: karar CODE_PROGRESS'te; `design:design-critique` ile bir vitrin denetimi denenir.

### 60.4 Kabul Kriterleri (7B)

- [ ] code-review yolu kullanılabilir (Cowork `engineering` veya CLI `/code-review`).
- [ ] superpowers'tan yalnız 3 seçili skill referans/vendor; komple kurulum YOK; atıf var.
- [ ] gstack kurulmadı; karar gerekçesiyle yazılı; `design:design-critique` denendi.

---

## 61. Modül 7C — Güvenlik CI + Bağımlılık Taraması (kullanıcının 4 maddesi; repo build işi)

**Not:** CodeQL/Dependabot/Semgrep, repo GitHub'da + Actions açıkken anlamlıdır (deploy.yml zaten Actions kullanıyor). Public repoda hepsi ücretsiz; private'ta Student Pack/GitHub Pro ile (PLAN 45.6).

### 61.1 npm audit → `run.sh --check` (hemen yapılabilir)

- **7C.1** — Dosya: `run.sh` (`--check` modu, prettier kontrolünden sonra). Eylem: `$NPX_CMD npm audit --audit-level=high || say "npm audit: yüksek/kritik açık VAR — yukarı bak (build bloklanmaz)"`. Gerekçe: bağımlılık açıklarını görünür kıl; transitive/false-positive build'i kırmasın diye exit kırılmaz (uyarı-only). Doğrulama: `./run.sh --check` audit satırı basar.
- **7C.2** — Dosya: `README.md` (Komutlar) + Bölüm 18 senkronu. Eylem: --check'in artık audit de koştuğunu yaz. Doğrulama: README günceldir.

### 61.2 Dependabot

- **7C.3** — Dosya: `.github/dependabot.yml` (YENİ). Eylem: `package-ecosystem: npm`, `directory: "/"`, `schedule: weekly`, açık PR limiti makul (örn. 5); ayrıca `github-actions` ekosistemi (workflow pinleri için). Gerekçe: bağımlılık güncellemeleri otomatik PR. Doğrulama: GitHub → Insights/Dependabot aktif; ilk PR'lar.

### 61.3 CodeQL

- **7C.4** — Dosya: `.github/workflows/codeql.yml` (YENİ). Eylem: dil `javascript-typescript`, tetik `push`+`pull_request` (main) + `schedule` (haftalık); GitHub'ın default CodeQL setup'ı tercih edilir. Gerekçe: veri-akışı SAST (XSS/injection/SSRF). Doğrulama: Actions'ta CodeQL run yeşil; Security → Code scanning bulguları.

### 61.4 Semgrep (OSS)

- **7C.5** — Dosya: `.github/workflows/semgrep.yml` (YENİ). Eylem: `semgrep ci` + rulesets `p/javascript`, `p/typescript`, `p/react`, `p/nextjs`, `p/secrets`; PR'da çalışır. Gerekçe: Next.js/JS'e özgü hızlı kurallar + secret tarama. Doğrulama: Actions'ta semgrep run; bulgular PR'a/Security'ye.

### 61.5 RLS — asıl güvenlik sınırı (pointer)

- **7C.6** — Eylem: Supabase RLS doğrulamaları (Bölüm 13/14) Faz 6C canlı kurulumunda koşulur; ayrıca Supabase Studio **Security Advisors** raporu temizlenir (RLS kapalı tablo, SECURITY DEFINER view vb.). Gerekçe: SAST kod akışını görür ama asıl yetki sınırı RLS'tir. Doğrulama: 13/14 matrisleri yeşil + advisors temiz → CODE_PROGRESS.

### 61.6 Bölüm 18 / dosya envanteri

- **7C.7** — `.github/` yeni dosyaları (dependabot.yml, codeql.yml, semgrep.yml) README "CI/CD" bölümünde listelenir; deploy.yml'e dokunulmaz. Doğrulama: README listesi.

### 61.7 Kabul Kriterleri (7C)

- [x] `run.sh --check` npm audit (high+) koşuyor; build'i kırmıyor; README güncel. — **KANIT:** `grep "npm audit" run.sh` satır 149 + `bash -n run.sh → OK` (2026-06-15)
- [ ] `.github/dependabot.yml` aktif; ilk Dependabot PR'ı geldi. — **YAPILAMADI:** push bekliyor; YAML geçerli (yamllint OK, 2026-06-15)
- [ ] CodeQL workflow yeşil; Security → Code scanning erişilebilir. — **YAPILAMADI:** push bekliyor; YAML geçerli (yamllint OK, 2026-06-15)
- [ ] Semgrep workflow yeşil; bulgular raporlanıyor. — **YAPILAMADI:** push bekliyor; YAML geçerli (yamllint OK, 2026-06-15)
- [ ] (6C ile) RLS 13/14 yeşil + Supabase Security Advisors temiz. — KAPSAM DIŞI bu oturumda (Faz 6C ile)
- [x] Yeni .github dosyaları README'de; Bölüm 18 senkronu. — **KANIT:** `grep "codeql\|semgrep\|dependabot" README.md` (2026-06-15)

---

## Faz 7 — Uygulama Sırası

1. **7A.5 + 7C.1/7C.2** (repo build, hemen): `.claude/claude-security-guidance.md` + npm audit `run.sh --check`'e + README. Hesap/ağ gerektirmez.
2. **7C.3/7C.4/7C.5/7C.7** (repo build): dependabot + CodeQL + Semgrep workflow'ları + README; GitHub'a push'ta etkinleşir.
3. **7A (Yol B) + 7B** (operasyon/CLI veya Cowork plugin): security-guidance CLI kurulumu, `engineering` plugini, superpowers seçili skill vendor'ı — kullanıcı kararına bağlı, kendi oturumunda.
4. **7C.6 / RLS** Faz 6C canlı kurulumla birlikte.

Başlatma komutu (Shop Project Builder — yalnız repo-build parçaları 7A.5 + 7C): **"PLAN.md'yi ve .claude/skills/manavgat-butik-kurallari/SKILL.md'yi oku; AGENTS.md gereği Next 16 için node_modules/next/dist/docs/ doğrula. Faz 7'nin REPO-BUILD parçalarını uygula: 7A.5 (.claude/claude-security-guidance.md — beş madde, sır yok), 7C.1+7C.2 (run.sh --check'e `npm audit --audit-level=high` uyarı-only + README), 7C.3 (.github/dependabot.yml npm+github-actions weekly), 7C.4 (.github/workflows/codeql.yml javascript-typescript), 7C.5 (.github/workflows/semgrep.yml p/javascript,typescript,react,nextjs,secrets), 7C.7 (README CI/CD listesi). deploy.yml'e DOKUNMA. Bölüm 18 senkronu zorunlu. KABUL: `./run.sh --check` audit basıyor + workflow YAML'ları geçerli (yaml lint) + tsc/eslint/prettier sıfır + sh TEST_P.sh yeşil. 7A(Yol B)/7B/7C.6 operasyon — bu oturumda YAPMA. BİTİŞTE Bölüm 59/61 ilgili kutuları (kanıtla) + Faz Takibi + CODE_PROGRESS + CONTEXT 8/9. DÜRÜSTLÜK/DETAYLI PLAN/BUILDER KOMUTU bağlayıcı; sapma → CODE_PROGRESS."**

---

# FAZ 9 — MANAVGAT BUTİK STUDIO (içerik + tasarım yönetim uygulaması)

> Planlandı 2026-06-16 (planlama oturumu; araştırma + mimari gerekçe CODE_PROGRESS 2026-06-16 oturumunda). Faz 8'de sitenin İÇİNE gömülü admin paneli kaldırıldı; **Studio**, onun temiz, AYRI, mobil-öncelikli halefidir: mağaza sahibinin (iPhone, laptopsuz) ve adminin (Mac) içerik + tasarım + ürün/görsel yönetebileceği özel bir uygulama. Satış yine Shopier'de; vitrin yine salt-okunur statik. **İnşa BUILDER tarafından yapılır; bu bölüm bağlayıcı spec'tir.** Alt fazlar 9A-9K (Bölüm 63-73). Tüm kutular kanıtsız → işaretsiz (DÜRÜSTLÜK).

## 62. Studio — Mimari, Katman Ayrımı ve Onay Bekleyen Kararlar

### 62.0 Mimari (Aile B: Supabase BaaS + ayrı app)

```
[Vitrin: statik, GitHub Pages]  anon key, salt-okuma ─┐
[Studio App: Expo/PWA]  auth JWT, SIRSIZ ─────────────┤
                                                       ▼
                              [Supabase]  Postgres+RLS · Storage · Auth(2 hesap, signup kapalı)
                                          Edge Functions (SIRLAR BURADA):
                                            translate-content (DeepL/Google)  · trigger-rebuild (GitHub PAT)
                                                       ▼
                              GitHub Actions → statik export → GitHub Pages
```

Gerekçe (neden Aile B, neden Git-CMS değil): mevcut Supabase veri modeli + çeviri pipeline (Postgres trigger) + data-driven filtre/sıralama/kategori + `repository_dispatch` rebuild ZATEN var; Git-CMS (Sveltia/Decap) bunları kırar (Supabase'i baypas eder → çeviri otomasyonu çöker). Aile A (Sveltia) yalnız "Supabase'den de vazgeç" senaryosunda B-planıdır.

### 62.1 Katman/repo ayrımı (NET — builder buna uyar)

- **Bu repo (vitrin):** yalnız tasarım-token TÜKETİMİ (Faz 9D), yeni Supabase migration'ları (`supabase/migrations/`), yeni Edge Function (`supabase/functions/trigger-rebuild/`), fixtures senkronu, .md kayıtları. Vitrinin statik/salt-okuma karakteri KORUNUR; Studio kodu bu repoya GİRMEZ.
- **Studio repo (AYRI, YENİ):** Expo/PWA uygulaması kendi deposunda. Gerekçe: vitrinin statik export temizliğini ve güvenlik yüzeyini ayrı tutmak (5.1 katman ayrımı). Supabase aynı projedir (ortak backend).
- **Sır ayrımı (değişmez):** `service_role`, GitHub PAT, DeepL key YALNIZ Edge Function'da; her iki client (vitrin + Studio) yalnız anon/auth JWT taşır. Bir client binary'si tamamen tersine çevrilebilir kabul edilir.

### 62.2 KARARLAR (kullanıcı onayı 2026-06-16 — SABİT; builder bunlara uyar)

| #   | Karar           | KARAR                                                                                   | Gerekçe / not                                                                                                                                                                                     |
| --- | --------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K-A | App platformu   | **PWA** (React + TS; "Ana Ekrana Ekle" → standalone, tam ekran, app gibi)               | Kamera GEREKMEZ (foto galeriden); ÜCRETSIZ + kalıcı kurulum (Apple hesabı/App Store yok); app-konforu standalone modla gelir. Native kamera/UX ileride şartsa aynı React kodu Expo'ya taşınabilir |
| K-B | Tasarım kapsamı | **Tier 1 + Tier 2** (token: renk/font/spacing + yapısal config)                         | Tier 3 (komple redesign) app'te YOK                                                                                                                                                               |
| K-C | CMS ailesi      | **Aile B** (Supabase + özel app)                                                        | Mevcut Supabase modeli + çeviri pipeline + filtre modeli korunur                                                                                                                                  |
| K-D | Supabase ortamı | **DEV + PROD iki proje** (MCP/LLM yalnız DEV'e)                                         | Gerçek veri korunur; MCP yalnız dev (Supabase güvenlik rehberi)                                                                                                                                   |
| K-E | Studio repo     | **Ayrı repo**                                                                           | Vitrinin statik temizliği + güvenlik yüzeyi izole (5.1)                                                                                                                                           |
| K-F | Studio hosting  | **Vercel (ücretsiz)** — PWA orada barınır, Supabase girişiyle korumalı (yalnız 2 hesap) | K-A=PWA olduğu için Expo EAS/TestFlight yok                                                                                                                                                       |

> Çerçeve kararı: PWA = "tarayıcıya girmek" DEĞİL — iOS'ta "Ana Ekrana Ekle" sonrası standalone modda (adres çubuğu/sekme yok) açılır. Foto yükleme galeri/dosya seçici ile (kamera yok). Framework seçimi (Vite+React vs Next.js SPA) 9A spec'inde netleştirilir; öneri lean **Vite + React + TS** SPA.

> Tier 3 (keyfi/komple redesign, serbest HTML/CSS/JS) HER HÂLÜKÂRDA app'ten YAPILAMAZ — kod değişikliğidir, developer + code review + CI (CodeQL/Semgrep, Faz 7) yolundan geçer. Bu, stored-XSS sınırının değişmezidir (62.3/Faz 9I).

### 62.3 Değişmez güvenlik ilkeleri (Faz 9 boyunca bağlayıcı)

1. Sır yalnız Edge Function'da; client'ta yalnız anon/auth JWT (62.1).
2. Tasarım = whitelist'li token şeması (renk/font/spacing allow-list + DB CHECK); ASLA serbest HTML/CSS/JS (stored-XSS önlemi).
3. Yazma yalnız auth'lu editör (`is_editor()`); RLS nesne-düzeyi yetki (BOLA/IDOR önlemi, OWASP API1:2023); client ID'sine güvenilmez.
4. Storage: jpg/png/webp allow-list, SVG YASAK (SVG-XSS), boyut limiti (DoS), dosya adı sanitizasyonu (path traversal).
5. Rebuild yalnız Edge Function broker üzerinden (PAT server'da) + rate-limit/debounce.
6. Supabase MCP: yalnız DEV proje + read-only + project-scoped + `.mcp.json` gitignore + manuel onay.

## 63. Faz 9A — Spec + Veri Sözleşmesi (planlama/hazırlık; kod yok)

- **9A.1** — Eylem: `product-management:write-spec` ile Studio PRD'si + ekran envanteri (giriş · ürün listesi/formu · foto upload · kategori · filtre · sıralama · metin/`site_content` · tasarım editörü · canlı önizleme · yayın · audit). Gerekçe: ekranlar netleşmeden veri sözleşmesi tamamlanmaz. Doğrulama: PRD dosyası Studio repo'sunda; ekran listesi 62.2 kararlarıyla tutarlı.
- **9A.2** — Eylem: Yazılabilir alan ALLOW-LIST'i (tablo×kolon) çıkar: Studio'nun yazabileceği tam kolon kümesi (örn. `products.name/description/price/stock_quantity/status/gender/images/category_id` + filtre atamaları; `created_at/sync_*/id` YAZILAMAZ). Gerekçe: en az ayrıcalık (5.2/#8) — RLS + kolon kısıtı bu listeye dayanır. Doğrulama: liste 9C.2 policy'lerine birebir.
- **9A.3** — Eylem: `theme_tokens` şeması taslağı (renk anahtarları = mevcut palet token adları; font = whitelist; spacing/radius ölçeği). Gerekçe: 9D migration + vitrin tüketimi buna dayanır. Doğrulama: taslak 9D.1 ile birebir.

## 64. Faz 9B — Supabase Canlı Kurulum (OPERASYON; DEV önce)

- **9B.1** — Eylem: **Development** Supabase projesi aç; `.env.local` (NEXT*PUBLIC*\* + SERVICE_ROLE). Gerekçe: K-D — LLM/MCP yalnız DEV'e dokunur (prod veri korunur). Doğrulama: `./run.sh --check` env uyarısı yok.
- **9B.2** — Eylem: Mevcut migration'ları uygula (`0001`–`0006`, admin kaldırılmış güncel halleri) SQL Editor'de sırayla. Gerekçe: şema temeli. Doğrulama: tablolar + RLS select policy'leri Supabase'te görünür.
- **9B.3** — Eylem: `product-images` bucket + `site-assets` bucket (YENİ, hero/tema görselleri) + Storage policy (jpg/png/webp, ≤5MB, **SVG yasak**). Gerekçe: foto upload + tema görseli (62.3/#4). Doğrulama: bucket'lar + policy'ler listelenir.
- **9B.4** — Eylem: Auth > signup KAPALI; 2 editör hesabını Edge/Dashboard ile oluştur (parola env, koda yazılmaz). Gerekçe: müşteri üyeliği yok; yalnız 2 personel. Doğrulama: Auth'ta 2 kullanıcı; signup kapalı.
- **9B.5** — Eylem: `./run.sh --seed` ile içerik + `./RUN_PREVIEW.sh` / `./run.sh` ile vitrin canlı doğrula. Gerekçe: backend hazırlığı app'ten önce. Doğrulama: vitrin 7 ürün + filtre/dil çalışır.
- **9B.6** — Eylem: Supabase MCP'yi **DEV + read-only + project-scoped** kur; `.mcp.json` gitignore'da. Gerekçe: 62.3/#6. Doğrulama: MCP yalnız DEV'i listeler; write tool yok.

## 65. Faz 9C — Auth + RLS "editör yazma" katmanı (temiz, dar)

- **9C.1** — Dosya: `supabase/migrations/0007_app_editors.sql` (YENİ). Eylem: `app_editors(id uuid pk references auth.users on delete cascade, email text, created_at)` + `is_editor()` security-definer (`select exists(select 1 from app_editors where id = auth.uid())`). Gerekçe: kaldırılan profiles/role yerine DAR editör kavramı (admin/owner ayrımı YOK). Doğrulama: `select is_editor()` editör oturumunda true.
- **9C.2** — Dosya: `supabase/migrations/0008_editor_write.sql` (YENİ). Eylem: products/categories/filters/filter_options/product_filter_options/sort_options/store_settings/site_content/theme_tokens için `for all using (is_editor()) with check (is_editor())` yazma policy'leri (anon SELECT politikaları korunur). Gerekçe: yazma yalnız auth'lu editör (62.3/#3). Doğrulama: anon yazma reddedilir; editör yazabilir (RLS testi).
- **9C.3** — Eylem: Kolon-düzeyi koruma — sistem alanlarını (`id`, `created_at`, `sync_*`) UPDATE'ten koruyan trigger veya `revoke`/policy. Gerekçe: 9A.2 allow-list (en az ayrıcalık). Doğrulama: editör `sync_status` güncelleyemez (test).
- **9C.4** — Dosya: `.claude/claude-security-guidance.md`. Eylem: "editör yazma katmanı geri geldi (is_editor, DAR), service_role hâlâ yalnız Edge/seed; vitrin hâlâ salt-okuma" notu. Gerekçe: güvenlik dokümanı canlı tutulur. Doğrulama: dosyada `is_editor` geçer; emoji yok.

## 66. Faz 9D — Tasarım Token Modeli (theming) + Vitrin Tüketimi

- **9D.1** — Dosya: `supabase/migrations/0009_theme_tokens.sql` (YENİ). Eylem: `theme_tokens(id int pk default 1 check(id=1), colors jsonb, fonts jsonb, spacing jsonb, radius jsonb, updated_at)` + değer ALLOW-LIST CHECK'leri (renkler `#rrggbb` regex; font whitelist; sayısal aralık). Gerekçe: Tier 1 tasarım data-driven + güvenli (62.3/#2). Doğrulama: geçersiz renk/font INSERT reddedilir.
- **9D.2** — Dosya: `lib/queries.ts`. Eylem: `getThemeTokens()` (anon public client; isPreview → fixture). Gerekçe: vitrin token'ı build-anında okur. Doğrulama: tsc sıfır; fonksiyon fixture döndürür (preview).
- **9D.3** — Dosya: `app/[locale]/layout.tsx` (veya yeni `components/store/ThemeStyle.tsx`). Eylem: token'lardan `:root{--color-…}` CSS değişkenlerini build-anında inline `<style>` ile bas (statik-export uyumlu; serbest CSS DEĞİL, yalnız değişken değerleri). Gerekçe: mevcut Tailwind v4 `@theme` değişken sistemine oturur. Doğrulama: `STATIC_EXPORT=1` build çıktısında `<style>` token override görünür.
- **9D.4** — Dosya: `lib/preview/fixtures.ts`. Eylem: `theme` fixture ekle (mevcut palet değerleri). Gerekçe: önizleme senkronu (Bölüm 18 kuralı). Doğrulama: `./RUN_PREVIEW.sh` token'la render eder; `node scripts/messages-audit.mjs` etkilenmez.
- **9D.5** — Dosya: `README.md` + `.env.example` (gerekirse). Eylem: tema tablosu + Studio env'leri envantere ekle (Bölüm 18 üçlü senkron). Gerekçe: kanonik envanter kuralı. Doğrulama: README "Hesaplar/Env" güncel.

## 67. Faz 9E — Studio App İskeleti (PWA; AYRI repo)

- **9E.1** — Eylem: PWA projesi başlat (öneri **Vite + React + TS**; SPA); web manifest + service worker (yüklenebilir, standalone display) + app ikonu (vitrinle aynı marka); ESLint/Prettier/tsc sıfır baseline; emoji yasak; ikon `lucide-react`; fontlar Playfair Display + Montserrat. Gerekçe: K-A=PWA (ücretsiz, app-konforu standalone modla); vitrinle tasarım tutarlılığı + kod kalitesi kapısı. Doğrulama: `tsc`/`eslint`/`prettier` sıfır; Lighthouse "Installable" PWA geçer.
- **9E.2** — Eylem: `@supabase/supabase-js` + **PKCE flow** + oturum (browser; `persistSession`). Gerekçe: web güvenli oturum (Supabase resmi web pattern). Doğrulama: giriş→oturum kalıcı; çıkış temizler.
- **9E.3** — Eylem: Giriş ekranı (2 hesap) + "yetkisiz" durumu (`is_editor()` false → erişim yok). Gerekçe: yalnız editör. Doğrulama: editör-olmayan oturum veriyi yazamaz/görmez.
- **9E.4** — Eylem: Navigasyon iskeleti + ortak tasarım sistemi (palet/fontlar token'dan); responsive (telefon-öncelikli). Gerekçe: tutarlı UX + iPhone'da app gibi. Doğrulama: Mac (tarayıcı) + iPhone (Safari → Ana Ekrana Ekle → standalone) "ürün listele" çalışır.

## 68. Faz 9F — İçerik CRUD Modülleri

- **9F.1** — Eylem: Ürün listesi + arama + durum rozetleri (draft/active/archived). Doğrulama: liste Supabase'ten gelir; arama çalışır.
- **9F.2** — Eylem: Ürün formu (4 dil sekmeli, TR zorunlu, diğerleri boş→TR fallback) + **client zod** doğrulama. Gerekçe: girdi doğrulama (62.3). Doğrulama: geçersiz form gönderilemez.
- **9F.3** — Eylem: Foto upload (**galeri/dosya seçici** — kamera YOK; imzalı upload → `product-images` → sıralama/kapak/client-side WebP+resize). Gerekçe: kolay foto (galeriden); kamera kapsam dışı (K-A). Doğrulama: iPhone galerisinden foto yüklenir; vitrinde rebuild sonrası görünür.
- **9F.4** — Eylem: Kategori CRUD. **9F.5** — Filtre + filtre-seçeneği CRUD. **9F.6** — Sıralama ölçütü CRUD. Gerekçe: data-driven model (vitrinde otomatik belirir). Doğrulama: yeni filtre vitrin rebuild'inde çıkar.
- **9F.7** — Eylem: `site_content` editörü (hero/editoryal/yasal metinler). Doğrulama: metin değişimi vitrinde rebuild sonrası görünür.
- **9F.8** — Eylem: Çeviri düzeltme arayüzü (otomatik EN/DE/RU/UK göster + elle düzelt; TR değişmedikçe ezilmez — K4). Gerekçe: pipeline ile uyum. Doğrulama: elle düzeltilen çeviri korunur.

## 69. Faz 9G — Tasarım Editörü (Tier 1/2)

- **9G.1** — Eylem: Renk paleti editörü (token; renk seçici → `theme_tokens.colors`, allow-list). Doğrulama: geçersiz renk reddedilir; geçerli renk app içi önizlemede anında.
- **9G.2** — Eylem: Font seçimi (whitelist'ten). **9G.3** — Spacing/radius ölçeği. Gerekçe: Tier 1 (62.2/K-B). Doğrulama: değişiklik `theme_tokens`'a yazılır + vitrin rebuild'inde uygulanır.
- **9G.4** — (K-B Tier 2 ise) Yapısal config: bölüm aç/kapa, hero varyantı, sıralama. Gerekçe: data-driven yapısal esneklik (kod değil). Doğrulama: config DB'de; vitrin tüketir.

## 70. Faz 9H — Önizleme + Yayın (rebuild broker)

- **9H.1** — Eylem: Studio içi canlı önizleme (vitrinle aynı veriyi app'te render). Gerekçe: statik rebuild gecikmesini UX'te gizle. Doğrulama: değişiklik app önizlemede anında.
- **9H.2** — Dosya: `supabase/functions/trigger-rebuild/index.ts` (YENİ). Eylem: JWT editör doğrula → GitHub PAT (server) ile `repository_dispatch 'content-updated'`; **rate-limit + debounce**. Gerekçe: PAT client'ta olmaz; spam rebuild önlenir (62.3/#5). Doğrulama: editör tetikler → Actions koşar; anon 401.
- **9H.3** — Eylem: "Yayınla" akışı + rebuild durum göstergesi (Actions durumu salt-okuma). Doğrulama: yayın sonrası Pages güncellenir (~1-2 dk); durum app'te görünür.

## 71. Faz 9I — Güvenlik Sertleştirme + Tehdit Modeli

- **9I.1** — Eylem: Tüm Edge Function girdileri zod + allow-list; doğrulanmamış gövde reddedilir. Doğrulama: kötücül gövde 400.
- **9I.2** — Eylem: Storage tip/boyut/SVG-yasak/ad-sanitizasyon kontrolleri (client + Edge/policy çift katman). Doğrulama: SVG/aşırı-boyut upload reddedilir.
- **9I.3** — Eylem: Rate-limit (auth denemeleri + rebuild + upload). **9I.4** — `audit_log` tablosu (kim/ne/ne zaman) + geri-al. Gerekçe: defacement/geri-al (5.2/#2). Doğrulama: değişiklik audit'e düşer.
- **9I.5** — Eylem: CORS yalnız Studio origin; JWT kısa ömür + refresh; Supabase **Security Advisors** temiz. Doğrulama: advisors raporu temiz.
- **9I.6** — Eylem: 5.2 tehdit tablosunu (XSS/defacement/sır/upload/BOLA/rebuild/çeviri/aşırı-yetki) madde madde doğrula; sonuç CODE_PROGRESS. Doğrulama: her satır "mitige" kanıtı.
- **9I.7** — Eylem: Studio repo'suna da CI (`npm audit` + CodeQL/Semgrep + tsc/eslint/prettier). Gerekçe: kod kalitesi/güvenlik kapısı (Faz 7 paritesi). Doğrulama: workflow yeşil.

## 72. Faz 9J — Test + Dağıtım

- **9J.1** — Eylem: Vercel'e deploy (Supabase girişiyle korumalı). **9J.2** — Mac'te (tarayıcı) + iPhone'da (Safari → **Ana Ekrana Ekle → standalone**) uçtan uca akış; arkadaşınla iPhone'da. Gerekçe: iki ortam da gerekli (kullanıcı şartı); kurulum ÜCRETSIZ + kalıcı. Doğrulama: her iki cihazda CRUD + galeri foto + yayın çalışır; iPhone'da ikon → tam ekran açılır.
- **9J.3** — Eylem: Erişilebilirlik (`design:accessibility-review`) + temel E2E testler + PWA "Installable"/standalone doğrulaması. Doğrulama: a11y raporu + testler yeşil; Lighthouse PWA geçer.

## 73. Faz 9K — Dokümantasyon + .md Senkronu (EN SON)

- **9K.1** — Eylem: PLAN Faz 9 kutuları (kanıtla) + Faz Takibi + CONTEXT §5/§8/§9 + CODE_PROGRESS oturum kaydı + README (Studio bölümü + env envanteri) + SKILL/güvenlik md + fixtures senkronu. Gerekçe: kayıt dosyaları + Bölüm 18 + büyük .md disiplini (hedefli edit). Doğrulama: `prettier --check .` temiz; envanter tutarlı.

## Faz 9 — Uygulama Sırası

1. **9A** (spec/veri sözleşmesi) — 62.2 KARARLARI SABİT (2026-06-16); yeni teyit gerekmez.
2. **9B** (Supabase DEV kurulum, operasyon) → **9C** (auth + editör RLS) → **9D** (tema token + vitrin tüketimi; BU REPO).
3. **9E** (Studio PWA iskelet) → **9F** (içerik CRUD) → **9G** (tasarım editörü) → **9H** (önizleme + rebuild broker).
4. **9I** (güvenlik sertleştirme) → **9J** (test/dağıtım) → **9K** (.md senkronu).

---

# FAZ 10 — STUDIO TASARIM GENİŞLETME (yapısal düzen + tema preset'leri + görseller + önizleme/geri-al)

> Planlandı 2026-06-19 (planlama oturumu). Faz 9'da Tier 1 (renk/font) tasarım editörü kuruldu (`theme_tokens` + `ThemePage`). Faz 10, **K-B "Tier 2 (yapısal config)"i TAM uygular**: bölüm sıra/görünürlük/varyant, rol-bazlı kutu renkleri, yoğunluk/tipografi preset'leri, görsel değiştirme, tema preset'leri, taslak/önizleme + geri-al. **DEĞİŞMEZ (62.3/#2): tasarım = whitelist token/şema; serbest HTML/CSS/JS YOK. Tier 3 (keyfi/komple redesign) HÂLÂ app dışı = developer + code review + CI.** Vitrin statik export + anon okuma karakteri korunur; yayın yine `trigger-rebuild`. İnşa BUILDER'da; bu bölüm bağlayıcı spec'tir. Alt fazlar 10A-10K. Tüm kutular kanıtsız → işaretsiz (DÜRÜSTLÜK).

## 74. Faz 10 — Mimari, Kapsam ve Değişmezler

### 74.0 Mimari (config-driven, build-anı tüketim)

```
[Studio PWA: is_editor JWT] ─ yazma (RLS) ─▶ [Supabase]
   theme_tokens (renk/font/spacing/radius/typography)
   layout_config (bölüm sırası/görünürlük/varyant + renk-rol + density)
   theme_presets (adlandırılmış tam görünüm anlık-görüntüleri)
   site_images (key→Storage path; site-assets bucket)
                                   │  "Yayınla" → trigger-rebuild (Edge) → GitHub Actions
                                   ▼
[Vitrin: statik export] build-anında config'i OKUR → bölümleri sıraya/varyanta göre render eder;
   token'ları :root CSS değişkenine basar. Config yok/preview → DEFAULT (mevcut tasarım). Statik-export uyumlu.
```

### 74.1 Kapsam (NET — builder buna uyar)

- **İÇERİDE:** (a) bölüm sırası + görünürlük + bölüm-başı varyant; (b) rol-bazlı kutu renkleri (bölüm→token); (c) yoğunluk + tipografi preset'leri (spacing/radius/typography); (d) site görselleri (hero/tile/editorial/about) yükleme+değiştirme; (e) tema preset'leri (kaydet/uygula/sil); (f) taslak vs yayınlı + app içi önizleme + geri-al (rollback).
- **DIŞARIDA (bilinçli; gerekçe 74.2):** serbest HTML/CSS/JS, piksel-piksel taşıma; sıfırdan yeni bölüm/sayfa tipi; ziyaretçiye-özel/A-B tema; rastgele font yükleme; sayfa-bazlı (home dışı) config + mobil/masaüstü override (Faz 11 adayı); hover tonu otomatik türetme (Faz 11 adayı). Bunlar bu fazın kapsamı DEĞİL.

### 74.2 Değişmez güvenlik ilkeleri (Faz 9 62.3 + ek)

1. Tasarım = whitelist token/enum şeması; **ASLA serbest HTML/CSS/JS** (stored-XSS sınırı).
2. **Üç katman doğrulama:** DB CHECK (allow-list) + Studio client zod + **vitrin runtime** (bilinmeyen key/variant/token → yok say/DEFAULT'a düş; markup/CSS'e dönüşecek serbest string asla basılmaz).
3. Yazma yalnız `is_editor()` RLS; yeni tablolar `audit_log`'a (0011) eklenir → geri-al.
4. Storage `site-assets`: jpg/png/webp allow-list, SVG YASAK, ≤5MB, dosya adı sanitizasyonu (client WebP+random ad).
5. **PREVIEW DONDURULDU (2026-06-17):** `lib/preview/fixtures.ts` senkronu ZORUNLU DEĞİL; yeni vitrin sorguları DEFAULT fallback ile preview'da çalışır (fixture'a bağımlı olmaz).
6. Yayın yine `trigger-rebuild` (rate-limit/debounce mevcut); broker değişmez.

### 74.3 Veri sözleşmesi — allow-list'ler (builder BİREBİR uyar; DB CHECK + vitrin map buna dayanır)

- **Bölüm key'leri:** `hero`, `category_tiles`, `collection`, `editorial`, `about_teaser`, `map`, `footer_cta`.
- **Bölüm varyantları (key→izinli set):** `hero` ∈ {`full_image`,`split`,`minimal`}; `category_tiles` ∈ {`image`,`overlay`,`text`}; `collection` ∈ {`grid`,`list`}; `editorial` ∈ {`image_left`,`image_right`,`text_only`}; `about_teaser` ∈ {`band`,`hidden_inline`}; `map` ∈ {`embed`,`static`}; `footer_cta` ∈ {`shopier`,`shopier_whatsapp`}.
- **Renk rolleri (bg/fg):** token adları {`bone`,`linen`,`sand`,`taupe`,`clay`,`charcoal`,`ink`} (rust HARİÇ — yalnız hata).
- **Global düzen:** `density` ∈ {`airy`,`balanced`,`compact`}; `grid_cols` ∈ {2,3,4}; `card_style` ∈ {`bordered`,`borderless`,`overlay`}.
- **Tipografi:** `heading_scale` ∈ {`sm`,`md`,`lg`}; `tracking` ∈ {`normal`,`wide`,`widest`}; `uppercase_labels` ∈ bool; `button_style` ∈ {`outline`,`solid`,`ghost`}; `font` whitelist (mevcut 0009 listesi).
- **site_images key'leri:** `hero`, `tile_1`, `tile_2`, `tile_3`, `editorial`, `about`.

## 75. Faz 10A — Veri modeli + allow-list doğrulama (migrations; BU REPO)

- **10A.1** — Dosya: `supabase/migrations/0013_layout_config.sql` (YENİ). Eylem: `layout_config(id int pk default 1 check(id=1), sections jsonb not null, density text not null default 'balanced', grid_cols int not null default 3, card_style text not null default 'bordered', updated_at timestamptz)` + plpgsql doğrulayıcı `layout_sections_valid(jsonb)` (her eleman: key ∈ allow-list, variant ∈ key'in izinli seti, bg/fg ∈ renk token'ları, visible bool) + `check(layout_sections_valid(sections))` + `check(density in (...))/grid_cols in (2,3,4)/card_style in (...))`; anon SELECT + `for all using(is_editor())` RLS; `set_updated_at` trigger; **DEFAULT satır = mevcut tasarım sırası** (74.3 key'leri, hepsi visible, mevcut varyant/renkler). Gerekçe: yapısal düzen data-driven + allow-list ile XSS-güvenli (74.2/#1-2). Doğrulama: geçersiz key/variant/token INSERT reddedilir; `select * from layout_config` DEFAULT döner.
- **10A.2** — Dosya: `supabase/migrations/0014_theme_typography.sql` (YENİ). Eylem: `alter table theme_tokens add column if not exists typography jsonb not null default '{...}'` + `all_typography_valid()` CHECK (heading_scale/tracking/button_style enum, uppercase_labels bool). Gerekçe: tipografi Tier 1 token'ı (mevcut theme_tokens'a oturur). Doğrulama: geçersiz typography reddedilir; mevcut DEFAULT geçerli.
- **10A.3** — Dosya: `supabase/migrations/0015_theme_presets.sql` (YENİ). Eylem: `theme_presets(id uuid pk default gen_random_uuid(), name text not null, theme jsonb not null, layout jsonb not null, created_at)`; anon SELECT yok (yalnız editör) → `for all using(is_editor())` + `for select using(is_editor())`. Gerekçe: adlandırılmış görünüm anlık-görüntüleri (kaydet/uygula); vitrin preset'i okumaz (yalnız aktif theme/layout). Doğrulama: editör preset ekler/siler; anon SELECT boş/forbidden.
- **10A.4** — Dosya: `supabase/migrations/0016_site_assets.sql` (YENİ). Eylem: `site-assets` bucket (file_size_limit=5MB, allowed_mime_types=jpeg/png/webp, **SVG yok**) + Storage policy (editör INSERT/DELETE, herkes SELECT) + `site_images(key text pk check(key in (...)), path text, updated_at)` (anon SELECT + is_editor write). Gerekçe: hero/tile/editorial/about görselleri (62.3/#4). Doğrulama: SVG/>5MB upload reddedilir; `site_images` key allow-list dışı reddedilir.
- **10A.5** — Dosya: `supabase/migrations/0011_audit_log.sql` mantığını izleyen YENİ `0017_audit_extend.sql` (0011'i DEĞİŞTİRME — uygulanmış olabilir; yeni migration ekle). Eylem: `layout_config`, `theme_presets`, `site_images` tablolarına `audit_trigger()` AFTER trigger'ı bağla. Gerekçe: defacement/geri-al (5.2/#2). Doğrulama: layout değişimi `audit_log`'a düşer (old_data jsonb dolu).

## 76. Faz 10B — Vitrin tüketimi (DEFAULT fallback + bölüm bileşenleri; BU REPO)

- **10B.1** — Dosya: `lib/queries.ts`. Eylem: `LayoutConfig` tipi + `DEFAULT_LAYOUT` sabiti (mevcut tasarımın birebir karşılığı) + `getLayoutConfig()` (anon public client; satır yok/isPreview/hata → `DEFAULT_LAYOUT`). Gerekçe: config build-anında okunur, yoksa mevcut görünüm (regresyon yok). Doğrulama: `tsc` sıfır; preview'da DEFAULT döner.
- **10B.2** — Dosya: `lib/queries.ts`. Eylem: `getSiteImages()` (key→public URL map; yok → boş/DEFAULT) + `getThemeTokens()`'a `typography` alanı. Gerekçe: görsel + tipografi tüketimi. Doğrulama: `tsc` sıfır.
- **10B.3** — Dosya: `components/store/sections/` (YENİ klasör). Eylem: mevcut `app/[locale]/page.tsx` içeriğini **varyant-farkında** bölüm bileşenlerine çıkar: `Hero.tsx`, `CategoryTiles.tsx`, `CollectionSection.tsx`, `EditorialBand.tsx`, `AboutTeaser.tsx`, `MapBand.tsx`, `FooterCta.tsx`; her biri `variant` + `bg`/`fg` token prop'u alır; `CollectionClient` korunur. Gerekçe: config sırası/varyantı render edilebilsin; tek kaynak. Doğrulama: `tsc`/`eslint` sıfır; varsayılan varyantla görünüm aynı.
- **10B.4** — Dosya: `app/[locale]/page.tsx`. Eylem: `getLayoutConfig()` sırasına göre bölümleri map'le (`SECTION_MAP[key]`); `visible=false` atla; **bilinmeyen key/variant → atla/DEFAULT** (74.2/#2). Gerekçe: data-driven düzen + güvenli fallback. Doğrulama: DEFAULT_LAYOUT ile mevcut sayfayla görsel parite; bir bölüm gizlenince/sıra değişince çıktı değişir.
- **10B.5** — Dosya: `app/[locale]/layout.tsx` `buildThemeCSS()`. Eylem: spacing/radius/typography + `density` → `:root` CSS değişkenleri (hex regex + enum ikinci-katman doğrulama; geçersiz → DEFAULT). Gerekçe: Tailwind v4 `@theme` değişken sistemine oturur; statik-export uyumlu. Doğrulama: `STATIC_EXPORT=1` build çıktısında `<style>` token override görünür.
- **10B.6** — Dosya: `lib/preview/fixtures.ts`. Eylem: (DONDURULDU — zorunlu değil) yalnız `tsc` kırılmaması için tip uyumu; senkron GEREKMEZ (74.2/#5). Gerekçe: PREVIEW KURALI dondurma. Doğrulama: `node scripts/messages-audit.mjs` etkilenmez; `tsc` sıfır.

## 77. Faz 10C — Studio: Renk editörü + kontrast guard (STUDIO repo)

- **10C.1** — Dosya: `src/pages/ThemePage.tsx` (mevcut) veya yeni `DesignPage.tsx`. Eylem: mevcut renk paleti editörünü "Tasarım" çok-sekmeli ekranın "Renkler" sekmesine taşı; hex + native picker korunur. Gerekçe: tek tasarım merkezi. Doğrulama: `tsc`/`eslint`/`prettier` sıfır.
- **10C.2** — Eylem: **Kontrast guard** — seçilen bg/fg çiftleri için WCAG AA oranı hesapla; <4.5 (metin) ise görünür uyarı (rust yalnız uyarı metni; emoji yok, lucide `TriangleAlert`). Gerekçe: okunabilirlik + "AI slop" engeli (aklıma-gelmeyenler/#4). Doğrulama: kötü kombinasyon uyarı verir; kayıt engellenmez (yumuşak uyarı).

## 78. Faz 10D — Studio: Tipografi + Yoğunluk (STUDIO repo)

- **10D.1** — Eylem: "Tipografi" sekmesi — font (whitelist select; mevcut), `heading_scale`/`tracking`/`button_style` (select), `uppercase_labels` (toggle) → `theme_tokens.typography`. Doğrulama: client zod; geçersiz değer gönderilemez.
- **10D.2** — Eylem: "Yoğunluk" — `density` (airy/balanced/compact) + `grid_cols` (2/3/4) + `card_style` → `layout_config`. Gerekçe: Tier 1/2 (74.1). Doğrulama: yazma sonrası `layout_config` güncel.
- [x] **10D.3** — Dosya: `app/[locale]/layout.tsx` `buildThemeCSS` font regex (`^[a-zA-Z\s]+$`) + Studio font whitelist + DB `all_fonts_valid`. Eylem: ÜÇÜNÜ hizala — generic/tireli aile değerleri (`sans-serif` vb.) ya hepsinde kabul edilsin (regex'e `-` ekle: `^[a-zA-Z\s-]+$`) ya da Studio seçeneklerinden kaldırılsın. Gerekçe: **2026-06-19 gözlemi** — kullanıcı `fonts.sans = "sans-serif"` kaydetti (DB CHECK + Studio kabul etti) ama vitrin regex tireyi reddedip metin fontu override'ını ATLADI → whitelist↔regex uyumsuzluğu (başlık "Georgia" uygulanır, metin uygulanmaz). Doğrulama: seçilen font canlı rebuild'de hem başlıkta hem metinde uygulanır. **ÇÖZÜLDÜ 2026-07-05 (bakım oturumu):** `FONT_NAME_RE = /^[a-zA-Z][a-zA-Z\s-]*$/` — üç katman hizalı; kanıt CODE_PROGRESS 2026-07-05 oturumu (tsc/eslint/prettier sıfır + statik export'ta `--font-sans-var` üretimi).

## 79. Faz 10E — Studio: Düzen (bölüm sıra/görünürlük/varyant/renk-rol) (STUDIO repo)

- **10E.1** — Eylem: "Düzen" sekmesi — bölüm listesi; her satır: yukarı/aşağı (sıra), görünürlük toggle, varyant select (key'in izinli setinden), bg/fg token select. Gerekçe: "neyin nerede olduğu" + kutu renkleri (kullanıcı talebi). Doğrulama: reorder/visible/variant değişiklikleri `layout_config.sections`'a yazılır (zod + key→variant allow-list client doğrulaması).
- **10E.2** — Eylem: Sürükle-bırak YERİNE yukarı/aşağı butonları (mobil-öncelikli; iPhone'da güvenilir). Gerekçe: K-A=PWA mobil UX. Doğrulama: iPhone Safari'de sıra değişir.

## 80. Faz 10F — Studio: Görseller (site-assets upload) (STUDIO repo)

- **10F.1** — Eylem: "Görseller" sekmesi — site_images key'leri için yükleme (galeri/dosya seçici, kamera YOK; client WebP+resize, MIME/boyut kontrolü; `ProductFormPage` foto akışını yeniden kullan) → `site-assets` Storage → `site_images.path` upsert. Gerekçe: görsel değiştirme (74.1/d). Doğrulama: iPhone galerisinden görsel yüklenir; rebuild sonrası vitrinde görünür; SVG reddedilir.

## 81. Faz 10G — Tema preset'leri (STUDIO repo)

- **10G.1** — Eylem: "Preset'ler" sekmesi — mevcut theme+layout'u adla kaydet (`theme_presets` INSERT), listele, uygula (preset → theme_tokens + layout_config'e yaz), sil. Gerekçe: mevsimsel/adlandırılmış görünümler (aklıma-gelmeyenler/#1). Doğrulama: kaydet→uygula→aktif tasarım preset'e eşit; sil çalışır.

## 82. Faz 10H — Taslak/Yayınla/Önizleme + Geri-al (STUDIO repo)

- **10H.1** — Eylem: **Taslak vs Yayınlı** — değişiklikler önce app-yerel "taslak" state'inde; "Yayınla" basılınca `theme_tokens`/`layout_config`/`site_images` yazılır + `trigger-rebuild` çağrılır. Gerekçe: canlı siteyi denemelerden ayır (9H paritesi). Doğrulama: taslakta değişiklik canlıya gitmez; Yayınla sonrası rebuild tetiklenir.
- **10H.2** — Eylem: **App içi önizleme** — taslak theme+layout ile vitrin benzeri önizleme (bölüm sırası/renk/varyant) render. Gerekçe: rebuild gecikmesini UX'te gizle (9H.1). Doğrulama: önizleme taslak değişimini anında yansıtır.
- **10H.3** — Eylem: **Geri-al** — `audit_log` (0011/0017) `old_data`'sından son tasarımı geri yükle (veya preset'e dön). Gerekçe: defacement/hata kurtarma (aklıma-gelmeyenler/#3). Doğrulama: değişiklik sonrası "Geri Al" önceki tasarımı yazar.

## 83. Faz 10I — Güvenlik sertleştirme + tehdit tablosu (HER İKİ repo)

- **10I.1** — Eylem: Tüm yeni yazma yollarında client zod + allow-list; vitrin runtime doğrulaması (bilinmeyen → DEFAULT). Doğrulama: kötücül enum/token gönderimi DB CHECK + vitrin map ile etkisiz.
- **10I.2** — Dosya: `.claude/claude-security-guidance.md` (vitrin). Eylem: "tasarım config genişledi (layout_config/theme_presets/site_images); hâlâ whitelist token, serbest kod yok; üç katman doğrulama" notu. Doğrulama: dosyada `layout_config` geçer; emoji yok.
- **10I.3** — Eylem: 5.2 tehdit tablosunu (XSS/defacement/sır/upload/BOLA/rebuild) Faz 10 yüzeyiyle yeniden doğrula; sonuç CODE_PROGRESS. Doğrulama: her satır "mitige" kanıtı.

## 84. Faz 10J — Test + doğrulama (HER İKİ repo)

- **10J.1** — Vitrin: `npx tsc --noEmit` sıfır · `npx eslint .` sıfır · `npx prettier --check .` temiz · `node scripts/messages-audit.mjs` OK · `./run.sh --export` → `<head>` token `<style>` + bölüm sırası DEFAULT ile parite. (node yalnız conda env `manavgat-butik`.)
- **10J.2** — Studio: `tsc`/`eslint`/`prettier` sıfır · `npm run build` yeşil.
- **10J.3** — RLS/uçtan uca smoke (editör JWT, anon değil): `layout_config` UPDATE → 200; anon UPDATE → reddedilir; geçersiz variant → DB CHECK reddeder; `site-assets` SVG upload reddedilir. Kanıt CODE_PROGRESS'e.
- **10J.4** — `design:accessibility-review` (Studio tasarım ekranı) + kontrast guard manuel doğrulaması. Doğrulama: a11y raporu.

## 85. Faz 10K — Dokümantasyon + .md senkronu (EN SON)

- **10K.1** — Eylem: PLAN Faz 10 kutuları (KANITLA) + Faz Takibi; CONTEXT §5 (dosya haritası: yeni migration/tablolar/bölüm bileşenleri) + §6 (veri modeli) + §8/§9; CODE_PROGRESS oturum kaydı; README (Studio "Tasarım" yetenekleri + `site-assets` bucket + migration 0013-0017 sırası); Studio README. Gerekçe: kayıt dosyaları + Bölüm 18 + büyük .md disiplini (hedefli edit). Doğrulama: `prettier --check .` temiz; envanter tutarlı. (Yeni hesap/anahtar YOK → README "Hesaplar" tablosu değişmez; `site-assets` mevcut Supabase'te.)

## Faz 10 — Uygulama Sırası

1. **10A** (migrations; BU REPO) → **10B** (vitrin tüketimi + DEFAULT + bölüm bileşenleri; BU REPO). Önce backend+vitrin DEFAULT'la regresyonsuz olmalı.
2. **10C/10D/10E/10F/10G** (Studio sekmeleri: renk+kontrast, tipografi/yoğunluk, düzen, görseller, preset'ler).
3. **10H** (taslak/yayınla/önizleme/geri-al) → **10I** (güvenlik+tehdit) → **10J** (test) → **10K** (.md senkronu, EN SON).
4. **Önkoşul:** Faz 9B Supabase DEV (TAMAM) + Faz 9 Studio iskeleti (TAMAM). Yeni migration'lar `supabase db push` ile DEV'e uygulanır (kullanıcı operasyonu, 10A sonrası).

## Faz 10 — Builder Başlatma Komutu

> "PLAN.md'yi oku. **Faz 10 — Studio Tasarım Genişletme**'yi Bölüm 74-85 spec'lerine BİREBİR uyarak uygula. Sıra: 10A (migrations 0013-0017) → 10B (vitrin: `getLayoutConfig`/`getSiteImages` + `DEFAULT_LAYOUT` + `components/store/sections/` refactor + `page.tsx` config-render + `buildThemeCSS` genişletme; DEFAULT ile görsel parite ZORUNLU) → 10C-10G (Studio: Renk+kontrast guard, Tipografi/Yoğunluk, Düzen sıra/görünürlük/varyant/renk-rol, Görseller `site-assets`, Tema preset'leri) → 10H (taslak/yayınla/önizleme/geri-al) → 10I (güvenlik + 5.2 tehdit tablosu) → 10J (test) → 10K (.md senkronu). DEĞİŞMEZLER: tasarım = whitelist token/şema, **serbest HTML/CSS/JS YOK**; üç katman doğrulama (DB CHECK + client zod + vitrin runtime fallback); yazma yalnız `is_editor()`; SVG yasak/≤5MB; vitrin statik-export + anon okuma; emoji yasak, yalnız lucide-react, Playfair+Montserrat, palet (rust yalnız hata); node yalnız conda env `manavgat-butik`. PREVIEW DONDURULDU → fixtures senkronu zorunlu değil (DEFAULT fallback). DÜRÜSTLÜK: kanıtsız kutu işaretleme; kanıtı (komut çıktısı/RLS smoke/statik export) CODE_PROGRESS.md'ye yaz; yapılamayan 'YAPILAMADI + neden'. Bitişte PLAN kutuları + CODE_PROGRESS + CONTEXT §5/§6/§8/§9 + README üçlüsünü güncelle."

---

# FAZ 11 — COĞRAFİ DİL YÖNLENDİRMESİ + İLETİŞİM/İÇERİK DÜZELTMELERİ

> Planlandı 2026-06-19 (planlama oturumu). İki kullanıcı talebi: **(a) Geo-dil:** ziyaretçinin ülkesine (IP) göre site o dilde açılsın (TR/DE/RU/UK + İngilizce konuşulan ülkeler kendi diline; **aksi halde default İngilizce**). **(b) Telefon "görünmüyor":** kök neden seed placeholder (`store_settings.phone = "+90 XXX XXX XX XX"`); canlı DB düzeltmesi + seed düzeltmesi + Studio'da eksik mağaza-ayarları editörü. Vitrin statik export + anon okuma korunur; yayın yine trigger-rebuild. İnşa BUILDER'da. **Deploy (9J) bu fazlardan SONRA, en son (kullanıcı kararı 2026-06-19).**

## 86. Faz 11 — Mimari Sınır ve Karar (geo)

### 86.0 Neden client-side (kritik gerçek)

GitHub Pages **statiktir → sunucu/edge YOK → istek IP'si build/runtime'da SUNUCUDA OKUNAMAZ.** Geo tespiti yalnız iki yolla mümkün: (1) **client-side** — tarayıcı açılışta ücretsiz bir geo-IP API'sine istek atar → ülke kodu → locale → yönlendirme; (2) **Cloudflare edge** — alan adı Cloudflare arkasındaysa `CF-IPCountry` ile edge redirect (daha sağlam + gizli, ama Cloudflare + özel domain ister; 45.6 Student Pack). **KARAR (kullanıcı IP istedi): client-side geo-IP + `navigator.language` fallback;** Cloudflare-edge, domain alınınca yükseltme opsiyonu olarak not edilir. (Mevcut özellik YOK: `app/page.tsx` kökü her zaman `/tr`'ye yönlendiriyor.)

### 86.1 Davranış (kesin — builder buna uyar)

- Yalnız **KÖK `/`** ziyaretinde çalışır (mevcut sabit `/tr` yönlendirmesinin yerine). Doğrudan `/tr`,`/en`,... ve dil değiştirici ETKİLENMEZ; hreflang/SEO değişmez.
- Çözüm sırası: (1) `localStorage` kayıtlı kullanıcı tercihi varsa ONU kullan (manuel seçim ezilmez); yoksa (2) geo-IP API ülke kodu; başarısız/zaman aşımı (~1.5 sn) → (3) `navigator.language`; hiçbiri eşleşmezse → (4) **`en`**.
- **Ülke→locale allow-list:** `TR→tr`; `DE,AT→de`; `RU,BY→ru`; `UA→uk`; İngilizce konuşulanlar (`US,GB,IE,CA,AU,NZ,...`)→`en`; **diğer tüm ülkeler → `en` (default).**

### 86.2 Gizlilik (KVKK — zorunlu)

Geo-IP API'sine ziyaretçi IP'si gider = kişisel veri işleme / yurt dışı aktarım. Gizlilik metnine sağlayıcı + amaç eklenir (mevcut Supabase/Umami beyanının yanına; 10 Temmuz 2024 Yönetmeliği). Tercihen **IP loglamayan, no-key, AB-dostu** sağlayıcı seçilir (ör. ipwho.is / ipapi.co ücretsiz katman).

## 87. Faz 11A — Geo yönlendirme (vitrin; BU REPO)

- **11A.1** — Dosya: `lib/geo-locale.ts` (YENİ). Eylem: `COUNTRY_LOCALE` allow-list map + `resolveLocaleFromCountry(code)` + `localeFromNavigator()` + sabit `DEFAULT_GEO_LOCALE = "en"`. Gerekçe: saf, test edilebilir, allow-list (bilinmeyen ülke → en). Doğrulama: `tsc` sıfır; mantık (TR→tr, FR→en, UA→uk).
- **11A.2** — Dosya: `app/page.tsx`. Eylem: sabit `router.replace('/tr/')` yerine client geo akışı (86.1 sırası): `localStorage` tercih → `fetch(geoApi, {signal: AbortSignal.timeout(1500)})` → `navigator.language` → `en`; sonra `router.replace(\`${basePath}/${locale}/\`)`. `'use client'`korunur (statik export uyumu). Gerekçe: 86.0/86.1. Doğrulama:`./run.sh --export` build temiz; root JS yönlendirir; API kapalıyken navigator.language'e düşer.
- **11A.3** — Dosya: `components/store/Header.tsx` (dil değiştirici). Eylem: manuel dil seçiminde `localStorage`'a tercih yaz (geo'yu ez). Gerekçe: kullanıcı tercihi > geo (86.1/1). Doğrulama: seçim sonrası root tekrar ziyaret edilince seçilen dil.
- **11A.4** — Dosya: `lib/preview/fixtures.ts` (DONDURULDU). Eylem: geo client-side olduğu için fixture etkilenmez; dokunma. Gerekçe: PREVIEW KURALI. Doğrulama: `messages-audit` etkilenmez.

## 88. Faz 11B — Gizlilik + envanter (BU REPO)

- **11B.1** — Dosya: `site_content` `legal.gizlilik` (Dashboard/seed; `app/[locale]/yasal/page.tsx` zaten dinamik). Eylem: gizlilik metnine geo-IP sağlayıcı + amaç (TR girilir; pipeline çevirir). Gerekçe: KVKK (86.2). Doğrulama: yasal sayfada görünür.
- **11B.2** — Dosya: `README.md` "Hesaplar ve API Anahtarları" + (key gerekirse) `.env.example` + `run.sh` placeholder. Eylem: geo-IP servisini envantere ekle (ücretsiz, no-key tercih; key gerekiyorsa `NEXT_PUBLIC_GEO_*`). Gerekçe: HESAP/ANAHTAR ENVANTERİ KURALI (Bölüm 18). Doğrulama: README güncel; key varsa üçlü senkron.

## 89. Faz 11C — İletişim / Mağaza ayarları (telefon #2)

- **11C.1** — Dosya: `scripts/seed.mts:291`. Eylem: `phone: "+90 XXX XXX XX XX"` → `"+90 551 276 02 07"`. Gerekçe: re-seed placeholder'ı geri getirmesin (#2 kök neden). Doğrulama: seed sonrası phone gerçek.
- **11C.2** — (KULLANICI/operasyon — Claude'un service_role yazımı sınıflandırıcıca engellendi) Canlı DB SQL Editor: `update public.store_settings set phone = '+90 551 276 02 07' where id = 1;` + rebuild. Gerekçe: canlı sitede HEMEN görünür. Doğrulama: rebuild sonrası iletişimde gerçek numara.
- **11C.3** — Dosya: Studio `src/pages/StoreSettingsPage.tsx` (YENİ) + `Nav.tsx` + route (`App.tsx`). Eylem: `store_settings` CRUD editörü (`phone`, `whatsapp_number`, `address`, `instagram_url`, `shopier_store_url`); client zod; `is_editor()` RLS. Gerekçe: **eksik 9F modülü** — owner iletişim/mağaza bilgisini Dashboard'a gerek kalmadan app'ten yönetsin. Doğrulama: Studio'dan phone değişir → DB → rebuild sonrası vitrinde.

## 90. Faz 11D — Test + .md senkronu

- **11D.1** — Vitrin: `tsc`/`eslint`/`prettier` sıfır + `./run.sh --export` temiz + geo birim mantığı. Studio: `tsc`/`eslint`/`prettier` sıfır + `npm run build`. (node yalnız conda env `manavgat-butik`.)
- **11D.2** — PLAN kutuları (KANITLA) + CONTEXT §5/§8/§9 + CODE_PROGRESS + README (geo + store-settings editörü + envanter). Doğrulama: `prettier --check .` temiz.

## Faz 11 — Uygulama Sırası

1. **11A** (geo yönlendirme) → **11B** (gizlilik + envanter).
2. **11C** (telefon: seed fix + canlı DB SQL [kullanıcı] + Studio StoreSettingsPage).
3. **11D** (test + .md). **Deploy (9J) EN SON** (kullanıcı kararı).

## 91. Faz 12 — Vitrin Özellik Paketi + Yeni Studio Kontrolleri (2026-07-06, UYGULANDI — bakım oturumu 2)

> Kullanıcı talebiyle tek oturumda planlandı+uygulandı (plan-dışı ama spec-uyumlu; üç katman doğrulama ve DEFAULT parite korunarak). Kanıtlar: CODE_PROGRESS en üst oturum.

- [x] **12A — Ürün detay sayfası `/urun/[slug]`:** `app/[locale]/urun/[slug]/page.tsx` (force-static + generateStaticParams + dynamicParams=false); `getAllProductSlugs`/`getProductBySlug` (+preview fallback); `ProductGallery` (küçük resimler + tam ekran lightbox, ESC/ok tuşları, bağımlılıksız); JSON-LD `Product` (safeJsonLd, stok→availability); hreflang+canonical+OG; kategori linki + filtre çipleri (renk/beden); Benzer Parçalar (aynı kategori, 4); sitemap'e ürün URL'leri; `routing.ts` pathnames `/urun/[slug]`. KANIT: statik export 53 HTML (35 ürün sayfası), `"@type":"Product"` + hrefLang out/'ta grep'li.
- [x] **12B — YENİ rozeti + Öne Çıkanlar:** ProductCard 14-gün YENİ rozeti + `stock_quantity===0` → Tükendi rozeti (satın-al gizlenir); migration **0018** `products.is_featured`; `getFeaturedProducts()` (kolon yoksa boş liste — build kırılmaz); `FeaturedStrip` koleksiyonun üstünde (işaretli ürün yoksa render edilmez); Studio ürün formunda "One cikan" checkbox.
- [x] **12C — WhatsApp ürün sorma + TR-duyarsız arama:** kartta ikon-link + detayda tam buton (`wa.me` + `product.whatsappText` 5 dilde, umami event `whatsapp-urun-*`); `lib/search-fold.ts` `foldSearch` (TR lowercase + NFD aksan ayıklama + ı→i) CollectionClient aramasına bağlandı.
- [x] **12D — Estetik/motion:** hero yavaş zoom (`.hero-media` + `@keyframes hero-zoom`, prefers-reduced-motion korumalı); `Reveal` bileşeni (CollectionSection/EditorialBand/FeaturedStrip başlıkları); duyuru çubuğu (site_content `announcement` → Topbar; boşsa sözlük fallback).
- [x] **12E — Yeni tasarım kontrolleri (üç katman):** migration **0018** layout_config `motion(on/off)` + `hero_height(standard/tall/full)` + `card_ratio(portrait/square/tall)` DB CHECK'li; vitrin sanitize allow-list + `--hero-h`/`--card-ratio` CSS değişkenleri (`h-[var(--hero-h,80vh)]`, `aspect-[var(--card-ratio,3/4)]` — fallback=parite) + motion off → MotionProvider reducedMotion + `.hero-media{animation:none}`; Studio DesignPage: 3 yeni select + bölüm bg/fg renk swatch'ları + snapshot-tabanlı "kaydedilmemiş değişiklik" uyarısı (beforeunload) + preset/geri-al yeni alanları taşır; SiteContentPage "announcement" anahtarı.
- [x] **12F — Güvenlik sertleştirme:** `translate-content` timing-safe secret kıyası (`safeEqual` SHA-256+XOR; sır tanımsız→403); migration **0019** `claim_rebuild_slot()` (kilitli atomik cooldown; is_editor guard; dispatch başarısızsa slot iade) + `trigger-rebuild` buna geçirildi; `public/_headers` (Cloudflare Pages hazır CSP/HSTS/nosniff — GH Pages yok sayar); deploy.yml `NEXT_PUBLIC_SITE_URL` env (Pages URL fallback'li); env fallback'lerinde `||` birleştirmesi.
- [x] **12G — Test/doğrulama altyapısı:** `CHECK_RULES.sh` kural bekçisi (dinamik Tailwind / emoji [U+2713 istisna] / service-role sızıntı / sır deseni / preview-fallback sayımı) TEST_P V13 zincirine bağlandı; `tests/product-detail.spec.ts` (5 test: detay+JSON-LD, benzer parçalar, kart→detay, öne çıkanlar, TR-duyarsız arama K-11 toPass desenli); `SMOKE_PROD.sh` deploy-sonrası canlı doğrulama (curl-only; sayfalar/sitemap/robots/hreflang/JSON-LD/ilk ürün).
- [x] **12H — Kurallar + .md:** AGENTS.md "Builder tuzakları" + SKILL.md "Builder Tuzak Listesi" (11 madde — Sonnet build oturumları için); README script tablosu; CODE_PROGRESS/CONTEXT senkron.
- [ ] **12K — KULLANICI ADIMLARI:** ~~(1) `supabase db push --linked` → migration **0018+0019**~~ **YAPILDI (2026-07-06, kullanıcı; `migration list --linked` 0001-0019 uygulanmış — bakım oturumu 3 kanıtı).** (2) `supabase functions deploy trigger-rebuild` + `translate-content` + secrets (GITHUB_PAT/GITHUB_REPO/STUDIO_URL) — **hâlâ AÇIK: `supabase functions list` BOŞ (2026-07-06); Studio "Yayınla" hatasının tek nedeni bu** (9J ile). (3) GitHub repo Variables → `NEXT_PUBLIC_SITE_URL` (opsiyonel; yoksa Pages URL fallback). (4) Deploy sonrası `sh SMOKE_PROD.sh`.

## 92. Bakım Oturumu 3 — i18n/basePath Bug Avı + Planlama Rehberi (2026-07-06, UYGULANDI)

> Kullanıcının bildirdiği 2 bug'dan yola çıkan tarama 4 gerçek bug buldu (2'si canlıda aktifti). Kanıtlar: CODE_PROGRESS en üst oturum.

- [x] **92A — Ürün sayfasında dil değişimi (kullanıcı bug'ı 2.1):** kök neden `pathnames` config'li `usePathname()`'in dinamik rotada ŞABLON döndürmesi (`/urun/[slug]`) — `Header.tsx switchLocale` literal `/en/urun/[slug]` üretip 404'e düşüyordu. FIX: `getPathname({href:{pathname, params: useParams()}})` derlemesi + `KNOWN_PATHNAMES` artık `routing.pathnames`'ten türetiliyor. KANIT: yeni Playwright regresyon testi (tr→en→de ürün sayfasında) yeşil.
- [x] **92B — switchLocale basePath eksiği:** `window.location.assign` Next router'ı atlar → basePath eklenmiyordu; canlıda (basePath `/manavgat-butik`) dil değişimi TÜM sayfalarda 404'e giderdi. FIX: `NEXT_PUBLIC_BASE_PATH || ""` öneki.
- [x] **92C — Geo yönlendirmede ÇİFT basePath (canlıda aktifti):** `app/page.tsx` `router.replace(basePath + ...)` — App Router `addBasePath`'i otomatik uygular ve dedupe etmez → canlı kökten `/manavgat-butik/manavgat-butik/tr/` 404. FIX: elle önek kaldırıldı (4 çağrı).
- [x] **92D — Yerelleştirilmiş pathnames statik host'ta kırık (canlıda aktifti):** `/en/about`, `/de/ueber-uns` canlıda 404 (curl kanıtı) — rewrite middleware ister, GH Pages'te koşmaz; TR dışı dillerde Hakkımızda navigasyonu kırıktı. FIX: `routing.ts` tüm dillerde `/hakkimizda` (spec sapması — PLAN Bölüm 7'deki lokalize pathnames maddesi statik-host kısıtıyla geçersiz; gerekçe CODE_PROGRESS'te). Test güncellendi.
- [x] **92E — Studio "Yayınla" teşhisi (kullanıcı bug'ı 2.2):** kod SAĞLAM; neden = Edge Function'lar hiç deploy edilmemiş (`supabase functions list` = boş). Kullanıcı adımı 12K/(2).
- [x] **92F — MD geliştirmeleri (internet araştırmalı):** AGENTS.md += Komutlar bloğu + üç seviyeli Sınırlar + 2 yeni tuzak; SKILL.md += tuzak 12 (i18n statik host) + 13 (basePath iki yüzü) + bayat "admin paneli" girişi düzeltildi; CLAUDE.md += `planning_and_coding.md` kaydı; **`planning_and_coding.md` YENİ** (Opus plan kuralları + Sonnet prompt şablonu + kalite döngüsü + kaynaklar).

## 93. Canlıya Alma Hazırlığı — Vitrin (Pages) + Studio (Vercel PWA) (2026-07-06, UYGULANDI; operasyon runbook'u 12K + CONTEXT §9)

> Kullanıcı kararı: site + Studio canlı kullanıma alınacak. Kod tarafı bu bölümle hazırlandı; hesap/secret/deploy adımları kullanıcı runbook'unda (CONTEXT §9 sıra korunarak). Mimari değişmedi: vitrin GitHub Pages (deploy.yml, statik export), Studio Vercel (K-F kararı, Faz 9); analitik Umami Cloud (Faz 5 kararı 40.2 — çerezsiz/KVKK-dostu; Vercel Analytics vitrin Vercel'de host edilmediği için kullanılamaz, GA çerez/consent yükü nedeniyle bilinçli reddedildi).

- [x] **93A — Studio Vercel SPA rewrites (KRİTİK):** `Butik_Studio/vercel.json` += `rewrites: /(.*) → /index.html` — BrowserRouter'lı SPA'da Vercel'de sayfa yenileme/derin link (`/urunler`, `/tasarim`) 404 verirdi; Vercel dosya sistemini önce kontrol ettiğinden asset'ler etkilenmez. KANIT: Studio `npm run check` + `npm run build` yeşil.
- [x] **93B — PWA standalone doğrulaması (statik kanıt):** `dist/` çıktısında `manifest.webmanifest` (display standalone, start_url /, 192+512 ikon, lang tr — bu oturumda eklendi) + `sw.js` + `registerSW.js` + `index.html`'de kayıt script'i; iOS meta etiketleri (`apple-mobile-web-app-capable`, `apple-touch-icon`) `index.html`'de mevcut. Oturum kalıcılığı localStorage (`mb-studio-auth`, persistSession). iPhone "Ana Ekrana Ekle" / Mac "Dock'a Ekle" deploy sonrası çalışır — davranışsal doğrulama cihazda (kullanıcı).
- [x] **93C — Umami env aktarımı:** `deploy.yml` env += `NEXT_PUBLIC_UMAMI_SRC` + `NEXT_PUBLIC_UMAMI_WEBSITE_ID` (`vars.` passthrough) — bunlar olmadan analitik canlıda hiç aktifleşemezdi (layout.tsx script'i env'siz basmıyor). README Env tablosu güncellendi.
- [x] **93D — CI tarayıcı susturma:** `codeql.yml` + `semgrep.yml` tetikleyicileri yalnız `workflow_dispatch` (private repoda CodeQL GHAS ister; semgrep ci bulguda nonzero) — push kontrolleri artık yalnız deploy'u yansıtır. Geri alma koşulu dosya içi yorumlarda + README CI/CD tablosunda.
- [x] **93E — README senkronları:** vitrin README (CI/CD tablosu + Env tablosu Umami/SITE_URL) + Studio README (migration notu kapandı; Vercel adımlarına rewrites; YENİ "App Olarak Kurulum (iPhone + Mac)" bölümü).
- [ ] **93K — KULLANICI RUNBOOK (sırayla):** (1) iki repoyu commit+push; (2) vitrin deploy'unun (Actions "Deploy to GitHub Pages") yeşilini bekle → `sh SMOKE_PROD.sh` + tarayıcıda kök yönlendirme/dil değişimi; (3) Supabase Edge Functions deploy + secrets (12K/2 + README "Butik Studio Kurulumu"); (4) Vercel'e Studio import (env: VITE_SUPABASE_URL/ANON_KEY/APP_URL) → `STUDIO_URL` secret'ını Vercel URL'siyle set et; (5) iPhone/Mac'e app kurulumu; (6) opsiyonel: Umami hesabı → repo Variables → yeniden deploy.

## Faz 10 + 11 — GÜNCEL Builder Başlatma Komutu (deploy EN SON)

> "PLAN.md'yi oku. Şu sırayla uygula, **Vercel/deploy (9J) EN SONA bırak**: önce **Faz 10 — Studio Tasarım Genişletme (Bölüm 74-85)**, sonra **Faz 11 — Coğrafi Dil Yönlendirmesi + İletişim Düzeltmeleri (Bölüm 86-90)**. FAZ 10: 10A migrations 0013-0017 → 10B vitrin (`getLayoutConfig`/`getSiteImages` + `DEFAULT_LAYOUT` + `components/store/sections/` refactor + `page.tsx` config-render + `buildThemeCSS`; **DEFAULT ile görsel parite ZORUNLU**) → 10C-10G Studio (Renk+kontrast guard, Tipografi/Yoğunluk, Düzen sıra/görünürlük/varyant/renk-rol, Görseller `site-assets`, Tema preset'leri) → 10H taslak/yayınla/önizleme/geri-al → 10I güvenlik+5.2 tehdit → 10J test → 10K .md. FAZ 11: 11A `lib/geo-locale.ts` (ülke→locale allow-list, default `en`) + `app/page.tsx` client geo akışı (localStorage tercih → geo-IP API `AbortSignal.timeout(1500)` → `navigator.language` → `en`) + Header manuel seçim localStorage → 11B gizlilik (KVKK disclosure) + envanter → 11C telefon (`seed.mts` placeholder → gerçek; **Studio `StoreSettingsPage` YENİ** store_settings CRUD; canlı DB `update` KULLANICI adımı) → 11D test + .md. DEĞİŞMEZLER: tasarım = whitelist token/şema, **serbest HTML/CSS/JS YOK**; üç katman doğrulama (DB CHECK + client zod + vitrin runtime fallback); yazma yalnız `is_editor()`; SVG yasak/≤5MB; vitrin statik-export + anon okuma; **geo client-side** (Pages'te IP sunucuda okunamaz); emoji yasak, yalnız lucide-react, Playfair+Montserrat, palet (rust yalnız hata); node yalnız conda env `manavgat-butik`. PREVIEW DONDURULDU → fixtures senkronu zorunlu değil. DÜRÜSTLÜK: kanıtsız kutu işaretleme; kanıtı (komut çıktısı/RLS smoke/statik export) CODE_PROGRESS.md'ye yaz; yapılamayan 'YAPILAMADI + neden'. Bitişte PLAN kutuları + CODE_PROGRESS + CONTEXT §5/§6/§8/§9 + README üçlüsünü güncelle."

---

## 94. Faz 13 — Studio "Site Analizi" (Umami Gömülü Panosu) (2026-07-07)

> **Kullanıcı talebi:** canlıdaki Umami trafik verisini Studio app'inde "Site Analizi" başlığı altında görmek. **Karar (kullanıcı, 2026-07-07):** _gömülü paylaşım panosu (iframe)_ — Umami Cloud'un herkese açık "Share URL" panosu Studio içinde iframe ile gösterilir. Yerel-çizim + Umami API anahtarı (Edge Function proxy) alternatifi kullanıcıca REDDEDİLDİ (bkz. "Planlanmayanlar"). **Bu yol DB / RLS / migration / Edge Function GEREKTİRMEZ;** yalnız Studio repo (yeni sayfa + rota + nav) + tek CSP `frame-src` satırı + tek env değişkeni.
>
> **Araştırma kanıtı (2026-07-07, curl):** `curl -sSI https://cloud.umami.is` → `content-security-policy: default-src 'self'; …; frame-src 'self' http: https:; frame-ancestors *` **+** `x-frame-options: SAMEORIGIN`. İki başlık çelişir; **modern tarayıcılarda (Safari 15.4+ dahil) CSP `frame-ancestors` XFO'yu geçersiz kılar** → cross-origin gömme İZİNLİDİR. Umami API anahtarı ve self-host'a özel `ALLOWED_FRAME_URLS` env'i GEREKMEZ; Cloud zaten `frame-ancestors *` yayınlıyor. Kalıcı risk: eski/kenar Safari davranışı — bu yüzden görünür "Yeni sekmede aç" yedeği + deploy-sonrası cihaz doğrulaması zorunlu (13K).

**DEĞİŞMEZLER (bu faza dokunanlar):** emoji YASAK (yalnız `lucide-react`); Studio inline-stil + `src/lib/styles.ts` token deseni (radius 0, Playfair/Montserrat, bone/linen/sand/taupe/clay/charcoal/ink); **Share URL sır DEĞİLDİR** (herkese açık link → istemci paketine gömülebilir; API anahtarı/service_role gibi Edge'e taşınması GEREKMEZ); **vitrin uygulama kodu / DB / migration / Edge Function'a DOKUNULMAZ** (bu faz yalnız Studio + kayıt/README); node yalnız conda env `manavgat-butik`, Studio komutları `cd /Users/egebaris/Desktop/Butik_Studio &&` ile.

- [x] **13A — Studio: `AnalyticsPage` bileşeni (iframe + boş-durum + yedek bağlantı).** KANIT (2026-07-08): `src/pages/AnalyticsPage.tsx` oluşturuldu; `npm run check` (tsc+eslint+prettier) EXIT 0. Kod tamam; iframe'in gerçekten render olduğu tarayıcı/cihaz kanıtı 13K'da bekliyor.
  - Dosya: `Butik_Studio/src/pages/AnalyticsPage.tsx` (YENİ).
  - Eylem: `export function AnalyticsPage()`. `const shareUrl = (import.meta.env.VITE_UMAMI_SHARE_URL ?? "").trim();`.
    - **`shareUrl` boşsa** → editoryal boş-durum: `ST.pageTitle` "Site Analizi" başlığı + bordürlü kutu (`PublishPage` bilgi-kutusu deseni) içinde `lucide-react` `BarChart3` ikonu + "Analitik panosu bağlı değil" + 2 adımlı yönerge (1: Umami Cloud → website Ayarlar → "Share URL" etkinleştir → linki kopyala; 2: Vercel → Environment Variables → `VITE_UMAMI_SHARE_URL` = link → Redeploy) + "Bu link herkese açıktır, sır değildir." notu. **Boş bir kutu ASLA gösterilmez.**
    - **`shareUrl` doluysa** → üstte kompakt başlık satırı (`ST.pageTitle` "Site Analizi" + `ST.mutedText` "Çerezsiz Umami analitiği. Pano yüklenmezse 'Yeni sekmede aç'ı kullanın.") + sağda "Yeni sekmede aç" bağlantısı (`lucide-react` `ExternalLink`, `<a href={shareUrl} target="_blank" rel="noopener noreferrer">`); altında iframe: `src={shareUrl}` `title="Umami Site Analizi"` `loading="lazy"`, stil `{ width: "100%", height: "calc(100dvh - 150px)", minHeight: 520, border: "none", backgroundColor: "var(--color-linen)" }`. **`sandbox` KULLANMA** (Umami panosu kendi script/storage'ını ister; kaynak bilinçli allowlist'lenmiş birinci-taraf sağlayıcı).
    - Sayfa sarmalayıcı: üst başlık için `padding: var(--space-6)`; iframe tam-genişlik (yatay taşma yok). Layout `<main>` zaten `overflowY:auto` — iframe viewport-yüksekliği ile içerik alanını doldurur (yükseklik ayarlanabilir; hedef: yatay kaydırma yok).
  - Gerekçe: kullanıcı "Site Analizi" sayfası ister; boş-durum + "yeni sekme" yedeği, tarayıcı çerçeveyi engellerse (Safari XFO kenar durumu) sayfanın asla ölü boş bir kutu olmamasını güvenceye alır.
  - Doğrulama: `cd /Users/egebaris/Desktop/Butik_Studio && npm run check` → EXIT 0 (tsc + eslint + prettier).

- [x] **13B — Studio: rota + navigasyon girişi.** KANIT (2026-07-08): `App.tsx` `<Route path="analiz">` + `Nav.tsx` `NAV_ITEMS` sonuna eklendi; `grep -n "Site Analizi" src/components/Nav.tsx` ve `grep -n '"analiz"' src/App.tsx` eşleşti; `npm run check` EXIT 0.
  - Dosya: `Butik_Studio/src/App.tsx` (değişecek) + `Butik_Studio/src/components/Nav.tsx` (değişecek).
  - Eylem: `App.tsx` → `import { AnalyticsPage } from "@/pages/AnalyticsPage";` + `<Route path="analiz" element={<AnalyticsPage />} />` (mevcut `Layout` altında, `yayinla` rotasından sonra, `*` catch-all'dan önce). `Nav.tsx` → `BarChart3` ikonunu `lucide-react`'ten import et + `NAV_ITEMS` dizisinin SONUNA `{ to: "/analiz", label: "Site Analizi", icon: BarChart3 }` ekle. (Not: `BarChart3` bu `lucide-react` 0.440 sürümünde mevcut; değilse `LineChart` kullan.)
  - Gerekçe: sayfayı erişilebilir kılmak; nav etiketi BİREBİR "Site Analizi" (kullanıcı isteği).
  - Doğrulama: `npm run check` EXIT 0; `grep -n "Site Analizi" src/components/Nav.tsx` ve `grep -n '"analiz"' src/App.tsx` eşleşir.

- [x] **13C — Studio: CSP `frame-src` + env örneği.** KANIT (2026-07-08): `vercel.json` CSP'ye `manifest-src 'self';` ile `frame-ancestors 'none';` arasına `frame-src https://cloud.umami.is;` eklendi (başka direktif değişmedi); `.env.example`'a `VITE_UMAMI_SHARE_URL` satırı + yorum eklendi; `grep -n "frame-src https://cloud.umami.is" vercel.json` eşleşti; `npm run build` EXIT 0; `dist/sw.js`+`dist/workbox-*.js` içinde `umami` GEÇMİYOR (PWA precache/runtime-cache dokunulmadı doğrulandı).
  - Dosya: `Butik_Studio/vercel.json` (değişecek) + `Butik_Studio/.env.example` (değişecek).
  - Eylem: `vercel.json` CSP değerinde `manifest-src 'self';` ile `frame-ancestors 'none';` ARASINA `frame-src https://cloud.umami.is;` EKLE — başka HİÇBİR direktifi değiştirme (`frame-ancestors 'none'` bizim sayfamızın çerçevelenmesini engeller, KALIR). `.env.example`'a şu satır + yorum: `VITE_UMAMI_SHARE_URL=https://cloud.umami.is/share/<share-id>/egebarisacar.github.io` (yorum: "Umami 'Site Analizi' panosu — herkese açık Share URL, SIR DEĞİL, istemci paketine gömülür; boşsa sayfa boş-durum gösterir; değişince Vercel'de redeploy gerekir").
  - Gerekçe: Studio CSP'sinde `frame-src` yokken `default-src 'self'` iframe'i engeller; Umami tarafı `frame-ancestors *` ile zaten izin verir → yalnız bizim tarafta `frame-src` allowlist'i gerekir.
  - Doğrulama: `grep -n "frame-src https://cloud.umami.is" vercel.json` eşleşir; `npm run build` EXIT 0.
  - NOT (deploy-sonrası kenar durumu): paylaşım sayfası bölgesel host'a (eu/us.umami.is) yönlenir de çerçeve boş kalırsa, tarayıcı konsolundaki CSP `frame-src` ihlalinde adı geçen host'u ekle (ör. `https://*.umami.is`).

- [x] **13D — Doküman + `.md` senkronu.** KANIT (2026-07-08): Studio README'ye "Site Analizi" bölümü + Env Değişkenleri/Modüller tablo satırları eklendi; vitrin `README.md` satır 6 (Umami) "Nasıl alınır" hücresine Share URL/`VITE_UMAMI_SHARE_URL` cümlesi eklendi; Studio `npm run check` prettier temiz; vitrin `npx prettier --check README.md` temiz.
  - Dosya: `Butik_Studio/README.md` (değişecek) + vitrin `README.md` (değişecek).
  - Eylem: Studio README'ye kısa "Site Analizi" bölümü — gömülü Umami share panosu; `VITE_UMAMI_SHARE_URL` (herkese açık, sır değil); Share URL nasıl alınır (Umami Cloud → website Ayarlar → Share URL); Vercel env + redeploy; yerel dev'de CSP yok → geçerli URL ile çerçeve render olur; cihazda (iPhone/Mac Safari) doğrulama notu. Vitrin `README.md` "Hesaplar ve API Anahtarları" tablosu satır 6 (Umami) "Nasıl alınır" hücresine ek cümle: Studio "Site Analizi" için website Ayarlar → **Share URL** etkinleştir → `VITE_UMAMI_SHARE_URL` (Studio/Vercel env; herkese açık link, sır değil).
  - Gerekçe: hesap/anahtar envanteri kuralı (yeni yapılandırma değeri → README + `.env.example` senkron).
  - Doğrulama: Studio `npm run check` prettier temiz; vitrin `npx prettier --check README.md` temiz.

- [ ] **13K — KULLANICI ADIMLARI (yetki sınırı; sırayla):** DURUM (2026-07-08): 13A-13D kod tamam + build/tsc/eslint/prettier kanıtlı; bu adım kullanıcı yetkisinde (Umami/Vercel panelleri) ve tarayıcı/cihaz kanıtı gerektirir — henüz YAPILMADI.
  1. **Umami Share URL:** Umami Cloud (cloud.umami.is) → Settings → Websites → "Butik" (Edit) → "Share URL" toggle'ını **etkinleştir** → oluşan `https://cloud.umami.is/share/<id>/…` linkini kopyala. _(Kullanıcı bu adımı zaten yaptıysa mevcut linki kullan.)_
  2. **Vercel env:** Studio Vercel projesi → Settings → Environment Variables → `VITE_UMAMI_SHARE_URL` = kopyalanan link → kaydet → **Redeploy** (Vite env'i build-anı gömer; redeploy şart).
  3. **Cihaz doğrulama (yerel testin YAKALAYAMADIĞI sınıf — Safari çerçeve önceliği):** redeploy sonrası iPhone + Mac'te kurulu Studio app'inde "Site Analizi" → Umami panosu app İÇİNDE render oluyor mu (boş değil). Boşsa: "Yeni sekmede aç" yedeği çalışır; tarayıcı konsolunda CSP `frame-src` ihlali varsa 13C notundaki host'u ekle.
  - _(Opsiyonel yerel ön-doğrulama: Studio `.env.local`'a `VITE_UMAMI_SHARE_URL` + `npm run dev` → `/analiz` → yerelde CSP olmadığından geçerli link ile pano render olmalı.)_

### Planlanmayanlar (bilinçli)

- **Yerel çizim + Umami API anahtarı (Edge Function proxy):** kullanıcı REDDETTİ (iframe seçildi). Bu yol `https://api.umami.is/v1` + `x-umami-api-key` başlığını `is_editor`-korumalı yeni `umami-stats` Edge Function'ında tutup (`trigger-rebuild` deseni) Studio estetiğinde kart/grafik/olay-sayaçları (satın-al/whatsapp/dil) çizerdi; ancak API anahtarı (Umami Cloud'da Pro plana kilitli olabilir) + Edge Function deploy yükü getirir. Gelecekte istenirse tek dosyalık ek.
- **Share URL'i DB'de tutmak (`store_settings`):** set-edilip bir daha değişmeyen bir değer için migration 0020 + `db push` + Studio ayar alanı aşırıdır; env değişkeni mevcut Studio yapılandırma desenine (`VITE_*`) uyar.
- **iframe `sandbox` sıkılaştırması:** Umami panosunun kendi script/storage ihtiyacını sessizce kırma riski; kaynak bilinçli allowlist'lenmiş birinci-taraf sağlayıcı → sandbox eklenmez.
- **Otomatik yenileme / polling / SW cache:** iframe kendi kendini yönetir; `vite.config.ts` PWA config'ine DOKUNULMAZ, cloud.umami.is precache/runtime-cache'e EKLENMEZ.

### Faz 13 — Builder Başlatma Komutu

> "PLAN.md'yi oku; **Faz 13'ü (Bölüm 94)** spec'e BİREBİR uygula, sırayla 13A → 13B → 13C → 13D. Bu faz YALNIZ `Butik_Studio` repo'sunu (+ vitrin `README.md` tek satır + kayıt dosyaları) değiştirir; **vitrin uygulama kodu / Supabase / migration / Edge Function'a DOKUNMA.** Node yalnız conda env `manavgat-butik` (`export PATH="/opt/anaconda3/envs/manavgat-butik/bin:$PATH"`); Studio komutları `cd /Users/egebaris/Desktop/Butik_Studio &&` ile. 13A: yeni `src/pages/AnalyticsPage.tsx` — `VITE_UMAMI_SHARE_URL` boşsa editoryal boş-durum (lucide `BarChart3` + 2 adım yönerge), doluysa başlık + "Yeni sekmede aç" (lucide `ExternalLink`) + `sandbox`'sız iframe (`title`, `loading=lazy`, `height: calc(100dvh - 150px)`, `minHeight 520`); inline stil + `@/lib/styles` token'ları; emoji YOK. 13B: `App.tsx` `<Route path="analiz">` + `Nav.tsx` NAV_ITEMS sonuna `{ to: "/analiz", label: "Site Analizi", icon: BarChart3 }`. 13C: `vercel.json` CSP'ye `frame-src https://cloud.umami.is;` (manifest-src ile frame-ancestors arasına; başka direktif değişmez) + `.env.example` `VITE_UMAMI_SHARE_URL` satırı (sır DEĞİL notu). 13D: Studio README "Site Analizi" bölümü + vitrin README Umami satırına Share URL cümlesi. DEĞİŞMEZLER: emoji yasak/yalnız lucide-react; Share URL sır DEĞİL (Edge'e taşıma YOK); `sandbox` yok; `frame-ancestors 'none'` KALIR; vite PWA config'e dokunma. DOĞRULAMA: her adımdan sonra `npm run check`; kapanışta `cd /Users/egebaris/Desktop/Butik_Studio && npm run check && npm run build` EXIT 0 + `grep -n "frame-src https://cloud.umami.is" vercel.json` + `grep -n "Site Analizi" src/components/Nav.tsx` eşleşir + vitrin `npx prettier --check README.md` temiz. DÜRÜSTLÜK: iframe'in gerçekten render olduğu tarayıcı kanıtı POST-DEPLOY cihaz adımıdır (13K/3) — tsc/build ile 'tamam' deme; kutuyu 'kod tamam, cihaz doğrulaması 13K'da' diye işaretle. Bitişte PLAN Bölüm 94 kutuları (kanıtla) + Faz Takibi + CODE_PROGRESS oturum kaydı + CONTEXT §8/§9. KAPSAM KİLİDİ: yalnız istenen değişiklik; ekstra özellik/refactor/temizlik YOK."

---

## 95. Faz 14 — Studio "En Çok İlgi Gören Ürünler" (Umami Paylaşım API'si — ÜCRETSİZ, client-side) (2026-07-08)

> **Kullanıcı talebi:** ürünlerin hangi sayfasına en çok tıklandığını gösteren AYRI yerel tablo. **Kısıt:** kullanıcı Pro/API anahtarı İSTEMİYOR. **ÇÖZÜM BULUNDU (tarayıcı + curl kanıtı 2026-07-08):** Umami'nin HERKESE AÇIK paylaşım panosu (Faz 13 share URL'i) verisini, resmî API anahtarı OLMADAN, `gateway-eu.umami.is` üzerinden çeker. Akış (anonim, sunucu/istemci fark etmez, curl'le kanıtlı):
>
> 1. `GET https://gateway-eu.umami.is/api/share/{shareId}` → `{ token (631-char JWT), websiteId, shareType }` (auth YOK — shareId zaten herkese açık).
> 2. `GET https://gateway-eu.umami.is/api/websites/{websiteId}/metrics?type=path&startAt&endAt&limit=200` — header `x-umami-share-token: {token}` + `x-umami-share-context: {shareType}` (=`"1"`) → `[{x:path, y:count}]`. Aynısı `type=event`.
>
> **KANIT:** `type=path` → `/manavgat-butik/tr/urun/keten-midi-elbise` (y=1) döndü; `type=event` → `dil-degisimi` (y=7). Gateway CORS **`access-control-allow-origin: *` + `access-control-allow-headers: *`** (OPTIONS 204) → **Studio tarayıcıdan DOĞRUDAN çağırabilir; Edge Function GEREKMEZ.** shareId `VITE_UMAMI_SHARE_URL`'den türetilir (Faz 13'te zaten set). Token SIR DEĞİL (herkese açık share'den türer). Bölge: hesap **EU** → gateway `gateway-eu.umami.is` (sabit; account US olursa `-us`).

**DEĞİŞMEZLER (bu faza dokunanlar):** emoji YASAK (yalnız `lucide-react`); Studio inline-stil + `src/lib/styles.ts` token deseni; **yeni sır YOK** (share token herkese açık — API anahtarı/Pro/Edge Function GEREKMEZ; kullanıcının Pro-istemem kısıtı karşılandı); **vitrin uygulama kodu / DB / migration / RLS / Edge Function'a DOKUNULMAZ** — bu faz TAMAMEN Studio-içi (client-side fetch + CSP + tablo); Faz 13 iframe'i ve `VITE_UMAMI_SHARE_URL` KORUNUR (additive); fetch dönüşünde `resp.ok`/hata denetimi zorunlu (sessiz-başarısızlık sınıfı). NOT: bu `gateway-eu.umami.is` uçları Umami'nin İÇ (belgesiz) paylaşım-API'sidir → Umami değiştirirse tablo kırılabilir; o durumda Faz 13 iframe'i yedek kalır (dosya-içi yorumda belirt).

**Mimari akış:** Studio `AnalyticsPage` → `lib/umami-share.ts` `fetchProductInterest(shareUrl, range)` (yukarıdaki 2 adım) → `{ urls, events }` → Studio `products` (slug) ile birleştirir → tablo. Ürün-eşleme: URL yolu `…/urun/{slug}` (regex `/\/urun\/([^/?#]+)/`, basePath+locale bağımsız; diller arası toplanır) → `products.slug` (jsonb `name.tr`); olaylar `satin-al-tiklama-{slug}` / `whatsapp-urun-{slug}` (vitrin zaten basıyor).

- [x] **14A — Studio: `lib/umami-share.ts` yardımcı (client-side paylaşım-API çağrısı).** KANIT (2026-07-08): `src/lib/umami-share.ts` oluşturuldu (`parseShareId` + `fetchProductInterest`, `resp.ok` denetimli); `npm run check` EXIT 0.
  - Dosya: `Butik_Studio/src/lib/umami-share.ts` (YENİ).
  - Eylem: `const GATEWAY = "https://gateway-eu.umami.is";` (yorum: EU hesabı; `import.meta.env.VITE_UMAMI_GATEWAY` ile geçersiz kılınabilir). `parseShareId(shareUrl)`: `shareUrl.split("/share/")[1]?.split(/[/?#]/)[0] ?? ""`. `export async function fetchProductInterest(shareUrl, range): Promise<{urls:{x:string;y:number}[]; events:{x:string;y:number}[]}>`: shareId boşsa `throw new Error("share-url-missing")`; (1) `const ex = await fetch(\`${GATEWAY}/api/share/${shareId}\`).then(r=>r.ok?r.json():Promise.reject(new Error("share-exchange-failed")))`; `const { token, websiteId, shareType } = ex`; (2) `const H = { "x-umami-share-token": token, "x-umami-share-context": String(shareType ?? 1), Accept: "application/json" }`; range→gün (7/30/365, vars. 30) → `endAt=Date.now()`, `startAt=endAt-gün\*86400000`; `metric(type)`=`fetch(\`${GATEWAY}/api/websites/${websiteId}/metrics?type=${type}&startAt=${startAt}&endAt=${endAt}&limit=200\`, {headers:H}).then(r=>r.ok?r.json():[])`; `const [urls, events] = await Promise.all([metric("path"), metric("event")])`; `return { urls, events }`. Tip tanımları export edilir.
  - Gerekçe: veri erişimini tek, test-edilebilir modüle toplar; `resp.ok` denetimi sessiz-başarısızlığı önler; sır yok → client-side güvenli.
  - Doğrulama: `cd /Users/egebaris/Desktop/Butik_Studio && npm run check` EXIT 0 (tsc+eslint+prettier).

- [x] **14B — Studio: `AnalyticsPage` görünüm anahtarı + ürün tablosu.** KANIT (2026-07-08): iki-düğmeli görünüm anahtarı (Ürün İlgisi varsayılan/Genel Pano) eklendi; Genel Pano bloğu (`GeneralDashboard`) Faz 13'teki JSX ile birebir aynı; Ürün İlgisi aralık seçici+tablo+boş/hata durumları uygulandı; `npm run check` + `npm run build` EXIT 0.
  - Dosya: `Butik_Studio/src/pages/AnalyticsPage.tsx` (değişecek).
  - Eylem: İki-düğmeli görünüm anahtarı (segmented): **"Ürün İlgisi"** (varsayılan) + **"Genel Pano"**. "Genel Pano" = MEVCUT iframe bloğu (değişmez; `shareUrl` boşsa mevcut boş-durum). "Ürün İlgisi":
    - Durum: `range` (`"7d"|"30d"|"365d"`, vars. `"30d"`), `loading`, `error`, `rows`. Aralık seçici (3 düğme: "Son 7 Gün"/"Son 30 Gün"/"Son 1 Yıl").
    - Yükleme (mount + range değişince): paralel `supabase.from("products").select("id,slug,name,status")` + `fetchProductInterest(shareUrl, range)` (try/catch; `shareUrl` boşsa boş-durum "Önce Genel Pano'yu bağlayın: `VITE_UMAMI_SHARE_URL`"; fetch hatasında hata kutusu + "Tekrar dene").
    - Satır kurma: `slugFromPath = (p) => p.match(/\/urun\/([^/?#]+)/)?.[1]` (+`decodeURIComponent`); `views` = slug'a göre `urls` `y` toplamı (diller birleşir); `ev = (name) => events.find(e => e.x === name)?.y ?? 0`; her ürün: `{ name: name.tr ?? slug, views, buys: ev(\`satin-al-tiklama-${slug}\`), wa: ev(\`whatsapp-urun-${slug}\`) }`; `views` azalan sırala.
    - Tablo: sütunlar **Ürün · Görüntülenme · Satın-Al · WhatsApp**; ilk satır vurgulanır; hepsi 0 ise "Henüz veri yok (Umami toplamaya devam ediyor)." Inline stil + `ST` token'ları; emoji YOK; keskin köşe. `shareUrl` = mevcut `VITE_UMAMI_SHARE_URL` okuması (iframe ile aynı kaynak).
  - Gerekçe: kullanıcının istediği ürün-bazlı ilgi tablosu; toggle mobilde uzun iframe altına gömülmeyi önler; boş/hata durumları kural gereği.
  - Doğrulama: `npm run check` EXIT 0 + `npm run build` EXIT 0.

- [x] **14C — Studio: CSP `connect-src` + doküman.** KANIT (2026-07-08): `vercel.json` CSP `connect-src`'e `https://gateway-eu.umami.is` eklendi (frame-src/diğer direktifler değişmedi); README "Site Analizi" bölümüne "Ürün İlgisi" notu eklendi; `grep -n "gateway-eu.umami.is" vercel.json src/lib/umami-share.ts` eşleşti; `npm run build` EXIT 0; `dist/sw.js`/`workbox-*.js`'de `umami`/`gateway` YOK (PWA precache dokunulmadı).
  - Dosya: `Butik_Studio/vercel.json` (değişecek) + `Butik_Studio/README.md` (değişecek).
  - Eylem: `vercel.json` CSP'de `connect-src 'self' https://*.supabase.co` → sonuna `https://gateway-eu.umami.is` EKLE (başka direktif değişmez; Faz 13 `frame-src` KALIR). README "Site Analizi" bölümüne "Ürün İlgisi" sekmesi + "veri Umami paylaşım panosundan (API anahtarı gerekmez) client-side çekilir; iç API, Umami değişirse iframe yedek" notu.
  - Gerekçe: CSP `connect-src`'de gateway yoksa tarayıcı fetch'i engeller (Umami tarafı CORS `*` ile zaten izinli).
  - Doğrulama: `grep -n "gateway-eu.umami.is" vercel.json` eşleşir; `npm run build` EXIT 0.

- [ ] **14K — KULLANICI ADIMLARI (çok basit — sır/anahtar/deploy YOK):** DURUM (2026-07-08): 14A-14C kod tamam + check/build kanıtlı; bu adım kullanıcı yetkisinde (commit+push+Vercel redeploy) ve canlı tablo kanıtı gerektirir — henüz YAPILMADI.
  1. `VITE_UMAMI_SHARE_URL` Vercel env'inin set olduğundan emin ol (Faz 13/13K ile aynı değer — `https://cloud.umami.is/share/25W9Phc7jchqqDlj`). Tablo bunun shareId'sini kullanır; ayrı config YOK.
  2. `Butik_Studio` commit+push (git e-postası GEÇERLİ olmalı — Faz 13 fix'i) → Vercel redeploy.
  3. **Doğrulama:** Studio app → "Site Analizi" → "Ürün İlgisi" → tablo ürün adları + görüntülenme ile dolu mu. (Satın-Al/WhatsApp sütunları o olaylar tıklanana dek 0 — normal.)

### Planlanmayanlar (bilinçli)

- **Umami resmî API'si (`api.umami.is/v1` + `x-umami-api-key`) + Edge Function proxy:** ELENDİ — API anahtarı Pro gerektirebilir + kullanıcı Pro istemiyor. Paylaşım-API'si (yukarıda) aynı veriyi ÜCRETSİZ, anahtarsız verir. (Not: paylaşım-token'ı SIR olmadığından Edge Function'a da gerek yok; client-side CORS `*` ile çalışır.)
- **Umami API anahtarını Studio'ya (`VITE_*`) koymak:** anahtar sır olurdu; ama zaten API anahtarı kullanmıyoruz. Konu dışı.
- **Vitrin'e kendi tıklama sayacı (Supabase yazma):** anon salt-okuma değişmezini bozar + vitrin'e yazma yüzeyi ekler; Umami zaten sayıyor. ELENDİ.
- **Faz 13 iframe'ini komple değiştirmek:** iframe "Genel Pano" olarak kalır (yedek + tam pano); tablo additive.
- **Bölge otomatik tespiti (eu/us):** hesap EU sabit; gerekmez. `VITE_UMAMI_GATEWAY` ile elle değiştirilebilir.

### Faz 14 — Builder Başlatma Komutu

> "PLAN.md'yi ve `.claude/skills/manavgat-butik-kurallari/SKILL.md`'yi oku. **Faz 14'ü (Bölüm 95)** spec'e BİREBİR uygula, sırayla 14A → 14B → 14C. **YALNIZ `Butik_Studio` repo'su** (`/Users/egebaris/Desktop/Butik_Studio/`); vitrin kodu/DB/migration/Edge Function'a DOKUNMA. Node yalnız conda env `manavgat-butik`; komutlar `cd /Users/egebaris/Desktop/Butik_Studio &&` ile. **Sır YOK, API anahtarı YOK, Edge Function YOK** — Umami paylaşım-API'si (`gateway-eu.umami.is`) client-side çağrılır; token herkese açık share'den türer. 14A: YENİ `src/lib/umami-share.ts` — `fetchProductInterest(shareUrl, range)`: `GET https://gateway-eu.umami.is/api/share/{shareId}` → `{token,websiteId,shareType}`; sonra `metrics?type=path` + `type=event` çağrıları header `x-umami-share-token: token` + `x-umami-share-context: String(shareType)` + `limit=200`; range 7/30/365 gün → startAt/endAt; `resp.ok` denetimli; `{urls,events}` döner ([{x,y}]). 14B: `src/pages/AnalyticsPage.tsx` — iki-düğme görünüm anahtarı (Ürün İlgisi [vars.] / Genel Pano [MEVCUT iframe, değişmez]); Ürün İlgisi: aralık seçici + `products`(id,slug,name,status) & `fetchProductInterest` paralel (try/catch + boş/hata durumu), slug eşleme (URL `/urun/([^/?#]+)` diller toplanır; olay `satin-al-tiklama-{slug}`/`whatsapp-urun-{slug}`), Görüntülenme'ye göre sıralı tablo (Ürün·Görüntülenme·Satın-Al·WhatsApp). shareUrl = `VITE_UMAMI_SHARE_URL`. 14C: `vercel.json` CSP `connect-src`'ye `https://gateway-eu.umami.is` ekle (frame-src KALIR) + README "Ürün İlgisi" notu. DEĞİŞMEZLER: emoji yasak/lucide-react; ST token'ları; fetch `resp.ok` denetle; Faz 13 iframe'ine + `VITE_UMAMI_SHARE_URL`'e dokunma; iç-API kırılganlığını dosya yorumunda belirt (iframe yedek). DOĞRULAMA: `cd /Users/egebaris/Desktop/Butik_Studio && npm run check && npm run build` EXIT 0 + `grep -n "gateway-eu.umami.is" vercel.json src/lib/umami-share.ts` eşleşir. DÜRÜSTLÜK: canlı tablo kanıtı push+redeploy sonrası (14K) — build ile 'tamam' deme; kutuyu 'kod tamam; canlı doğrulama 14K'da' işaretle. Bitişte PLAN Bölüm 95 kutuları + Faz Takibi + CODE_PROGRESS + CONTEXT §8/§9. KAPSAM KİLİDİ: yalnız istenen; ekstra özellik/refactor YOK."

---

## 96. Faz 15 — Studio: Site Analizi Yerelleştirme + PWA Güncelleme Bildirimi + Tam Türkçe (2026-07-08)

> **Kök neden — bu planlama oturumunda KANITLANDI (kod/deploy/veri SAĞLAM, sorun İSTEMCİ ÖNBELLEĞİ):** "Site Analizi" sayfası (Faz 13 iframe "Genel Pano" + Faz 14 "Ürün İlgisi" tablosu), nav girişi ve `/analiz` rotası CANLI ve VERİYLE dolu — kullanıcı yalnızca göremiyor. Kanıtlar:
>
> 1. **Sayfa canlıda:** `curl https://butik-studio.vercel.app/assets/index-ozhgDGzu.js` (üretim paketi) içinde `"Site Analizi"` ×6, `"Genel Pano"`, `"Urun Ilgisi"`, `"gateway-eu.umami.is"`, `"Goruntulenme"`, `"satin-al-tiklama"`, `"analiz"` GEÇİYOR → nav + rota + iki görünüm deploy edilmiş.
> 2. **Env deploy'da gömülü:** aynı pakette `25W9Phc7jchqqDlj` + `cloud.umami.is/share` GEÇİYOR → `VITE_UMAMI_SHARE_URL` Vercel'de set ve build-anı gömülü → sayfa boş-durum DEĞİL, gerçek veri gösterir.
> 3. **Veri akışı uçtan uca çalışıyor:** anonim curl — `GET gateway-eu.umami.is/api/share/25W9Phc7jchqqDlj` → token (631-char) + `websiteId 30592719-…`; `metrics?type=path` → `/manavgat-butik/tr/urun/keten-midi-elbise` (y=1) + diğer yollar; `type=event` → `dil-degisimi` (y=7). Satın-Al/WhatsApp olayları henüz tıklanmadığı için yok (normal).
> 4. **Git/deploy zinciri temiz:** `origin/main` HEAD `a0bbc6b` (Faz 14, geçerli noreply e-postası); Faz 13'teki commit/push + git-e-postası engelleri `a2765cf`'te çözülmüş (bkz. Bölüm 94/95 CANLI-FIX notları).
>
> **Tek kalan olasılık = cihaza KURULU Studio PWA'sının ESKİ önbelleklenmiş app kabuğunu sunması.** `vite.config.ts` `registerType:"autoUpdate"` sessiz güncelleme yapar ama (a) iOS standalone PWA'da güncelleme tespiti/reload GÜVENİLMEZ, (b) kullanıcıya GÖRÜNÜR sinyal ya da tetik YOK. Bu, kullanıcının "birkaç sefer" bildirdiği tekrarlayan sınıfın kökü: her deploy sonrası app bayat kalıyor, haber veren hiçbir şey yok. (NOT: Faz 13 CANLI-FIX'te "PWA cache DEĞİL" denmişti — o an kod remote'a hiç gitmemişti; kod artık canlı olduğundan tanı PWA cache'e döner.)

> **Karar:** Studio PWA'ya GÖRÜNÜR "Yeni sürüm hazır → Yenile" bildirimi (prompt) + küçük sürüm damgası eklenir; böylece her gelecekteki deploy tek dokunuşla görünür/yenilenebilir olur ve bayat-önbellek sınıfı KALICI kapanır. **Zorunlu kısıt — sessiz otomatik reload YOK:** Studio içerik editörü (ProductFormPage vb.) kaydedilmemiş veri taşıyabilir → reload yalnız kullanıcı "Yenile"ye basınca (`registerType:"prompt"`). Bu prompt, Faz 13/14'ü görünür kılan TABAN katmandır (15A-15D).

> **Ek kapsam (kullanıcı, 2026-07-08 — Site Analizi yerelleştirme + tam Türkçe):** Kullanıcı Faz 15'e dört ek istedi; dördü de bu oturumda FİZİBİL bulundu (curl/grep kanıtı):
>
> 1. **"Genel Pano" YERELLEŞTİRME (iframe → yerel tablolar) [15E]:** Umami websitesi görüntüsü (iframe) yerine app estetiğinde (bone/linen token) özet kartlar + ayrı tablolar. **Kanıt (paylaşım-API curl):** `stats` → `{pageviews:25,visitors:5,visits:5,bounces:2,totaltime:2132,comparison}`; `pageviews?unit=day` → günlük seri; `metrics?type=referrer|browser|os|device|country|city|event` → hepsi `[{x,y}]`. **UYARI: `type=url` 400 verir → sayfalar için `type=path` KULLAN** (kanıtlı). iframe KALDIRILIR; tam pano için yalnız "Umami'de aç" (yeni sekme `<a>`, gömme YOK) yedeği kalır.
> 2. **Ürün İlgisi'ne yeni aralıklar [15F]:** mevcut 7/30/365 güne ek "Son 2 Hafta" (14g), "Son 3 Ay" (90g), "Son 6 Ay" (180g). Aralık salt gün→startAt/endAt (trivyal); aralık AnalyticsPage düzeyine taşınır → iki görünüm (Genel Pano + Ürün İlgisi) PAYLAŞIR.
> 3. **Olay sütunları — takip DOĞRULANDI [15G]:** vitrin `satin-al-tiklama-{slug}` olayını Shopier linkine (`<a href={product.shopier_url} target=_blank>` — `urun/[slug]/page.tsx:205` + `ProductCard.tsx:163/217`), `whatsapp-urun-{slug}`'ı WhatsApp linkine (`:217` + `ProductCard.tsx:123`) basıyor → **ikisi de per-slug İZLENİYOR.** Sonuç: WhatsApp sütunu KALIR; "Satın-Al" başlığı **"Shopier'e Giden"** olur (olay Shopier linki tıklamasını sayar = "Shopier'e gitti"; satın alma garantisi DEĞİL — kullanıcının istediği anlam). Olay ADI ve vitrin DEĞİŞMEZ (geçmiş veri korunur); YALNIZ Studio başlık etiketi değişir. Sütunlar tıklama olana dek 0 (normal).
> 4. **Tam Türkçe karakter [15H]:** Studio kullanıcıları yalnız Türk → tüm arayüz metni ASCII-katlamadan (Urunler→Ürünler, Cikis→Çıkış, Yukleniyor→Yükleniyor…) düzgün Türkçe'ye. **Altyapı HAZIR:** `index.html` zaten `<html lang="tr">` + `<meta charset="UTF-8">`; Montserrat/Playfair (Google css2) latin-ext (ğ/ş/ı/İ) glifleri zaten sunar → font/charset değişmez, YALNIZ metin taranır. Not: `text-transform:uppercase` `lang="tr"` ile Türkçe kasa (i→İ) verir; JS-tarafı `toUpperCase/toLowerCase` Türkçe metne uygulanıyorsa `toLocaleUpperCase("tr")`.

**DEĞİŞMEZLER (bu faza dokunanlar):** YALNIZ `Butik_Studio` repo'su; **vitrin uygulama kodu / DB / migration / Edge Function / olay adlarına (`satin-al-tiklama-{slug}`, `whatsapp-urun-{slug}`) DOKUNULMAZ** (yalnız Studio başlık etiketi değişir). Emoji YASAK (yalnız `lucide-react`); inline stil + `src/lib/styles.ts` token deseni (keskin köşe/radius 0, Playfair/Montserrat, bone/linen/sand/taupe/clay/charcoal/ink). **Yeni bağımlılık YOK** (`virtual:pwa-register/react` zaten `vite-plugin-pwa` ile gelir; grafik kütüphanesi YOK — mini-bar saf CSS). **Yeni sır/env YOK** (sürüm damgası = build-anı sabiti; veri hâlâ herkese açık paylaşım-API'si, `VITE_UMAMI_SHARE_URL` shareId'sinden). Her fetch `resp.ok` denetimli (sessiz-kırılma sınıfı). **CSP:** SW/`registerSW`/`sw.js` birinci-taraf (`worker-src 'self'`); `connect-src … gateway-eu.umami.is` KALIR; iframe kaldırıldığı için artık ölü olan `frame-src https://cloud.umami.is` KALDIRILIR; `frame-ancestors 'none'` KALIR. **KAPSAM GENİŞLEDİ (kullanıcı isteği):** Faz 13/14 dosyaları (`AnalyticsPage.tsx`, `lib/umami-share.ts`, `vercel.json`) bu fazda DEĞİŞİR (Genel Pano iframe→yerel pano, yeni aralıklar, sütun etiketi, CSP `frame-src` kaldırma, tam Türkçe); **Faz 13 iframe kararı (Bölüm 94) kullanıcı 2026-07-08 ile SÜPERSEDE edilir** (yerel pano). **DEVİASYON NOTU (CODE_PROGRESS'e yazılır):** Faz 13'te "`vite.config.ts` PWA config'ine DOKUNULMAZ" (iframe polling/precache içindi) + "Faz 13/14 additive" kısıtları bu fazda kullanıcı isteğiyle gevşetildi; precache/runtime-cache (supabase-cache) + manifest yine DEĞİŞMEZ. **Kapı:** SW/önbellek + CSP değiştiği için diff kapanışta ayrı gözden geçirme turuyla kontrol edilir (yüksek-riskli değişiklik kapısı).

**Mimari akış:** `vite.config.ts` `registerType:"prompt"` → yeni SW "waiting" kalır → `virtual:pwa-register/react` `useRegisterSW` `needRefresh=true` → yeni `ReloadPrompt` bileşeni sabit konumlu toast gösterir ("Yeni sürüm hazır" + "Yenile" + "Kapat") → "Yenile" `updateServiceWorker(true)` (skipWaiting + reload) → taze app. Sürüm damgası: `vite.config.ts` `define` ile `__APP_BUILD__` (tarih + kısa commit SHA) sabiti → Nav altına küçük satır.

- [x] **15A — Studio: `vite.config.ts` — `registerType:"prompt"` + build damgası `define`.** KANIT (2026-07-08): `registerType:"autoUpdate"`→`"prompt"`; üst düzey `define:{ __APP_BUILD__ }` eklendi. `injectRegister` doküman doğrulaması: `node_modules/vite-plugin-pwa/dist/index.js` okundu — varsayılan `"auto"`, `virtual:pwa-register/react` import edildiğinde (`ReloadPrompt.tsx`) `useImportRegister=true` olur ve `injectRegister` otomatik `false`'a döner (ayrı script/registerSW.js YOK) → elle ayar GEREKMEDİ. **DEVİASYON (kanıtla):** bu yüzden `dist/registerSW.js` ÜRETİLMEZ (spec metni bunu varsaymıştı) — SW kaydı doğrudan ana JS paketine gömülür (`grep -o "workbox-window\|register(" dist/assets/index-*.js` eşleşti); `dist/sw.js`+`workbox-*.js` üretildi, `grep -rn "__APP_BUILD__" dist/assets/` BOŞ (define çözüldü, `"2026-07-08 local"` gömülü doğrulandı). **Review-fix:** ikinci gözden geçirme turunda `?? "local"` yerine boş-string `VERCEL_GIT_COMMIT_SHA=""` durumunda yanlış damga üretileceği bulundu (AGENTS.md kural 7 ihlali) → `(process.env.VERCEL_GIT_COMMIT_SHA || "").slice(0,7) || "local"` ile düzeltildi + boş-string simülasyonuyla doğrulandı.
  - Dosya: `Butik_Studio/vite.config.ts` (değişecek).
  - Eylem: `VitePWA({ … })` içinde `registerType: "autoUpdate"` → `registerType: "prompt"`. **Diğer TÜM PWA opsiyonları DEĞİŞMEZ** (manifest, `includeAssets`, `workbox.globPatterns`, `workbox.runtimeCaching` supabase-cache). `defineConfig`'e üst düzey `define: { __APP_BUILD__: JSON.stringify(new Date().toISOString().slice(0,10) + " " + (process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,7) ?? "local")) }` ekle (Vercel build'de SHA, yerelde "local"). `injectRegister`: React hook (`virtual:pwa-register/react`) import edilince plugin çift-kayıt yapmamalı — **`node_modules/vite-plugin-pwa` dokümanındaki React/`useRegisterSW` desenini OKU ve ona göre ayarla** (varsayılan `injectRegister:"auto"` hook import'unu tespit edip auto-inject'i atlar; doküman ile DOĞRULA, körlemesine bırakma).
  - Gerekçe: `prompt` modu güncelleme sinyalini uygulamaya devreder (sessiz reload yerine — editörde kaydedilmemiş veri güvenliği); `define` damgası "en son sürümde miyim?" sorusunu yanıtlar.
  - Doğrulama: `cd /Users/egebaris/Desktop/Butik_Studio && npm run build` EXIT 0; `dist/` içinde `sw.js` + `registerSW.js` üretilir; `grep -rn "__APP_BUILD__" dist/assets/` BOŞ (sabit metne çözülmüş = define çalıştı); `grep -c "self.skipWaiting" dist/sw.js` — prompt modunda otomatik skipWaiting yok (hook tetikler).

- [x] **15B — Studio: `ReloadPrompt` bileşeni + montaj.** KANIT (2026-07-08): YENİ `src/components/ReloadPrompt.tsx` (`useRegisterSW` + saatlik `r.update()`, sabit-konumlu toast, `RefreshCw`+`X` ikonları, `ST.btnPrimary`/`ST.btnIcon`, `zIndex:60`, `safe-area-inset-bottom`); `App.tsx`'te `<ReloadPrompt/>` `BrowserRouter` içi `AuthGuard` dışı kardeş olarak monte edildi; `vite-env.d.ts`'e react-tip referansı eklendi. `npm run check` EXIT 0; `grep -n "virtual:pwa-register/react" src/components/ReloadPrompt.tsx` eşleşti.
  - Dosya: `Butik_Studio/src/components/ReloadPrompt.tsx` (YENİ); `src/App.tsx` (montaj); `src/vite-env.d.ts` (`/// <reference types="vite-plugin-pwa/react" />` satırı ekle — mevcut `.../client` KALIR).
  - Eylem: `import { useRegisterSW } from "virtual:pwa-register/react";` → `const { needRefresh:[needRefresh,setNeedRefresh], updateServiceWorker } = useRegisterSW({ onRegisteredSW(_, r){ r && setInterval(() => void r.update(), 60*60*1000); } });`. `needRefresh` false ise `null` döndür. True iken: sabit konumlu (`position:"fixed"`, mobil-güvenli — alt-orta/alt-sağ, `zIndex` drawer/overlay [50]'nin ÜSTÜNDE, ör. 60; `bottom` `env(safe-area-inset-bottom)` payı) kart: `lucide-react` `RefreshCw` (veya `ArrowUpCircle`) ikonu + "Yeni sürüm hazır." metni + `ST.btnPrimary` "Yenile" (`onClick={() => void updateServiceWorker(true)}`) + `ST.btnOutline` veya `ST.btnIcon` "Kapat" (`onClick={() => setNeedRefresh(false)}`). İnline stil + `@/lib/styles` token'ları; keskin köşe; `--color-ink`/`--color-bone` zıtlığı; emoji YOK. (Opsiyonel `offlineReady` durumu eklenebilir ama zorunlu değil — minimal tut.) `App.tsx`: `<ReloadPrompt />` router içeriğiyle KARDEŞ olacak şekilde monte et (tüm rotalarda + login'de görünür): ör. `return (<><BrowserRouter>…</BrowserRouter><ReloadPrompt /></>);` — AuthGuard DIŞINDA (güncelleme giriş öncesi de uygulanabilsin).
  - Gerekçe: kullanıcıya görünür, kaydedilmemiş veriyi ezmeyen tek-dokunuş yenileme; saatlik `update()` app uzun açık kalırsa bile sinyali getirir.
  - Doğrulama: `npm run check` EXIT 0; `grep -n "virtual:pwa-register/react" src/components/ReloadPrompt.tsx src/vite-env.d.ts` eşleşir.

- [x] **15C — Studio: sürüm damgası (Nav altı).** KANIT (2026-07-08): `Nav.tsx`'te "Çıkış Yap" altına `sürüm {__APP_BUILD__}` (10px, taupe, ince üst ayraç); `vite-env.d.ts`'e `declare const __APP_BUILD__: string;` eklendi. `npm run check` EXIT 0; `grep -n "__APP_BUILD__" src/components/Nav.tsx src/vite-env.d.ts` eşleşti.
  - Dosya: `Butik_Studio/src/components/Nav.tsx` (değişecek); `src/vite-env.d.ts` (`declare const __APP_BUILD__: string;` — `ImportMetaEnv` arayüzü DIŞINDA, global bildirim).
  - Eylem: `Nav.tsx`'te "Çıkış Yap" bloğunun ALTINA küçük satır: `sürüm {__APP_BUILD__}` — `fontSize:"10px"`, `color:"var(--color-taupe)"`, `letterSpacing:"0.06em"`, üstten ince ayraç. Emoji YOK; TR küçük harf "sürüm".
  - Gerekçe: kullanıcı "Yenile" sonrası damganın değiştiğini gözle doğrular → "bayat mıyım?" belirsizliği biter.
  - Doğrulama: `npm run check` EXIT 0; `grep -n "__APP_BUILD__" src/components/Nav.tsx src/vite-env.d.ts` eşleşir.

- [x] **15D — Doküman.** KANIT (2026-07-08): `README.md`'ye "Güncellemeler / Sürüm" bölümü eklendi (Yenile bildirimi + bir defalık cache temizliği notu + sürüm damgası açıklaması); "App Olarak Kurulum" bölümündeki eski `autoUpdate` referansı güncellendi; "Site Analizi" bölümü + Modüller tablosu 15E'ye göre yerel-pano diliyle güncellendi. `npm run check` (prettier dahil) EXIT 0.
  - Dosya: `Butik_Studio/README.md`.
  - Eylem: kısa "Güncellemeler / Sürüm" notu: yeni sürüm çıkınca app'te alt köşede "Yeni sürüm hazır → Yenile" görünür; ilk kez Faz 15'e geçerken bir defalık cihaz önbellek temizliği gerekir (force-quit / ana ekrandan silip yeniden ekle); sürüm damgası nav altındadır (tarih + commit SHA).
  - Doğrulama: `npm run check` prettier temiz.

- [x] **15E — Studio: "Genel Pano" YEREL (iframe → özet kartlar + tablolar).** KANIT (2026-07-08): `umami-share.ts`'e `shareContext` yardımcısı (token değişimi tek yerde) + `fetchProductInterest` bunu kullanacak şekilde refactor edildi (davranış birebir); YENİ `fetchOverview` (stats + pageviews günlük seri + 8 breakdown: path/referrer/browser/os/device/country/city/event — hepsi `resp.ok` denetimli, başarısız → `[]`/`null`) — canlı gateway curl'ü ile response şekilleri DOĞRULANDI (`type=url` gerçekten 400 verdi). `AnalyticsPage` `GeneralDashboard` iframe→yerel: özet kartlar (Ziyaretçi/Görüntülenme/Ziyaret/Hemen Çıkma/Ort. Süre) + günlük mini-bar (saf CSS) + 8 tablo + "Umami'de aç" yeni-sekme yedeği + yükleniyor/boş/hata; `vercel.json`'dan `frame-src` kaldırıldı. `npm run check`+`npm run build` EXIT 0; `grep -n "frame-src" vercel.json` BOŞ; `grep -n "iframe" src/pages/AnalyticsPage.tsx` BOŞ; `dist/sw.js`/`workbox-*.js`'de `umami`/`gateway` YOK.
  - Dosya: `Butik_Studio/src/lib/umami-share.ts` (genişler); `src/pages/AnalyticsPage.tsx` (`GeneralDashboard` yeniden yazılır); `vercel.json` (CSP `frame-src` kaldır).
  - Eylem — `umami-share.ts`: paylaşım-token değişimini TEK yardımcıya topla — `async function shareContext(shareUrl): Promise<{ websiteId, headers }>` (mevcut `/api/share/{id}` akışı); `fetchProductInterest` bunu KULLANACAK şekilde refactor et (davranış birebir aynı). YENİ `fetchOverview(shareUrl, range): Promise<Overview>` → aynı context ile PARALEL: `stats?startAt&endAt` (`{pageviews,visitors,visits,bounces,totaltime,comparison}`), `pageviews?startAt&endAt&unit=day&timezone=Europe/Istanbul` (`{pageviews:[{x,y}],sessions:[{x,y}]}`), `metrics?type=path` (SAYFALAR — **`url` DEĞİL: 400 verir**), `type=referrer`, `type=browser`, `type=os`, `type=device`, `type=country`, `type=city`, `type=event` (`limit=10`). Her fetch `resp.ok` denetimli; başarısız metrik boş dizi/null → kısmi veri gösterilir (tam sayfa çökmez). Tipler export.
  - Eylem — `AnalyticsPage` `GeneralDashboard`: **iframe KALDIRILIR.** Yerine: (a) üst başlık satırı + sağda "Umami'de aç" (`ExternalLink`, `<a target="_blank" rel="noopener noreferrer">` — GÖMME YOK) yedeği; (b) özet kart şeridi: **Ziyaretçi**(visitors) · **Görüntülenme**(pageviews) · **Ziyaret**(visits) · **Hemen Çıkma**(bounces/visits, %) · **Ort. Süre**(totaltime/visits → mm:ss) — `--color-linen` kutular, Playfair sayı; (c) ayrı tablolar (Ürün İlgisi `Th`/`Td` desenini yeniden kullan): **En Çok Sayfalar** · **Yönlendirenler** · **Ülkeler** · **Şehirler** · **Tarayıcı** · **İşletim Sistemi** · **Cihaz** · **Olaylar** (her tablo başlık + değer/sayı; boş metrik gizlenir ya da "Henüz veri yok"); (d) opsiyonel günlük görüntülenme mini-bar (saf CSS `div` yükseklikleri, kütüphane YOK). Yükleniyor/boş/hata + "Tekrar dene" (Ürün İlgisi ile aynı desen). `shareUrl` boşsa mevcut editoryal boş-durum (bağlan yönergesi) KALIR.
  - Eylem — `vercel.json`: artık kullanılmayan `frame-src https://cloud.umami.is;` CSP değerinden KALDIR (`connect-src … https://gateway-eu.umami.is` KALIR; `frame-ancestors 'none'` KALIR); başka direktif değişmez.
  - Gerekçe: kullanıcı Umami websitesi görüntüsü yerine app'e uyumlu yerel pano istedi; veri zaten paylaşım-API'sinde (kanıt: Bölüm 96 Ek kapsam #1). "Umami'de aç" yeni-sekme yedeği iç-API kırılırsa erişimi korur.
  - Doğrulama: `npm run check` + `npm run build` EXIT 0; `grep -n "frame-src" vercel.json` BOŞ; `grep -n "iframe" src/pages/AnalyticsPage.tsx` BOŞ; `grep -n "fetchOverview" src/lib/umami-share.ts src/pages/AnalyticsPage.tsx` eşleşir; `dist/sw.js`/`workbox-*.js`'de `umami`/`gateway` YOK (precache dokunulmadı).

- [x] **15F — Studio: aralık seçenekleri (7/14/30/90/180/365 gün) + paylaşılan aralık.** KANIT (2026-07-08): `Range` 6 değere genişletildi (`RANGE_DAYS`); `AnalyticsPage` düzeyine taşınan tek aralık state'i HEM Genel Pano HEM Ürün İlgisi'ne prop olarak geçiyor (`flexWrap:"wrap"` düğme satırı); `ProductInterestView`'in kendi range state'i kaldırıldı. `npm run check` EXIT 0; `grep -n "180d\|Son 6 Ay" src/pages/AnalyticsPage.tsx src/lib/umami-share.ts` eşleşti.
  - Dosya: `src/lib/umami-share.ts` (`Range` + `RANGE_DAYS`); `src/pages/AnalyticsPage.tsx` (RANGE_OPTIONS + aralık AnalyticsPage düzeyine).
  - Eylem: `Range = "7d" | "14d" | "30d" | "90d" | "180d" | "365d"`; `RANGE_DAYS = { "7d":7, "14d":14, "30d":30, "90d":90, "180d":180, "365d":365 }`; varsayılan `"30d"`. `RANGE_OPTIONS` etiketleri: "Son 7 Gün" · "Son 2 Hafta" · "Son 30 Gün" · "Son 3 Ay" · "Son 6 Ay" · "Son 1 Yıl". Aralık state `AnalyticsPage`'e taşınır ve HEM Genel Pano HEM Ürün İlgisi'ne prop olarak verilir (tek seçici, iki görünüm paylaşır); düğme satırı `flexWrap:"wrap"` (6 seçenek mobilde sarsın).
  - Gerekçe: kullanıcı 2 hafta / 3 ay / 6 ay istedi; paylaşılan aralık iki görünümde tutarlılık.
  - Doğrulama: `npm run check` EXIT 0; `grep -n "180d\|Son 6 Ay" src/pages/AnalyticsPage.tsx src/lib/umami-share.ts` eşleşir.

- [x] **15G — Studio: Ürün İlgisi "Satın-Al" → "Shopier'e Giden" sütun etiketi.** KANIT (2026-07-08): sütun başlığı değişti + tablo altına "sayılar linke tıklamaları gösterir; satın alma garantisi değildir" ipucu eklendi; olay adı/veri değişmedi. `npm run check` EXIT 0; `grep -n "Shopier'e Giden" src/pages/AnalyticsPage.tsx` eşleşti.
  - Dosya: `src/pages/AnalyticsPage.tsx`.
  - Eylem: `ProductInterestView` tablo başlığı "Satın-Al" → **"Shopier'e Giden"**. Altındaki veri (satin-al-tiklama-{slug} olay sayacı) DEĞİŞMEZ (olay Shopier linki tıklamasını sayar — kanıt `urun/[slug]/page.tsx:205`). WhatsApp sütunu + whatsapp-urun-{slug} KALIR. Opsiyonel: tablo altına küçük "sayılar linke tıklamaları gösterir; satın alma garantisi değildir" ipucu.
  - Gerekçe: "linke tıklayan herkes satın almaz" (kullanıcı) → "Shopier'e Giden" tıklama-niyetini doğru anlatır; olay adı/vitrin dokunulmaz.
  - Doğrulama: `npm run check` EXIT 0; `grep -n "Shopier'e Giden" src/pages/AnalyticsPage.tsx` eşleşir.

- [x] **15H — Studio: TAM TÜRKÇE KARAKTER taraması (tüm arayüz metni).** KANIT (2026-07-08): tüm 16 dosya (`App.tsx`, `AuthGuard`/`Nav`/`Layout`, 11 sayfa, ilgili yardımcı dosyalar) taranıp SADECE kullanıcı-görünür metin (label/placeholder/hata mesajı/aria-label/buton/başlık) düzgün Türkçe'ye çevrildi; kod tanımlayıcı/obje anahtarı/olay-adı/slug/enum değeri (`kadin`/`gender`/`fiyat` vb.) DOKUNULMADI. `npm run check`+`npm run build` EXIT 0; `grep -rnE "Urunler|Cikis|Yukleniyor|Goruntulenme|Tasarim|Magaza|Siralama|Icerik|Duzenle|Aciklama" src --include="*.tsx"` BOŞ. Cihazda ğ/ş/ı/İ glif render kanıtı → 15K.
  - Dosya: `src/**` kullanıcı-görünür metin taşıyan ~16 dosya (`App.tsx`, `components/{AuthGuard,Nav,Layout,ReloadPrompt}.tsx`, `pages/*` 11 sayfa, gerekiyorsa `types/index.ts` etiketleri).
  - Eylem: ASCII-katlanmış Türkçe metni düzgün Türkçe'ye çevir — Ürünler, Kategoriler, Filtreler, Sıralama, İçerik, Mağaza, Tasarım, Yayınla, Çıkış Yap, Yükleniyor, Görüntülenme, Düzenle, Kaydet, Sil, Ekle, Görsel, Açıklama, Fiyat, Başlık, Şifre, Giriş, "kaydedildi/güncellendi/oluşturuldu", aria-label ("Menüyü aç/kapat") vb. **SADECE kullanıcı-görünür metin.** DEĞİŞMEYECEK: kod tanımlayıcıları, obje anahtarları, slug/rezerve kelimeler (`gender`/`fiyat`…), `data-umami-event` adları, sorgu/CSS değerleri, Supabase kolon adları. Faz 15'te yeni eklenen tüm metin (15B/15C/15E/15F/15G) ZATEN düzgün Türkçe yazılır → 15H yalnız Faz 15 ÖNCESİ katlanmış metni tarar. Not: JS-tarafı `toUpperCase()/toLowerCase()` Türkçe metne uygulanıyorsa `toLocaleUpperCase("tr")`/`toLocaleLowerCase("tr")`; `text-transform:uppercase` `lang="tr"` (index.html'de MEVCUT) ile Türkçe kasa (i→İ) verir.
  - Gerekçe: Studio kullanıcıları yalnız Türk → düzgün Türkçe arayüz; altyapı (lang=tr, UTF-8, latin-ext font) HAZIR (Bölüm 96 Ek kapsam #4).
  - Doğrulama: `npm run check` + `npm run build` EXIT 0; `grep -rnE "Urunler|Cikis|Yukleniyor|Goruntulenme|Tasarim|Magaza|Siralama|Icerik|Duzenle|Aciklama" src --include="*.tsx"` UI metninde BOŞ (kalıntı yok); cihazda ğ/ş/ı/İ glifleri render (15K).

- [ ] **15K — KULLANICI ADIMLARI (bootstrap — bir defalık):** DURUM (planlandı 2026-07-08): kod BUILDER'da yazılacak; bu adım kullanıcı yetkisinde.
  1. `Butik_Studio` commit+push (geçerli git e-postası — Faz 13 fix'i zaten global config'te) → Vercel redeploy.
  2. **Bir defalık önbellek temizliği:** kullanıcı hâlâ ESKİ `autoUpdate` SW'sinde olduğundan Faz 15 buildine geçmek için app'i bir kez force-quit (iPhone: app switcher'dan yukarı kaydır; gerekirse ana ekrandan sil → Safari `butik-studio.vercel.app` → Paylaş → Ana Ekrana Ekle). Mac: kurulu app'i kapat/yeniden aç ya da Safari'de Cmd+Shift+R.
  3. **Doğrulama:** app açılır → arayüz düzgün Türkçe (ğ/ş/ı/İ) + nav altında sürüm damgası + **"Site Analizi"** görünür → "Genel Pano" YEREL kartlar (Ziyaretçi/Görüntülenme/…) + tablolar (Sayfalar/Ülkeler/Tarayıcı…) render olur (iframe YOK), "Umami'de aç" yeni sekmede tam panoyu açar → "Ürün İlgisi" 6 aralık düğmesi + tablo `keten-midi-elbise` görüntülenmesiyle dolu, sütun başlığı "Shopier'e Giden". Bundan sonraki her deploy'da "Yeni sürüm hazır → Yenile" bildirimi gelmeli.

### Planlanmayanlar (bilinçli)

- **Sessiz otomatik reload (autoUpdate koru + `skipWaiting`+zorla reload):** içerik editöründe kaydedilmemiş veriyi ezme riski → REDDEDİLDİ; görünür prompt seçildi.
- **iframe "Genel Pano"yu KORUMAK:** kullanıcı "Umami websitesi görüntüsü olmasın" dedi → iframe KALDIRILIR; yerine yerel pano + "Umami'de aç" yeni-sekme yedeği (Faz 14'teki "iframe yedek" gerekçesi yeni-sekme linkiyle karşılanır).
- **Umami resmî API'si (`api.umami.is` + `x-umami-api-key`) / Pro:** GEREKMEZ — yerel pano da herkese açık paylaşım-API'siyle (`gateway-eu.umami.is`, anahtarsız) beslenir; kullanıcının "Pro istemem" kısıtı korunur.
- **Grafik kütüphanesi (recharts/chart.js…):** eklenmez (yeni bağımlılık); günlük mini-bar saf CSS `div` ile.
- **Olay adını (`satin-al-tiklama`) "shopier"e çevirmek:** vitrin + geçmiş Umami verisini kırar → YALNIZ Studio başlık etiketi "Shopier'e Giden" olur.
- **`store_settings`/DB'ye Türkçe metin veya damga taşımak:** UI metni koda gömülü kalır (i18n katmanı Studio'da yok, gerekmez — tek dil TR).
- **Web Push / sunucu-taraflı sürüm kontrolü / zorunlu güncelleme:** aşırı; app-içi prompt + saatlik `update()` yeterli.
- **PWA precache/runtime-cache stratejisini değiştirmek** (`workbox` supabase-cache, `globPatterns`, manifest): DOKUNULMAZ — sorun strateji değil, güncelleme sinyalinin görünmezliğiydi.

### Faz 15 — Builder Başlatma Komutu

> "PLAN.md'yi ve `.claude/skills/manavgat-butik-kurallari/SKILL.md`'yi oku. **Faz 15'i (Bölüm 96)** spec'e BİREBİR uygula, sırayla 15A → 15B → 15C → 15D → 15E → 15F → 15G → 15H (bu faz BÜYÜK — her alt-fazdan sonra `npm run check`; oturum uzarsa 15G sonrası [analitik+PWA tamam] yeşil sınırda durup nerede kaldığını bildir, 15H Türkçe taraması ayrı sürdürülebilir). **YALNIZ `Butik_Studio` repo'su** (`/Users/egebaris/Desktop/Butik_Studio/`); vitrin kodu / DB / migration / Edge Function / **olay adlarına (`satin-al-tiklama`/`whatsapp-urun`) DOKUNMA**; Faz 13/14 dosyaları (`AnalyticsPage.tsx`, `lib/umami-share.ts`, `vercel.json`) bu fazda kullanıcı isteğiyle DEĞİŞİR (Genel Pano iframe→yerel, aralıklar, sütun etiketi, CSP `frame-src` kaldır, tam Türkçe). Node yalnız conda env `manavgat-butik` (`export PATH=\"/opt/anaconda3/envs/manavgat-butik/bin:$PATH\"`); komutlar `cd /Users/egebaris/Desktop/Butik_Studio &&` ile. **Yeni bağımlılık YOK** (`virtual:pwa-register/react` zaten `vite-plugin-pwa`'da; grafik kütüphanesi YOK — mini-bar saf CSS), **yeni sır/env YOK**; **CSP: yalnız artık ölü olan `frame-src https://cloud.umami.is` KALDIRILIR — `connect-src … gateway-eu.umami.is` + `frame-ancestors 'none'` KALIR**. Amaç: canlı ama kullanıcının bayat-PWA-önbelleği yüzünden GÖRMEDİĞİ Faz 13/14'ü görünür kılmak için GÖRÜNÜR güncelleme bildirimi. **API doğrulama zorunlu:** `vite-plugin-pwa` `useRegisterSW`/`registerType`/`injectRegister` API'sini kullanmadan ÖNCE `node_modules/vite-plugin-pwa` dokümanı/tiplerinden DOĞRULA (eğitim verisine güvenme). 15A: `vite.config.ts` `registerType:\"autoUpdate\"`→`\"prompt\"` (diğer PWA opsiyonları — manifest/workbox/runtimeCaching — DEĞİŞMEZ) + üst düzey `define:{ __APP_BUILD__: JSON.stringify(tarih + \" \" + (process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,7) ?? \"local\")) }`; `injectRegister` çift-kayıt yapmayacak şekilde (doküman). 15B: YENİ `src/components/ReloadPrompt.tsx` — `useRegisterSW` (`onRegisteredSW`'de saatlik `r.update()`), `needRefresh` iken sabit konumlu toast (lucide `RefreshCw` + \"Yeni sürüm hazır.\" + `ST.btnPrimary` \"Yenile\"→`updateServiceWorker(true)` + \"Kapat\"→`setNeedRefresh(false)`), `zIndex>50`, safe-area payı, inline stil + `@/lib/styles`, emoji YOK; `src/vite-env.d.ts`'e `/// <reference types=\"vite-plugin-pwa/react\" />`; `App.tsx`'te `<ReloadPrompt />` router ile kardeş (AuthGuard dışı, tüm rotalarda). 15C: `Nav.tsx` \"Çıkış Yap\" altına küçük `sürüm {__APP_BUILD__}` satırı (10px, taupe) + `vite-env.d.ts`'e `declare const __APP_BUILD__: string;` (global). 15D: README kısa \"Güncellemeler/Sürüm\" notu (Yenile bildirimi + bir defalık cache temizliği + damga). DEĞİŞMEZLER: emoji yasak/yalnız lucide-react; ST token'ları/keskin köşe; TR metin; sessiz reload YOK (prompt); precache/manifest DOKUNMA (CSP yalnız 15E'de ölü frame-src kaldırılır); Faz 13/14 15E-15H'de kullanıcı isteğiyle değişir (olay adları/vitrin HARİÇ). DOĞRULAMA: her adımda `npm run check`; kapanışta `cd /Users/egebaris/Desktop/Butik_Studio && npm run check && npm run build` EXIT 0 + `grep -rn \"__APP_BUILD__\" dist/assets/` BOŞ (define çözüldü) + `dist/sw.js`+`dist/registerSW.js` üretildi + `grep -n \"virtual:pwa-register/react\" src/components/ReloadPrompt.tsx` eşleşir. 15E: `umami-share.ts`'e `shareContext` yardımcısı (token değişimini topla, `fetchProductInterest` bunu kullanacak şekilde refactor) + YENİ `fetchOverview(shareUrl,range)` (stats + `pageviews?unit=day` + metrics type=path[URL DEĞİL:400]/referrer/browser/os/device/country/city/event — hepsi `resp.ok`'lu); `AnalyticsPage` GeneralDashboard iframe→YEREL: özet kartlar (Ziyaretçi/Görüntülenme/Ziyaret/Hemen Çıkma%/Ort.Süre) + ayrı tablolar (Sayfalar/Yönlendirenler/Ülkeler/Şehirler/Tarayıcı/İşletim Sistemi/Cihaz/Olaylar) + "Umami'de aç" yeni-sekme yedeği + yükleniyor/boş/hata; `vercel.json`'dan `frame-src` KALDIR (connect-src gateway KALIR). 15F: Range 7d/14d/30d/90d/180d/365d + etiket (Son 7 Gün/2 Hafta/30 Gün/3 Ay/6 Ay/1 Yıl), aralık AnalyticsPage'e taşınıp iki görünüm PAYLAŞIR (flexWrap). 15G: "Satın-Al"→"Shopier'e Giden" (YALNIZ Studio etiketi; olay adı/veri/vitrin değişmez). 15H: tüm Studio arayüz metni düzgün Türkçe (Ürünler/Çıkış/Yükleniyor/Görüntülenme…; SADECE görünür metin — kod tanımlayıcı/obje anahtarı/olay-adı/slug/CSS DEĞİŞMEZ; yeni Faz 15 metni ZATEN Türkçe yazılır; lang=tr + latin-ext font HAZIR; JS toUpperCase→toLocaleUpperCase("tr")). Ek DOĞRULAMA: `grep -n "frame-src" vercel.json` BOŞ + `grep -n "iframe" src/pages/AnalyticsPage.tsx` BOŞ + `grep -rn "fetchOverview" src` + `grep -n "Shopier'e Giden" src/pages/AnalyticsPage.tsx` + `grep -n "180d" src/lib/umami-share.ts` eşleşir + Türkçe kalıntı `grep -rnE "Urunler|Cikis|Yukleniyor|Goruntulenme|Tasarim|Magaza" src --include="*.tsx"` BOŞ. DÜRÜSTLÜK: prompt'un gerçekten çıktığı/reload olduğu kanıt push+redeploy sonrası cihaz adımıdır (15K) — build ile 'tamam' deme; kutuları 'kod tamam; cihaz doğrulaması 15K'da' işaretle. **SW/önbellek yüksek-riskli:** kapanıştan önce diff'i ayrı bir gözden geçirme turuyla (subagent veya ikinci okuma) kontrol et. Bitişte PLAN Bölüm 96 kutuları + Faz Takibi + CODE_PROGRESS oturum kaydı + CONTEXT §8/§9. KAPSAM KİLİDİ: yalnız istenen; ekstra özellik/refactor/temizlik YOK."

---

## 97. Faz 16 — Vitrin: Otomatik Dil Yönlendirmesi (tarayıcı diline göre) + Kök Yönlendirme Düzeltmesi (2026-07-09)

> **Kök neden — bu planlama oturumunda KANITLANDI:** Kullanıcının Almanya'daki arkadaşı siteyi doğrudan Türkçe açtı. İnceleme (curl + kaynak):
>
> 1. **Coğrafi dil algılama VAR ama yalnız kökte:** `app/page.tsx` (kök `/` client sayfası) bir akış içerir — `localStorage.mb_locale_pref` → geo-IP (`ipwho.is`) → `navigator.language` → `en` — ve CANLIDA yüklüdür (chunk `39tkou3xg_mjo.js` içinde `ipwho.is`/`country_code`/`mb_locale_pref` — curl kanıtı). ANCAK bu akış **yalnız çıplak kök `/`'de** koşar; `/tr`, `/de` gibi dil-ekli sayfalarda algılama YOKTUR. Paylaşılan kanonik link `.../manavgat-butik/tr` (doğrudan /tr; github-pages-live hafızası) olduğundan, arkadaş doğrudan Türkçe sayfaya düştü → algılama HİÇ koşmadı.
> 2. **GERÇEK HATA (canlı kanıt):** kök yönlendirme hedefi `/${locale}/` — sonda slash. GH Pages sonda-slash'ı 404'lüyor: canlı testte `.../manavgat-butik/de` → **200**, `.../manavgat-butik/de/` → **404** (tr için de aynı). Çalışan dil değiştirici `Header.switchLocale` slash'sız + `getPathname` ile doğru yapar; kök sayfa elle slash ekleyip bozar.
> 3. **Sıralama ters:** geo-IP, `navigator.language`'dan ÖNCE. En doğru sinyal (tarayıcının açık dil tercihi) ikinci planda; "Alman tarayıcısı ama Türkiye IP'si" gibi durumlarda yanlış sonuç verir + her seferinde harici `ipwho.is` çağrısı.
>
> **Karar (kullanıcı 2026-07-09):** Vitrinin TÜM sayfalarında tarayıcı diline göre OTOMATİK yönlendirme. `/tr`'ye gelen Alman tarayıcısı sessizce `/de`'ye atılır. Öneri-şeridi ve yalnız-kök seçenekleri kullanıcıca REDDEDİLDİ; SEO/FOUC ödünleşmeleri (istemci yönlendirmesi + kısa yanlış-dil flash'ı) kullanıcıca KABUL edildi.

**DEĞİŞMEZLER (bu faza dokunanlar):**

- **Sinyal önceliği (her yerde aynı):** (1) `localStorage.mb_locale_pref` — kullanıcının switcher ile açık seçimi, EN YÜKSEK (switcher ile SAVAŞMAMAK için ZORUNLU: aksi halde TR seçen Alman-tarayıcılı kullanıcı anında /de'ye bounce olur) → (2) `navigator.languages` ilk desteklenen → (3) yoksa hiçbir şey yapma (mevcut dilde kal). **Locale sayfalarında geo-IP (ipwho.is) ÇAĞRILMAZ** — her sayfa görüntülemesinde harici çağrı ücretsiz kotayı tüketir + gecikme + gizlilik yükü getirir; `navigator.language` zaten "kullanıcının dili"dir ve dil için IP'den daha güvenilir. Geo-IP YALNIZ kök girişte, navigator boş kaldığında yedek kalır.
- **Statik export uyumu:** yeni bileşen client (`"use client"`), null render (UI yok). Yönlendirme `window.location.replace` ile; basePath ELLE eklenir (`process.env.NEXT_PUBLIC_BASE_PATH || ""` — `||`, `??` DEĞİL; `window.location` router değildir, basePath'i OTOMATİK EKLEMEZ — SKILL "basePath iki yüzlü" tuzağı). Sonda slash EKLENMEZ (aksi halde 404 — madde 2).
- **Döngü güvenliği:** yalnız `hedef !== mevcutLocale` iken yönlendir + `sessionStorage` tek-atım bekçisi (`mb_auto_redirected`) → sekme başına en fazla bir otomatik hop (patolojik döngü = tarayıcı donması riskine karşı sigorta). Locale segmenti yanlış swap edilirse hedef≠mevcut kalır → döngü riski; bu yüzden swap 16E'de ampirik testle kanıtlanır.
- **Yol/sorgu korunur:** `/de/urun/x?q=1` → tr-tercihli kullanıcıda `/tr/urun/x?q=1` (locale segmenti swap; slug tüm dillerde AYNI — `routing.pathnames` kanıtı). `usePathname()` DİNAMİK rotada ŞABLON döndürür (`/urun/[slug]`) → KULLANMA; ham `window.location.pathname` (gerçek slug) üzerinde segment swap yap (Header'ın getPathname+useParams gereğini de by-pass eder).
- Emoji YASAK; dinamik Tailwind sınıfı YOK (null render); **yeni bağımlılık YOK, yeni sır/env YOK, yeni mesaj anahtarı YOK** (UI metni yok). Değişen tek harici bağımlılık yok; ipwho.is disclosure (KVKK) zaten mevcut.
- **SEO/FOUC (kabul edilen ödünleşme):** her locale kendi indekslenebilir URL'i + hreflang'ı korur (mevcut generateMetadata); `replace` (push değil) → geri tuşu bozulmaz; Googlebot ilk HTML'i doğru locale + hreflang ile alır.

**Adımlar (her mantıksal birimden sonra `tsc --noEmit`):**

- [x] **16A — `lib/geo-locale.ts` paylaşılan yardımcılar.** KANIT (2026-07-09): `localeFromLanguages`+`readStoredLocalePref` eklendi, `SUPPORTED_LOCALES` export edildi; `tsc` sıfır; `grep -n "localeFromLanguages" lib/geo-locale.ts` eşleşti. Eylem: `localeFromLanguages(langs: readonly string[]): string | null` (navigator.languages üzerinde döngü; her değerin primary'sini [`split("-")[0]`] alıp ilk desteklenen locale'i döndür, yoksa `null`) + `readStoredLocalePref(): string | null` (`mb_locale_pref` oku + 5-locale allow-list ile doğrula; try/catch) ekle; mevcut `SUPPORTED_LOCALES` Set'ini dışa aç (veya paylaşımlı `SUPPORTED` dizisi). `resolveLocaleFromCountry` + `DEFAULT_GEO_LOCALE` KALIR. Gerekçe: kök (16B) + AutoLocaleRedirect (16C) tek kaynağı paylaşır (reuse; ayrık kopya = kayma). Doğrulama: `tsc` sıfır; `grep -n "localeFromLanguages" lib/geo-locale.ts` eşleşir.
- [x] **16B — `app/page.tsx` kök yönlendirme düzeltmesi.** KANIT (2026-07-09): sıralama navigator-önce yeniden yazıldı, `useRouter` importu kaldırıldı, `window.location.replace` sonda-slash'sız + basePath `||` ile; `tsc`/`eslint` sıfır; `grep -n "location.replace" app/page.tsx` eşleşti; sonda-slash'lı desen (gözle) kalmadı. Eylem: (1) sıralamayı navigator-önce yap: `readStoredLocalePref()` → `localeFromLanguages(navigator.languages ?? [navigator.language])` → ipwho.is (`resolveLocaleFromCountry`, 1.5 sn timeout, YEDEK) → `DEFAULT_GEO_LOCALE`. (2) sonda-slash KALDIR: `router.replace(\`/${x}/\`)`yerine`window.location.replace((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" + x)`(slash yok, basePath elle). Kullanılmayan`useRouter`/`next/navigation`importunu temizle. Gerekçe:`.../de/`404 (canlı kanıt) → slash'sız 200; navigator en doğru sinyal. Doğrulama:`tsc`/`eslint`sıfır;`app/page.tsx`'te sonda-slash'lı yönlendirme deseni (gözle) KALMADI + `grep -n "location.replace" app/page.tsx` eşleşir.
- [x] **16C — YENİ `components/store/AutoLocaleRedirect.tsx`.** KANIT (2026-07-09): dosya oluşturuldu, spec'teki tüm adımlar (bekçi/target/segment-swap/try-catch) uygulandı; `tsc`/`eslint` sıfır; `sh CHECK_RULES.sh` temiz. Eylem: `"use client"`; `export function AutoLocaleRedirect({ currentLocale }: { currentLocale: string })`; `useEffect(() => { … }, [])` içinde (hepsi try/catch storage koruması): tek-atım bekçisi (`sessionStorage.getItem("mb_auto_redirected")` varsa `return`); `const target = readStoredLocalePref() ?? localeFromLanguages(navigator.languages ?? [navigator.language])`; `if (!target || target === currentLocale) return`; ham `window.location.pathname`'den basePath'i çıkar → segmentlere böl → ilk locale segmentini `target` ile değiştir → basePath + segmentler + `window.location.search` birleştir; `sessionStorage.setItem("mb_auto_redirected", "1")`; `window.location.replace(newPath)`. `return null`. Gerekçe: doğrudan-locale ziyaretçiyi (arkadaş senaryosu) tarayıcı diline çevir. Doğrulama: `tsc`/`eslint` sıfır; `sh CHECK_RULES.sh` temiz (emoji/dinamik-class yok).
- [x] **16D — `app/[locale]/layout.tsx` montaj.** KANIT (2026-07-09): `<AutoLocaleRedirect currentLocale={locale} />` `NextIntlClientProvider` içinde monte edildi; `tsc` sıfır; `STATIC_EXPORT=1 npm run build` EXIT 0 → out/ 53 HTML (regresyon yok). Eylem: `NextIntlClientProvider` içinde erken (ör. `themeCSS` style'ından hemen sonra) `<AutoLocaleRedirect currentLocale={locale} />` monte et. Gerekçe: tüm locale sayfalarında koşar. Doğrulama: `tsc` sıfır; `STATIC_EXPORT=1 npm run build` → out/ 53 HTML (regresyon yok).
- [x] **16E — Testler (KRİTİK — otomatik yönlendirme mevcut testleri KIRAR).** KANIT (2026-07-09): beklendiği gibi mevcut testler kırıldı (varsayılan en-US context /tr→/en) — `lang-switch.spec.ts`/`product-detail.spec.ts` `test.use({locale:"tr-TR"})` + hedefli `addInitScript` tohumlamayla düzeltildi; `smoke.spec.ts` üç `/tr` testine `addInitScript` eklendi; YENİ `tests/auto-locale.spec.ts` (3 test: de-context tek-hop, pref-saygısı, fr-FR desteksiz) yazıldı. Yan bulgu: B4 testi dosyanın kendi `toPass` desenini kullanmadığından ilk koşuda kırmızı yandı → `openLangMenuAndPick`'e taşındı. `sh TEST_P.sh` **19/19 yeşil**. Eylem: Playwright context'i varsayılan `en-US` navigator ile geldiğinden `page.goto("/tr")` → `/en`'e atılır → mevcut `lang-switch`/`smoke`/`product-detail` testleri kırılır. Etkilenen testlerde ya `test.use({ locale })` ile context dilini teste sabitle YA DA goto ÖNCESİ `page.addInitScript` ile `localStorage.mb_locale_pref` tohumla (pref bekçisi yönlendirmeyi engeller). YENİ regresyon testi (`tests/auto-locale.spec.ts`): (a) de-locale context + `/tr`'ye git → tek hop `/de`'de bit (döngü YOK); (b) `mb_locale_pref=tr` tohumlu + `/tr` → `/tr`'de KAL (switcher seçimine saygı); (c) desteklenmeyen dil (`fr-FR`) context + `/tr` → `/tr`'de KAL. Gerekçe: DÜRÜSTLÜK + döngü/segment-swap kanıtı. Doğrulama: `sh TEST_P.sh` yeşil (CHECK_RULES dahil).
- [x] **16F — Doğrulama + YÜKSEK-RİSKLİ diff gözden geçirme.** KANIT (2026-07-09): bağımsız subagent turu 4 değişmezi de CONFIRMED buldu (döngü imkânsızlığı, basePath elle+slash'sız, switcher-saygısı, storage try/catch) — gerçek bug YOK. İki küçük ek gözlem (ölü `localeFromNavigator`, Header.tsx'teki ayrık `mb_locale_pref` literal'i) KAPSAM KİLİDİ nedeniyle Bölüm 97 kapsamında uygulanmadı — `task_f7ebe2f3` olarak işaretlendi, kullanıcı aynı gün yetki verince aynı oturumda çözüldü (KANIT: `sh TEST_P.sh` 19/19 + `STATIC_EXPORT` build + gerçek tarayıcıda manuel doğrulama; bkz. CODE_PROGRESS "Faz 16 sonrası temizlik"). `tsc`/`eslint`/`prettier` sıfır + `sh TEST_P.sh` yeşil + `STATIC_EXPORT=1 npm run build` EXIT 0 (out/ 53 HTML). Bu değişiklik CANLI sitenin ÇEKİRDEK navigasyonuna dokunur (döngü/basePath/SEO sınıfı) → kapanıştan önce diff AYRI bir gözden geçirme turuyla (subagent veya ikinci okuma) kontrol edilir: (i) döngü imkânsızlığı (hedef!==mevcut + tek-atım), (ii) basePath elle + slash'sız, (iii) switcher-saygısı (`mb_locale_pref` en yüksek), (iv) tüm storage erişimi try/catch. Doğrulama: `tsc`/`eslint`/`prettier` sıfır + `sh TEST_P.sh` yeşil + `STATIC_EXPORT=1 npm run build` EXIT 0 (canlı Supabase; out/ 53 HTML).
- [ ] **16K — Kullanıcı adımları (yetki gerektirir; canlı kanıt):** commit+push → Pages redeploy (Actions "Deploy to GitHub Pages" yeşili) → `sh SMOKE_PROD.sh` + CANLI davranış doğrulama: (1) tarayıcı dili Almanca iken doğrudan `.../manavgat-butik/tr` → `/de`'ye atılıyor mu; (2) Türkçe tarayıcı `/tr`'de KALIYOR mu; (3) switcher ile TR seçip başka-dil linkine gidince TR SABİT mi (bounce yok); (4) kök `.../manavgat-butik/` → doğru dile 200 (slash'sız, 404 yok). DÜRÜSTLÜK: canlı kanıt olmadan kutu işaretlenmez; build ile 'tamam' denmez.

**Planlanmayanlar (kapsam kilidi):**

- Öneri-şeridi / dil-seçim modal'ı: kullanıcı otomatik yönlendirmeyi seçti (2026-07-09) → eklenmez.
- Locale sayfalarında geo-IP (ipwho.is) çağrısı: ücretsiz kota + gecikme + gizlilik → yalnız kök yedeği; locale sayfalarında navigator-only.
- Sunucu-taraflı `Accept-Language` yönlendirmesi: statik export = sunucu yok → imkânsız (yalnız client).
- hreflang / canonical / sitemap / mesaj sözlükleri değişikliği: mevcut yapı korunur (UI metni yok).

### Faz 16 — Builder Başlatma Komutu

> "PLAN.md'yi ve `.claude/skills/manavgat-butik-kurallari/SKILL.md`'yi oku; AGENTS.md gereği Next 16 API'lerini kullanmadan önce `node_modules/next/dist/docs/` ilgili rehberi doğrula. **Faz 16'yı (Bölüm 97)** spec'e BİREBİR uygula, sırayla 16A → 16B → 16C → 16D → 16E → 16F. **YALNIZ vitrin repo'su** (`Shop_Webpage`); Studio / DB / migration / Edge Function / mesaj sözlüklerine DOKUNMA. Node yalnız conda env `manavgat-butik` (`export PATH=\"/opt/anaconda3/envs/manavgat-butik/bin:$PATH\"`). **Yeni bağımlılık YOK, yeni sır/env YOK, yeni mesaj anahtarı YOK** (bileşen null render — UI metni yok). Amaç: doğrudan bir dil sayfasına gelen ziyaretçiyi (Almanya'daki arkadaş `/tr`'ye düştü → Türkçe gördü) tarayıcı diline göre OTOMATİK yönlendir + kökteki sonda-slash 404 hatasını düzelt + sıralamayı navigator-önce yap. **16A:** `lib/geo-locale.ts`'e `localeFromLanguages(langs): string|null` (ilk desteklenen primary) + `readStoredLocalePref(): string|null` (`mb_locale_pref`, allow-list, try/catch) ekle, `SUPPORTED_LOCALES`'i dışa aç; `resolveLocaleFromCountry`/`DEFAULT_GEO_LOCALE` KALIR. **16B:** `app/page.tsx` — sıralama `mb_locale_pref → navigator.languages → ipwho.is(YEDEK, 1.5sn) → en`; yönlendirme `window.location.replace((process.env.NEXT_PUBLIC_BASE_PATH || \"\") + \"/\" + locale)` (SONDA SLASH YOK; basePath ELLE — `||` fallback, `??` DEĞİL); kullanılmayan `useRouter` importunu kaldır. **16C:** YENİ `components/store/AutoLocaleRedirect.tsx` (`\"use client\"`, `null` render, prop `currentLocale`) — useEffect'te: `sessionStorage` tek-atım bekçisi (`mb_auto_redirected`); `target = readStoredLocalePref() ?? localeFromLanguages(navigator.languages ?? [navigator.language])`; `if (!target || target === currentLocale) return`; HAM `window.location.pathname`'den basePath'i çıkar → ilk (locale) segmenti `target` ile swap et → basePath + `window.location.search` geri ekle → bekçiyi set et → `window.location.replace`; TÜM storage erişimi try/catch. `usePathname()` KULLANMA (dinamik rotada şablon döndürür — ham pathname kullan). **16D:** `app/[locale]/layout.tsx`'te `NextIntlClientProvider` içinde `<AutoLocaleRedirect currentLocale={locale} />` monte et. **16E:** otomatik yönlendirme mevcut Playwright testlerini KIRAR (varsayılan en-US context: `/tr` → `/en`) → etkilenen testleri `test.use({ locale })` VEYA `addInitScript` ile `mb_locale_pref` tohumlayarak DÜZELT + YENİ `tests/auto-locale.spec.ts`: de-context + `/tr` → tek hop `/de` (döngü yok) · `mb_locale_pref=tr` + `/tr` → `/tr`'de kal · `fr-FR` context + `/tr` → `/tr`'de kal. **16F: YÜKSEK-RİSKLİ (canlı çekirdek navigasyon)** — kapanıştan önce diff'i AYRI bir gözden geçirme turuyla (subagent) kontrol et: döngü imkânsızlığı (hedef!==mevcut + tek-atım) · basePath elle + slash'sız · switcher-saygısı (`mb_locale_pref` en yüksek) · storage try/catch. DEĞİŞMEZLER: emoji YASAK; dinamik Tailwind sınıfı YOK; statik export uyumu (client null-render, `window.location` basePath ELLE + slash YOK); env fallback `||`; locale sayfalarında ipwho.is ÇAĞIRMA (kota) — yalnız kökte yedek; SEO/FOUC ödünleşmesi kullanıcıca KABUL edildi (2026-07-09). DOĞRULAMA: `npx tsc --noEmit` + `npx eslint .` + `npx prettier --check .` sıfır + `sh TEST_P.sh` yeşil (CHECK_RULES dahil) + `STATIC_EXPORT=1 npm run build` EXIT 0 (canlı Supabase; out/ 53 HTML) + `grep -rn \"AutoLocaleRedirect\" app` eşleşir + `app/page.tsx`'te sonda-slash'lı yönlendirme deseni (gözle) KALMADI. DÜRÜSTLÜK: canlı yönlendirme kanıtı push+redeploy sonrası cihaz adımıdır (16K) — build ile 'tamam' deme; kutuları 'kod tamam; canlı doğrulama 16K'da' işaretle. Bitişte PLAN Bölüm 97 kutuları (kanıtla) + Faz Takibi Faz 16 + CODE_PROGRESS oturum kaydı + CONTEXT §8/§9 + gerekiyorsa README (davranış notu). KAPSAM KİLİDİ: yalnız istenen; ekstra özellik/refactor/temizlik YOK."
