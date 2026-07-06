# Manavgat Butik — Proje Yönergesi

@AGENTS.md

Bu depo, Manavgat'taki bir butik giyim mağazasının vitrinidir: Next.js 16 (App Router, TS) + Tailwind v4 + Supabase + next-intl (TR/EN/DE/RU/UK) + Framer Motion. Satış SİTEDE DEĞİL, ürün başına Shopier linkinde gerçekleşir. Vitrin GitHub Pages'e statik export edilir; `./run.sh` yerelde vitrin dev sunucusunu açar. **NOT (2026-06-15, Faz 8):** Admin/owner panel + auth + rol mekanizması KOMPLE KALDIRILDI; depo artık salt-okunur statik vitrin + anon Supabase okuma katmanıdır, içerik yönetimi yalnız service_role (Supabase Dashboard / seed). Güncel durum: CONTEXT.md §6/§8/§9 + CODE_PROGRESS en üst oturum.

## Tek Gerçek Kaynaklar (her oturumun başında oku)

- `PLAN.md` — bağlayıcı spec, faz takibi, kabul kriterleri. Spec'lere BİREBİR uyulur; sapma gerekirse nedeni CODE_PROGRESS.md'ye yazılır.
- `CONTEXT.md` — tam proje bağlamı (mimari, kararlar, güncel durum, devralma talimatı).
- `CODE_PROGRESS.md` — oturum oturum iş kaydı; her oturum sonunda güncellenir.
- `.claude/skills/manavgat-butik-kurallari/` — kural skill'i (tasarım/güvenlik değişmezleri).
- `planning_and_coding.md` — planlama oturumu (Opus) kuralları + build oturumu (Sonnet) prompt yazım rehberi.

## Değişmez Kurallar (özet — detay skill'de)

1. **Emoji kesinlikle yasak** (kod, UI, doküman). İkonlar yalnız `lucide-react`. Fontlar: Playfair Display (başlık) + Montserrat (metin). Palet: bone/linen/sand/taupe/clay/charcoal/ink (+rust yalnız hata). Jenerik "AI slop" görünüm yasak; Türkçe ek uyumuna dikkat.
2. **Güvenlik:** client/vitrin'de daima anon key; `SUPABASE_SERVICE_ROLE_KEY` yalnız seed/Edge. Tüm tablolarda RLS; anon yalnız aktif içeriği OKUR, yazma politikası yok → yazma yalnız service_role (Dashboard/seed). `staff_role()`/admin/owner rolleri YOK. Müşteri üyeliği/giriş yüzeyi YOK; register eklenmez. Sırlar asla koda/dokümana yazılmaz. Detay: `.claude/claude-security-guidance.md`.
3. **run.sh kuralı (PLAN Bölüm 18):** `./run.sh` her zaman tek komutla çalışır; çalıştırma akışını etkileyen her değişiklikte `run.sh`/`RUN_PREVIEW.sh`/`README.md` aynı oturumda güncellenir. **PREVIEW DONDURULDU (2026-06-17):** canlı Supabase kurulduğu için `lib/preview/fixtures.ts` artık senkron tutulmaz — mevcut hali yalnız yedek; çıkış kontrolü `./run.sh` (canlı) iledir. Detay: PLAN Bölüm 18 "PREVIEW KURALI — DONDURULDU".
4. **Statik export uyumu:** vitrin sayfalarında cookies/middleware/dynamic searchParams kullanılmaz; filtre/arama/sıralama client-side'dır (`CollectionClient`).
5. Çok dillilik: içerik TR girilir (Supabase Dashboard / seed); DB jsonb `{tr,en,de,ru,uk}`; çeviri pipeline'ı (DeepL→Google fallback) kalanını doldurur; elle düzeltilmiş çeviri TR değişmedikçe ezilmez.
6. Kod yazarken uzun açıklama/öğretici metin üretme; eksiksiz ve çalışır kod + kısa sonuç bildirimi yeterli.
7. **Doğrulama ve güvenlik kapısı:** yüksek-riskli değişikliklerde (RLS, Shopier senkron, çeviri pipeline, auth) diff ayrı bir inceleme turu/subagent ile kontrol edilir; commit öncesi sır sızıntısı taranır (`git diff` gözden geçir) ve `npm audit` çalıştırılır. Güvenlik araç/CI planı: PLAN Faz 7 (CodeQL/Dependabot/Semgrep/npm audit + RLS testleri). Definition of Done (AGENTS.md): tsc/eslint/prettier sıfır + `sh TEST_P.sh` yeşil; kutu yalnız kanıtla.

## İş Akışı

Planlama ayrı sohbette yapılır ve yalnız .md dosyalarına işlenir; build oturumları ("Shop Project Builder") PLAN'daki güncel başlatma komutuyla başlar, ilgili bölümün kabul kriterlerini doğrular, kutuları işaretler ve üç kayıt dosyasını (PLAN kutuları, CODE_PROGRESS, CONTEXT durum/sıradaki işler) günceller.
