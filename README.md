# Manavgat Butik — V11 (Next.js + Supabase + Shopier + Otonom Çeviri + GitHub Pages)

> **Durum (2026-06-15):** Admin/owner panel + auth + rol mekanizması KOMPLE KALDIRILDI; depo artık salt-okunur statik vitrindir. `tsc`/`eslint` sıfır. `./RUN_PREVIEW.sh` ile hesap/anahtar gerekmeden siteyi önizleyebilirsiniz. İçerik yönetimi yalnız Supabase Dashboard / seed (service_role) ile. Marka **Manavgat Butik**; adres **Kumköy Mah., Manavgat / Antalya**; telefon **+90 551 276 02 07**.

Manavgat'taki butik mağazanın vitrini. Vitrin statik olarak GitHub Pages'te yayınlanır; `./run.sh` yerelde vitrin dev sunucusunu açar. İçerik değişince DeepL/Google çevirisi ve GitHub Actions build'i otomatik tetiklenir. Mimari ve bağlayıcı spesifikasyon: `PLAN.md` · yapılanların kaydı: `CODE_PROGRESS.md`.

## Hızlı Başlangıç

### Önizleme (hesapsız)

Supabase, Shopier veya herhangi bir API anahtarı olmadan gerçek tasarımı ve vitrin işlevlerini görün:

```bash
./RUN_PREVIEW.sh
```

Tarayıcı otomatik açılır: `http://localhost:3100/tr` — 7 örnek ürün, 5 dil, kategori/filtre/arama/sıralama tam çalışır.

> **Not:** Admin/owner paneli kaldırıldı (2026-06-15); önizleme yalnız statik vitrindir (7 örnek ürün, 5 dil, kategori/filtre/arama/sıralama). İçerik yönetimi artık Supabase Dashboard / seed üzerinden yapılır.

### Gerçek ortam

```bash
./run.sh
```

| Komut                  | Ne yapar                                                                     |
| ---------------------- | ---------------------------------------------------------------------------- |
| `./run.sh`             | Geliştirme sunucusu (`http://localhost:3000`)                                |
| `./run.sh --seed`      | Önce örnek içeriği (kategori/filtre/ürün/ayar) yazar, sonra dev sunucusu     |
| `./run.sh --prod`      | Production build + start                                                     |
| `./run.sh --export`    | Statik export build + yerel önizleme (`http://localhost:5000`)               |
| `./run.sh --test`      | Playwright testlerini koşar (chromium otomatik kurulur, sunucuyu açıp kapar) |
| `./run.sh --help`      | Yardım                                                                       |
| `./run.sh --check`     | Sağlık kontrolü: tsc + eslint + prettier + npm audit (sunucu açmaz)          |
| `npm run format`       | Tüm depoyu Prettier ile biçimlendir                                          |
| `npm run format:check` | Biçim kontrolü (CI / pre-commit ile aynı)                                    |

> **Pre-commit hook (Husky + lint-staged):** `commit` conda env `manavgat-butik` aktifken atılır; hook lint-staged'i yerel `node_modules`'tan çözer. Env kapalıyken hook node bulamaz (sistem Node yoktur). Hook `*.{ts,tsx}` dosyalarını eslint+prettier, `*.{json,css,md,mjs}` dosyalarını prettier ile otomatik düzeltir.

### Playwright Testleri

```bash
# Önizleme ortamı (.env.local gerekmez — önerilen):
sh TEST_P.sh

# Gerçek ortam (.env.local zorunlu):
sh TEST.sh

# Eski yardımcı scriptler (hâlâ çalışır):
./RUN_PREVIEW.sh --test
./run.sh --test
```

`TEST_P.sh` uçtan uca tek komutla koşar: node/conda tespiti → npm install → `.next` temizleme → `tsc --noEmit` → `eslint .` → prettier → **kural bekçisi (`CHECK_RULES.sh`)** → sözlük denetimi (`messages-audit`) → chromium kurulumu → sunucu başlatma → Playwright → özet rapor → otomatik temizleme.

`TEST.sh` aynı zinciri gerçek `npm run build` + `npm run start` + statik export kontrolü ile çalıştırır.

**Ek doğrulama scriptleri:**

