# Manavgat Butik — Projeye Özgü Güvenlik Politikası

> Bu dosya `security-guidance` plugin'inin (Claude Code CLI) LLM diff incelemesine her turda eklenir; ayrıca insan/AI için kanonik güvenlik rehberidir. Kapsam: projeye özgü değişmezler — yerleşik kuralların (injection/XSS/SSRF/secret/IDOR/path-traversal) çıkaramayacağı kurallar. **Bu dosyaya asla sır yazılmaz** (plugin içeriği prompt'a ekler).
>
> **Mimari notu (2026-06-15):** Admin/owner panel + auth + rol mekanizması KALDIRILDI. Depo artık yalnız statik vitrin + salt-okunur Supabase katmanıdır. Sunucu-only API rotaları (`app/api/**`), admin UI (`app/admin/**`, `components/admin/**`) ve cookie/auth Supabase client'ı (`lib/supabase/server.ts`, `lib/supabase/admin.ts`, `lib/sync-product.ts`, `lib/shopier.ts`, `lib/validations.ts`) artık yoktur.
>
> **Mimari notu (2026-06-16, Faz 9C):** Editör yazma katmanı DAR biçimde geri geldi: `app_editors` tablosu + `is_editor()` fonksiyonu (Supabase migration 0007/0008). Yazma yalnız `is_editor() = true` olan JWT oturumları içindir. Studio PWA AYRI repodadır; vitrin hâlâ salt-okuma statik. `service_role` hâlâ yalnız seed/Edge Function'da kullanılır; vitrin kodu `is_editor` veya `service_role` kullanmaz.

## 1. Anahtar ayrımı (server-only sırlar)

`SUPABASE_SERVICE_ROLE_KEY` yalnızca seed script'inde (`scripts/seed.mts`) veya Supabase Edge Function'da kullanılır; client bundle'ına, vitrin sayfalarına veya statik export çıktısına asla girmez. Client/vitrin tarafı DAİMA `NEXT_PUBLIC_SUPABASE_ANON_KEY` ile `lib/supabase/public.ts` (`createPublicClient`) kullanır. `service_role` import'unun `components/**`, `app/[locale]/**` veya `'use client'` dosyalarında görülmesi YÜKSEK önem bulgusudur. Yeni bir server-only sır eklemek için bir API rotası geri getirilirse, sırrın yalnız o server kodunda kaldığı ayrıca doğrulanmalıdır.

## 2. RLS ve yetki sınırı (is_editor — DAR; vitrin hâlâ salt-okuma)

Tüm veritabanı erişimi RLS arkasındadır. `staff_role()` + `profiles` kaldırıldı; yerine **dar editör kavramı**: `app_editors` tablosu + `is_editor()` (Faz 9C). Anon SELECT politikaları korunur; editör yazma politikaları 0008'de eklendi. Sistem alanları (`id`, `created_at`, `sync_*`) trigger ile korunur. Vitrin (`lib/`, `app/[locale]/`, `components/store/`) hâlâ yalnız anon okur — `is_editor` veya auth çağrısı vitrin kodunda OLMAZ. Seed/Edge Function `service_role` kullanmaya devam eder. Müşteri üyeliği YOKTUR; `supabase.auth.signUp` vitrin tarafında politika ihlalidir. Anon yazma çağrısı vitrin koduna eklenmesi YÜKSEK önem bulgusudur. Studio kodunda `is_editor()` doğrulaması, RLS politikaları ve `app_editors` tablosu arasında tutarsızlık YÜKSEK önem bulgusudur.

## 3. Sır sızıntısı ve env yüzeyi

Sırlar koda, .md dokümanına veya statik export çıktısına gömülmez. Yalnız `NEXT_PUBLIC_*` ön ekli değişkenler client'a gider ve bunlar yalnız zararsız değerler içerebilir (Supabase URL/anon key, base path, site URL, Umami ID). Yeni bir `NEXT_PUBLIC_*` değişkeni sır benzeri bir değer taşıyorsa (service key, hook secret, PAT) YÜKSEK önem bulgusudur. `.env*` dosyaları git'e girmez; `.claude/claude-security-guidance.local.md` gitignore'dadır.

## 4. Çeviri pipeline'ı ve dış çağrılar

Çeviri Edge Function'ı (`supabase/functions/translate-content`) `x-translate-secret` ile korunur ve yalnız `service_role` ile `translation_jobs`'a yazar (anon SELECT politikası yoktur). DeepL/Google çağrıları yalnız Edge Function içinde, sır ortam değişkenleriyle yapılır. İleride bir ödeme/satış callback'i (ör. Shopier webhook) eklenirse imza/secret doğrulaması ZORUNLUDUR; doğrulanmamış callback gövdesine güvenmek (ör. ödeme durumunu doğrudan istekten okumak) kritik bulgudur. `shopier_url`/`shopier_store_url` artık yalnız Dashboard'dan elle girilen veri alanlarıdır (otomatik senkron kaldırıldı).

## 5. Statik export uyumu ve çıktı kaçışı

Vitrin sayfaları statik export uyumludur: `cookies()`, dinamik `searchParams` veya sunucu-only API vitrin (`app/[locale]/**`) sayfalarında kullanılmaz; filtre/arama/sıralama `CollectionClient` içinde client-side'dır. Kullanıcı/owner girdisinin (ürün adı, adres, JSON-LD) `dangerouslySetInnerHTML` ile sanitize edilmeden basılması bulgudur; JSON-LD daima `lib/json-ld.ts` içindeki `safeJsonLd()` ile kaçışlanır (`</script>` breakout önlenir). Vitrine geri bir form/yazma yüzeyi eklenirse girdi doğrulaması (şema/sanitizasyon) zorunludur.
