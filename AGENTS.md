<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Manavgat Butik — depo kuralları (özet; detay: PLAN.md + .claude/skills/manavgat-butik-kurallari/SKILL.md)

Başlamadan oku: SKILL.md → PLAN.md (en üstteki işaretsiz faz) → CONTEXT.md (Bölüm 8 Güncel Durum / 9 Sıradaki İşler).

## Stack tuzakları (eğitim verisinden sık yanlış yapılanlar)

- **Tailwind v4 CSS-first:** tema `app/globals.css` içinde `@import "tailwindcss"` + `@theme` bloğunda tanımlı; v3 `tailwind.config` content/extend kalıbına güvenme.
- **next-intl v4:** 5 locale (tr/en/de/ru/uk), `localePrefix: 'always'`, kök `/` → `/tr`. Yeni locale eklemek = `proxy.ts` matcher + `generateStaticParams` + `messages/*.json` ÜÇLÜSÜNÜ BİRLİKTE güncellemek. (`lib/preview/fixtures.ts` 2026-06-17'de DONDURULDU → kapsam dışı; bkz. PLAN Bölüm 18 "PREVIEW KURALI — DONDURULDU".)
- **Statik export uyumu:** vitrin sayfalarında cookies / dynamic `searchParams` / sunucu-only API YOK; filtre/arama/sıralama client-side (`CollectionClient`).
- **Next 16:** `middleware.ts` kaldırıldı → `proxy.ts` (Faz 6E'de taşındı). Next/Tailwind/next-intl API'lerini kullanmadan önce `node_modules/next/dist/docs/` ile doğrula.
- **Node yalnız conda env `manavgat-butik`** (sistem node yok); kullanıcıya çıplak `npx`/`npm` komutu verme.

## Definition of Done (kapanış ön koşulu)

`npx tsc --noEmit` sıfır · `npx eslint .` sıfır · `npx prettier --check .` temiz · `sh TEST_P.sh` yeşil. Kutu yalnız KANITLA işaretlenir (DÜRÜSTLÜK); kanıt CODE_PROGRESS.md'ye yazılır. Yapılamayan iş "YAPILAMADI + neden".

## Büyük .md disiplini

`PLAN.md` / `CONTEXT.md` / `CODE_PROGRESS.md` yalnız HEDEFLİ edit'le güncellenir; asla script'le baştan üretilmez veya döngüyle append edilmez (2026-06-11 CONTEXT bozulma dersi).