| Script                        | Ne yapar                                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sh CHECK_RULES.sh`           | Kural bekçisi: dinamik Tailwind sınıfı (`bg-${...}`), emoji, service-role sızıntısı, sır deseni, queries.ts preview-fallback eksiği tarar          |
| `sh SMOKE_PROD.sh [BASE_URL]` | **Deploy sonrası** canlı doğrulama (yalnız curl): sayfalar, sitemap/robots, hreflang, JSON-LD, sitemap'teki ilk ürün detayı. Varsayılan URL: Pages |

| Komut                     | Ortam                | Port | `.env.local` |
| ------------------------- | -------------------- | ---- | ------------ |
| `sh TEST_P.sh`            | Önizleme (sahte env) | 3100 | Gerekmez     |
| `sh TEST.sh`              | Gerçek (prod build)  | 3000 | Zorunlu      |
| `./RUN_PREVIEW.sh --test` | Önizleme             | 3100 | Gerekmez     |
| `./run.sh --test`         | Gerçek (dev)         | 3000 | Zorunlu      |

> **Neden doğrudan `npx playwright test` çalışmaz?** Sistemde global Node yoksa `npx` bulunamaz. Proje yalnız `manavgat-butik` conda ortamında Node içerir. Scriptler `$NPX_CMD` ile ortamı otomatik algılar. Doğrudan çalıştırmak isterseniz: `conda activate manavgat-butik && npx playwright test`

> **Kural (PLAN.md Bölüm 18):** Projedeki her güncellemede `run.sh`/`RUN_PREVIEW.sh`/`TEST_P.sh`/`TEST.sh`, **önizleme fixture'ları (`lib/preview/fixtures.ts`)** ve bu README birlikte güncellenir; her build oturumunun çıkış kontrolü `./RUN_PREVIEW.sh` ile yapılır. Yeni locale eklendiğinde: `proxy.ts` matcher + generateStaticParams + messages dosyası + fixtures DÖRTLÜSÜ birlikte güncellenir. Proje kuralları: `.claude/skills/manavgat-butik-kurallari/SKILL.md`.

---

## Hesaplar ve API Anahtarları (KANONİK ENVANTER)

> **Kural (PLAN.md Bölüm 18):** Bu bölüm, projenin ihtiyaç duyduğu TÜM hesap ve anahtarların tek listesidir. Hesap kaydı veya API anahtarı gerektiren her yeni özellik eklendiğinde bu bölüm, `.env.example` ve `run.sh` placeholder kontrolü AYNI oturumda güncellenir.

**API anahtarı nedir, nasıl kullanılır (kısaca):** API anahtarı, bir servisin "bu istek gerçekten senden geliyor" diye tanımasını sağlayan şifre benzeri bir koddur. Bu projede anahtarlar `.env.local` dosyasına yazılır (bu dosya git'e GİRMEZ, sadece senin bilgisayarında durur) veya Supabase tarafı için `supabase secrets set` komutuyla buluta tanımlanır. Adı `NEXT_PUBLIC_` ile başlayanlar tarayıcıya gider (yalnız zararsız olanlar); diğerleri yalnız sunucuda kalır. Bir anahtar yanlışlıkla paylaşılırsa ilgili servisin panelinden iptal edilip yenisi üretilir.

| #   | Servis (hesap)                                                                                                | Ne için                                                                 | Anahtar(lar) ve nereye                                                                                                                                                          | Nasıl alınır                                                                                                                                                                                                               |
| --- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Supabase** — [supabase.com](https://supabase.com) (ücretsiz)                                                | Veritabanı, giriş sistemi, görsel deposu — sitenin omurgası             | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` → `.env.local`                                                                         | Hesap aç → New Project → Project Settings > API sayfasındaki üç değeri kopyala. `service_role` en gizli olandır                                                                                                            |
| 2   | **Shopier** — [shopier.com](https://www.shopier.com) satıcı hesabı (ücretsiz)                                 | Ödeme/satış: her ürünün kendi Shopier linki "Satın Al" hedefidir        | Anahtar GEREKMEZ — `shopier_url` (ürün) ve `shopier_store_url` (mağaza) Supabase'te elle girilir                                                                                | Satıcı hesabı aç → ürünleri Shopier'de oluştur → ürün linkini kopyalayıp Supabase'e yaz (otomatik senkron + `SHOPIER_PAT` kaldırıldı)                                                                                      |
| 3   | **DeepL API Free** — [deepl.com/pro-api](https://www.deepl.com/pro-api) (ücretsiz, 500k karakter/ay)          | TR içeriğin EN/DE/RU/UK'ye otomatik çevirisi                            | `DEEPL_API_KEY` → `supabase secrets set`                                                                                                                                        | "Sign up for free" → API Free planı → hesap panelinden anahtarı kopyala (kredi kartı ister, ücret almaz)                                                                                                                   |
| 4   | **Google Cloud** — [console.cloud.google.com](https://console.cloud.google.com) (ayda 500k karakter ücretsiz) | DeepL kotası dolarsa yedek çevirmen (opsiyonel ama önerilir)            | `GOOGLE_API_KEY` → `supabase secrets set`                                                                                                                                       | Proje aç → "Cloud Translation API"yi etkinleştir → APIs & Services > Credentials > Create API Key → anahtarı yalnız Translation API ile sınırla                                                                            |
| 5   | **GitHub** — [github.com](https://github.com) (ücretsiz; Student Pack ile Pro)                                | Kod deposu + otomatik build (Actions) + yayın (Pages)                   | `GH_PAT` + `GH_REPO` → `supabase secrets set`; repo Secrets: Supabase URL/anon; Variable: `NEXT_PUBLIC_BASE_PATH`                                                               | Hesap var; repo push'la → Settings > Developer settings > Fine-grained token (yalnız bu repo, Contents: Read-Write) → Pages: Settings > Pages > Source = GitHub Actions                                                    |
| 6   | **Umami Cloud** — [umami.is](https://umami.is) (ücretsiz, 1M olay/ay) — _Faz 5'te_                            | Çerezsiz ziyaretçi istatistikleri                                       | `NEXT_PUBLIC_UMAMI_SRC` + `NEXT_PUBLIC_UMAMI_WEBSITE_ID` → `.env.local` + GitHub Variables                                                                                      | Hesap aç → Add Website → verilen script adresi ve Website ID'yi kopyala. Studio "Site Analizi" için website Ayarlar → **Share URL** etkinleştir → `VITE_UMAMI_SHARE_URL` (Studio/Vercel env; herkese açık link, sır değil) |
| 7   | **WhatsApp** — hesap/anahtar GEREKMEZ — _Faz 5'te_                                                            | Müşteri iletişim hattı (+90 551 276 02 07)                              | Yalnız numara, `store_settings`'te                                                                                                                                              | İsteğe bağlı: telefona WhatsApp Business uygulaması (katalog/hızlı yanıt özellikleri için)                                                                                                                                 |
| 8   | Kendi ürettiğin sırlar                                                                                        | Çeviri tetikleyici el sıkışması                                         | `TRANSLATE_HOOK_SECRET` (+ Vault'ta aynı değer)                                                                                                                                 | Uzun rastgele dizi üret (örn. `openssl rand -hex 24`); şifre yöneticisinde sakla                                                                                                                                           |
| 9   | **Vercel** — [vercel.com](https://vercel.com) (ücretsiz hobby plan)                                           | Studio PWA deployment (Faz 9)                                           | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_URL` → Vercel env vars; `GITHUB_PAT` + `GITHUB_REPO` + `STUDIO_URL` → `supabase secrets set` (trigger-rebuild Edge Fn) | Vercel hesabı aç → Studio repo'yu import et → Settings > Environment Variables → değerleri gir; Supabase tarafı aşağıdaki Studio Kurulumu bölümüne bak                                                                     |
| 10  | **ipwho.is** — [ipwho.is](https://ipwho.is) (ücretsiz, anahtar GEREKMEZ, kayıt tutmaz, AB dostu)              | Coğrafi dil yönlendirmesi: ziyaretçi IP'sinden ülke kodu → dil (Faz 11) | Anahtar GEREKMEZ — `lib/geo-locale.ts` doğrudan `https://ipwho.is/?fields=country_code` çağırır                                                                                 | Hesap açmaya gerek yok; 1 MB/gün ücretsiz; ülke kodu dışında veri tutmaz. KVKK/gizlilik metninde açıklanmıştır.                                                                                                            |

**Durum özeti:** Önizleme (`./RUN_PREVIEW.sh`) HİÇBİRİNİ gerektirmez. Yerel gerçek site için 1 yeterli; Shopier senkronu için 2; otomatik çeviri için 3 (+4); canlı yayın için 5; istatistik için 6; Studio içerik yönetimi için 9; coğrafi dil yönlendirmesi için 10 (anahtar gerekmez). Sırayla açman gereken minimum yol: 1 → 2 → 3 → 5 → 9.

---

## İlk Kurulum — Faz 3 (tek seferlik)

1. **Supabase projesi:** [supabase.com](https://supabase.com)'da proje açın. Project Settings > API'den `URL`, `anon key`, `service_role key` değerlerini `.env.local`'a yazın.
2. **Migration'lar:** Supabase Dashboard > SQL Editor'de sırasıyla `supabase/migrations/0001_init.sql` ve `0002_rls.sql` çalıştırın. `0002`'nin sonundaki yorumlu Storage bloğunu da açıp çalıştırın (bucket + policy).
3. **Auth ayarı:** Authentication > Sign In / Up > "Allow new users to sign up" KAPATIN.
4. **Seed (içerik):** `.env.local`'da `SUPABASE_SERVICE_ROLE_KEY` dolu olsun → `./run.sh --seed`. Yalnız içerik (kategori/filtre/sıralama/ayar/ürün/site_content) yazar; hesap oluşturmaz (admin/owner mekanizması kaldırıldı). Sonraki içerik düzenlemeleri Supabase Dashboard'dan yapılır.

---

## İlk Kurulum — Faz 4: Otonom Çeviri + GitHub Pages (tek seferlik)

### A. Çeviri servisleri

1. **DeepL Free:** [deepl.com/pro-api](https://www.deepl.com/pro-api) → API anahtarı → `supabase secrets set DEEPL_API_KEY=<anahtar>`
2. **Google Cloud Translation (fallback):** Cloud Console'da proje açın → "Cloud Translation API"yi etkinleştirin → API anahtarı üretin → `supabase secrets set GOOGLE_API_KEY=<anahtar>` _(İstenmiyorsa atlanabilir; DeepL hatasında iş `error` loglanır.)_

### B. Supabase Edge Function

```bash
# Migration'ı uygula (pg_net + translation_jobs tablosu + triggerlar)
# Supabase SQL Editor'de 0003_translation.sql çalıştırın.

# Vault sırlarını ekleyin (SQL Editor'de):
# select vault.create_secret('https://<REF>.supabase.co/functions/v1/translate-content', 'translate_fn_url');
# select vault.create_secret('<rastgele-uzun-secret>', 'translate_hook_secret');

# Edge Function sırlarını ekleyin:
supabase secrets set TRANSLATE_HOOK_SECRET=<vault-ile-ayni-deger>
supabase secrets set GH_REPO=kullanici/manavgat-butik
supabase secrets set GH_PAT=<fine-grained-pat>

# Fonksiyonu deploy edin:
supabase functions deploy translate-content --no-verify-jwt
```

### C. GitHub Pages

1. Repo'yu GitHub'a push'layın (Pages için **public** repo veya GitHub Pro).
2. Settings > Pages > Source = **GitHub Actions**.
3. Repo Secrets'a ekleyin: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Variables'a ekleyin: `NEXT_PUBLIC_BASE_PATH` — proje sayfasıysa `/<repo-adi>`, özel domain'de boş.
5. GitHub fine-grained PAT üretin (yalnız bu repo, Contents: Read-Write) → `supabase secrets set GH_PAT=<pat>`.

### D. Doğrulama

Supabase Dashboard'da bir ürünün TR adını değiştirin → ~1 dk içinde `translation_jobs` tablosunda `done` kaydı görünmeli ve GitHub Actions koşmuş olmalı.

---

## Butik Studio Kurulumu (Faz 9)

Studio (`Butik_Studio/` repo), vitrin içeriğini ve temasını yöneten ayrı bir Vite+React PWA'dır. Vercel'de host edilir; iPhone'da "Ana Ekrana Ekle" → standalone çalışır. Vitrin repo salt-okunur olmaya devam eder — Studio hiçbir şeyi doğrudan yazMAZ, yalnız Supabase Auth+RLS+Storage üzerinden yazar.

### Yerel geliştirme

```bash
cd Butik_Studio
cp .env.example .env.local
# .env.local:
#   VITE_SUPABASE_URL=<Supabase proje URL>
#   VITE_SUPABASE_ANON_KEY=<anon key>
#   VITE_APP_URL=http://localhost:5173
npm install
npm run dev          # http://localhost:5173
```

### Vercel deploy (ilk kez)

1. Studio repo'yu GitHub'a push'layın.
2. Vercel'de "Add New > Project" → repo'yu import edin.
3. Environment Variables'a girin: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_URL` (üretim Vercel URL'si).
4. Deploy → Vercel'in verdiği URL'yi not alın (sonraki adımda `STUDIO_URL` olarak kullanılır).

### trigger-rebuild Edge Function sırları

Studio "Yayınla" sayfası, vitrin rebuild'ını tetiklemek için bu Supabase sırlarını kullanır:

```bash
# Supabase CLI ile (translate-content'ten farklı secret isimleri — ikisi de gerekli):
supabase secrets set GITHUB_PAT=<fine-grained-pat>        # vitrin repo: Contents R/W
supabase secrets set GITHUB_REPO=<kullanici/vitrin-repo>
supabase secrets set STUDIO_URL=https://butik-studio.vercel.app  # CORS doğrulama

# Migration'ları sırayla uygulayın (SQL Editor'de 0007 → 0012):
# 0007_app_editors.sql  0008_editor_write.sql  0009_theme_tokens.sql
# 0010_rebuild_log.sql  0011_audit_log.sql     0012_storage_policies.sql

# Fonksiyonu deploy edin:
supabase functions deploy trigger-rebuild
```

> `GITHUB_PAT`/`GITHUB_REPO` (trigger-rebuild) ile `GH_PAT`/`GH_REPO` (translate-content) aynı hesap ama farklı `Deno.env.get()` isimleri — her ikisini de set etmek gerekir.

### Editör hesapları

Supabase Dashboard > Authentication'da iki hesap oluşturun (sign up disabled olduğu için SQL veya Dashboard'dan elle) → her ikisinin `id`'sini `app_editors` tablosuna `INSERT` edin.

---

## Mimari (özet)

```
Vitrin (GitHub Pages) ← statik export build ← GitHub Actions (repository_dispatch)
                              ↑ content-updated        ↑ content-updated
                       trigger-rebuild (Edge)    translate-content (Edge)
                              ↑                         ↑
                       Studio (Vercel PWA)       pg trigger (TR değişince)
                       Auth+RLS is_editor()      pg_net → DeepL/Google
                              ↓
                       Supabase DB / Storage (yazma — yalnız editörler)

Vitrin (yerelde ./run.sh) ← salt-okunur Next.js vitrin (anon Supabase okuma)
```

> Admin/owner panel + API kaldırıldı (2026-06-15). Vitrin depo salt-okunur statik vitrin; içerik yönetimi Faz 9 Studio (ayrı repo) ile.

- `app/[locale]/` — vitrin (TR/EN/DE/RU/UK); `export const dynamic = 'force-static'`; filtre/arama/sıralama `CollectionClient.tsx`'te client-side
- `supabase/migrations/` — `0001_init`, `0002_rls`, `0003_translation`, `0006_site_content`
- `supabase/functions/translate-content/` — DeepL → Google fallback → GitHub dispatch
- `.github/workflows/deploy.yml` — statik export → GitHub Pages
- `lib/` — Supabase (anon public client), queries, json-ld, i18n-content
- `scripts/seed.mts` — ilk içerik (trigger'lar seed boyunca sessize alınır)
- `legacy-static/` — eski statik site (referans, deploy edilmez)

## CI / CD

`.github/` klasöründeki workflow'lar ve bağımlılık yönetimi yapılandırması:

| Dosya                   | Ne yapar                                                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `workflows/deploy.yml`  | `repository_dispatch` + `push[main]` tetiklerinde statik vitrin export'u → GitHub Pages                                                                                        |
| `workflows/codeql.yml`  | **Yalnız elle tetikleme (workflow_dispatch, 2026-07-06):** private repoda GHAS lisansı olmadan her push'ta kırmızı düşüyordu; repo public olursa push/PR/schedule geri eklenir |
| `workflows/semgrep.yml` | **Yalnız elle tetikleme (workflow_dispatch, 2026-07-06):** `semgrep ci` bulgu varsa nonzero çıkıp push'ları kirletiyordu; bulgular ayıklanınca push/PR geri eklenir            |
| `dependabot.yml`        | Haftalık npm + GitHub Actions sürüm güncellemesi (maks. 5 açık PR)                                                                                                             |

> **Semgrep Cloud Platform:** `SEMGREP_APP_TOKEN` repo secret'ı yoksa tarama yerel modda çalışır (stdout çıktısı); token eklenirse bulgular Semgrep Cloud'a yüklenir (ücretsiz plan: [semgrep.dev](https://semgrep.dev)).
>
> **CodeQL:** `push` veya PR sonrası Actions > Security > Code scanning altında bulgular görünür (GitHub hesabı gerekir).

---

## Env Değişkenleri

| Değişken                        | Nerede gerekli                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | `.env.local` + GitHub Secrets                                                    |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `.env.local` + GitHub Secrets                                                    |
| `SUPABASE_SERVICE_ROLE_KEY`     | `.env.local` (seed / içerik yazma — YALNIZ server)                               |
| `NEXT_PUBLIC_BASE_PATH`         | `.env.local` + GitHub Variables                                                  |
| `NEXT_PUBLIC_SITE_URL`          | `.env.local` + GitHub Variables (opsiyonel; yoksa deploy.yml Pages URL fallback) |
| `NEXT_PUBLIC_UMAMI_SRC`         | GitHub Variables (opsiyonel; tanımsızsa analitik script'i hiç basılmaz)          |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`  | GitHub Variables (opsiyonel; `NEXT_PUBLIC_UMAMI_SRC` ile birlikte)               |
| `DEEPL_API_KEY`                 | `supabase secrets set`                                                           |
| `GOOGLE_API_KEY`                | `supabase secrets set`                                                           |
| `TRANSLATE_HOOK_SECRET`         | `supabase secrets set` + Vault                                                   |
| `GH_REPO` / `GH_PAT`            | `supabase secrets set`                                                           |

---

## Sorun Giderme

### `./RUN_PREVIEW.sh` başlıyor ama tarayıcı açılmıyor / sunucu kalkmıyor

`node_modules` farklı bir platformda (örn. Linux CI/sandbox) kurulduysa Mac ARM binary'leri eksiktir (`@parcel/watcher-darwin-arm64` hatası). **Scriptler bunu otomatik algılar ve yeniden kurar** (Faz 4.6.1'den itibaren). Eski bir `node_modules` varsa:

```bash
rm -rf node_modules
./RUN_PREVIEW.sh
```

### `/tr` URL'i — neden doğrudan `/` yönlendirilmiyor?

`next-intl` `localePrefix: 'always'` modundadır; tüm URL'ler dil öneki taşır (`/tr`, `/en`, `/de`, `/ru`). Bu bilinçli bir tasarım kararıdır (PLAN.md Bölüm 35.4). `http://localhost:3000` → `/tr`'ye otomatik yönlendirir.

### `EADDRINUSE :::3100` / dil değişikliği düzelmemiş görünüyor (K-5)

**Belirti:** `./RUN_PREVIEW.sh --test` başlarken `EADDRINUSE` hatası görünür; ya da dil değiştirici yanlış davranmaya devam eder ama test yeşil çıkar.

**Neden olur:** Önceki `./RUN_PREVIEW.sh` veya `./run.sh --test` oturumu port 3100'ü bırakmış olabilir. Yeni sunucu başlayamaz; testler ESKİ sunucuya — dolayısıyla ESKİ koda — karşı çalışır. Bu durumda yeşil sonuç **kanıt sayılmaz**.

**Faz 5.6'dan itibaren scriptler bunu otomatik çözer:** `kill_port 3100` her test/preview modundan önce çalışır. Manuel temizlik gerekmez. Yine de eski bir davranış görürseniz:

```bash
lsof -ti tcp:3100 | xargs kill -9 2>/dev/null; rm -rf .next; ./RUN_PREVIEW.sh --test
```

---

### Testlerden önce eski önizleme sunucusu / eski .next cache (G-3 Protokolü)

Önizleme sunucusu açıkken kod değişikliği yaptıysanız ya da tuhaf davranışlar görüyorsanız:

```bash
pkill -f "next dev" 2>/dev/null; rm -rf .next; ./RUN_PREVIEW.sh
```

Bu üç adım (eski süreç sonu + cache temizleme + taze başlatma) her test oturumunun başında yapılması önerilen standart protokoldür.

---

### conda ortamı: `alanya-butik`'ten `manavgat-butik`'e geçiş

Mevcut `alanya-butik` ortamınız varsa iki seçenek:

**Seçenek A — Yeniden adlandır (conda ≥ 4.14):**

```bash
conda rename -n alanya-butik manavgat-butik
```

**Seçenek B — Eskiyi bırak, yenisini oluştur:**
Scriptler `manavgat-butik` ortamını bulamazsa otomatik oluşturur. Eskiyi sonradan silebilirsiniz:

```bash
conda env remove -n alanya-butik
```
