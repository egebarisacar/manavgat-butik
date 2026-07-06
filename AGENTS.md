<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Manavgat Butik — depo kuralları (özet; detay: PLAN.md + .claude/skills/manavgat-butik-kurallari/SKILL.md)

Başlamadan oku: SKILL.md → PLAN.md (en üstteki işaretsiz faz) → CONTEXT.md (Bölüm 8 Güncel Durum / 9 Sıradaki İşler). Planlama/prompt yazım kuralları: `planning_and_coding.md`.

## Komutlar (kopyala-çalıştır; her Bash oturumunda önce PATH satırı)

```sh
export PATH="/opt/anaconda3/envs/manavgat-butik/bin:$PATH"   # node yalnız bu conda env'de
./run.sh                          # vitrin dev sunucusu (canlı Supabase)
npx tsc --noEmit                  # tip kontrolü (her mantıksal birimden sonra)
npx eslint .                      # lint
npx prettier --check .            # format (md dahil)
sh TEST_P.sh                      # TAM KAPI: tsc+eslint+prettier+CHECK_RULES+messages-audit+Playwright (port 3100)
STATIC_EXPORT=1 npm run build     # statik export kanıtı (canlı Supabase ister; çıktı out/)
cd /Users/egebaris/Desktop/Butik_Studio && npm run check && npm run build   # Studio kapısı
```

## Sınırlar (üç seviye)

- **HER ZAMAN:** her mantıksal birimden sonra `tsc --noEmit`; her supabase yazma/okumada `{ error }` denetimi; yeni mesaj anahtarı 5 dilde birden; kanıt (komut çıktısı) olmadan iş "tamam" denmez.
- **ÖNCE KULLANICIYA SOR:** canlı DB'ye yazma (`db push`, SQL UPDATE), Edge Function deploy, `git commit`/`push`, yeni bağımlılık, sır/env değişikliği.
- **ASLA:** sır değerini koda/dokümana yazma; `legacy-static/` düzenleme (donmuş referans); `lib/preview/fixtures.ts` senkron etme (DONDURULDU); PLAN/CONTEXT/CODE_PROGRESS'i script'le yeniden üretme; emoji; müşteri üyeliği/register yüzeyi ekleme.

## Stack tuzakları (eğitim verisinden sık yanlış yapılanlar)

- **Tailwind v4 CSS-first:** tema `app/globals.css` içinde `@import "tailwindcss"` + `@theme` bloğunda tanımlı; v3 `tailwind.config` content/extend kalıbına güvenme.
- **next-intl v4:** 5 locale (tr/en/de/ru/uk), `localePrefix: 'always'`, kök `/` → `/tr`. Yeni locale eklemek = `proxy.ts` matcher + `generateStaticParams` + `messages/*.json` ÜÇLÜSÜNÜ BİRLİKTE güncellemek. (`lib/preview/fixtures.ts` 2026-06-17'de DONDURULDU → kapsam dışı; bkz. PLAN Bölüm 18 "PREVIEW KURALI — DONDURULDU".)
- **Statik export uyumu:** vitrin sayfalarında cookies / dynamic `searchParams` / sunucu-only API YOK; filtre/arama/sıralama client-side (`CollectionClient`).
- **Next 16:** `middleware.ts` kaldırıldı → `proxy.ts` (Faz 6E'de taşındı). Next/Tailwind/next-intl API'lerini kullanmadan önce `node_modules/next/dist/docs/` ile doğrula.
- **Node yalnız conda env `manavgat-butik`** (sistem node yok); kullanıcıya çıplak `npx`/`npm` komutu verme.

## Builder tuzakları (geçmiş oturumlarda GERÇEKTEN yaşandı — tam liste: SKILL.md "Builder Tuzak Listesi")

- **Dinamik Tailwind sınıfı yazma** (`bg-${x}` JIT'te üretilmez; stil sessizce kaybolur) → literal sınıf haritası veya `--sec-bg` inline-değişken deseni (`components/store/sections/section-style.ts`).
- **supabase-js throw etmez** → her yazma/okumada `{ error }` alanını kontrol et; try/catch yakalamaz.
- **`lib/queries.ts`'e yeni sorgu = `if (isPreview)` erken dönüşü zorunlu** (TEST_P buna dayanır).
- **Yeni DB kolonu vitrin okumasını kırmasın:** config tablolarında `select("*")` + sanitize varsayılanı; yeni-kolon filtresinde hata → boş liste.
- **Yeni tasarım kontrolünün varsayılanı = mevcut görünümün birebiri** ve `var(--x, fallback)` fallback'i aynı değer (DEFAULT parite).
- **Env fallback `||` ile** (CI boş string geçirir; `??` yakalamaz).
- **i18n rotaları statik host'ta:** `pathnames`'te dil-başına FARKLI path (`/en/about`) YASAK — middleware rewrite'ı GH Pages'te koşmaz, canlıda 404 (2026-07-06 kanıtı); tüm diller tek path. `usePathname()` dinamik rotada ŞABLON döndürür (`/urun/[slug]`) — `getPathname` + `useParams` ile derle.
- **basePath iki yüzlüdür:** `router.push/replace` ve `Link` basePath'i OTOMATİK ekler (elle ekleme = `/repo/repo/` çift önek 404'ü); `window.location.assign` EKLEMEZ (elle `NEXT_PUBLIC_BASE_PATH || ""` ekle). Yerel test basePath'siz koşar — bu sınıf hata ancak canlıda görünür; deploy sonrası `sh SMOKE_PROD.sh`.
- Mekanik bekçi: `sh CHECK_RULES.sh` (TEST_P içinde otomatik) — dinamik sınıf/emoji/sır/preview-fallback tarar.

## Definition of Done (kapanış ön koşulu)

`npx tsc --noEmit` sıfır · `npx eslint .` sıfır · `npx prettier --check .` temiz · `sh TEST_P.sh` yeşil (CHECK_RULES.sh dahil). Deploy sonrası: `sh SMOKE_PROD.sh` canlı doğrulama. Kutu yalnız KANITLA işaretlenir (DÜRÜSTLÜK); kanıt CODE_PROGRESS.md'ye yazılır. Yapılamayan iş "YAPILAMADI + neden".

## Büyük .md disiplini

`PLAN.md` / `CONTEXT.md` / `CODE_PROGRESS.md` yalnız HEDEFLİ edit'le güncellenir; asla script'le baştan üretilmez veya döngüyle append edilmez (2026-06-11 CONTEXT bozulma dersi).
