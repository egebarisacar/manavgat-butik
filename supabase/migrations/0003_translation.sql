-- ============================================================================
-- 0003_translation.sql — Otonom i18n Çeviri Pipeline'ı (Faz 4)
-- Uygulama: Supabase SQL Editor (migration runner veya doğrudan)
-- ============================================================================

-- pg_net: veritabanından HTTP isteği gönderir
create extension if not exists pg_net;

-- Çeviri işlem günlüğü (admin gözlemi için /admin)
create table public.translation_jobs (
  id         uuid primary key default gen_random_uuid(),
  table_name text not null,
  row_id     text not null,
  status     text not null check (status in ('done', 'error')),
  provider   text,            -- 'deepl' | 'google'
  error      text,
  created_at timestamptz not null default now()
);

alter table public.translation_jobs enable row level security;

-- translation_jobs yalnız Edge Function (service_role) tarafından okunup yazılır;
-- service_role RLS'i baypas eder. Anon/staff SELECT politikası yoktur
-- (admin/owner rol mekanizması 2026-06-15'te kaldırıldı).

-- ── Vault sırları (Supabase SQL Editor'de BİR KEZ çalıştır; değerleri kendin koy)
-- select vault.create_secret('https://<PROJE-REF>.supabase.co/functions/v1/translate-content', 'translate_fn_url');
-- select vault.create_secret('<rastgele-uzun-secret>', 'translate_hook_secret');

-- ── Genel tetikleyici fonksiyonu
-- Yalnız TR değeri değişince (veya INSERT'te) Edge Function'ı çağırır.
-- Döngü kilidi: Edge Function yalnız en/de/ru/uk anahtarlarını günceller →
-- trigger yeniden ateşlenmez (K4).
create or replace function public.enqueue_translation()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  fn_url     text;
  hook_secret text;
  f          text;
  changed    boolean := (tg_op = 'INSERT');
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

  -- Vault kurulmadıysa sessizce geç (kurulum bloğu kaldırılmaz)
  if fn_url is null then return new; end if;

  perform net.http_post(
    url     := fn_url,
    headers := jsonb_build_object(
                 'Content-Type',       'application/json',
                 'x-translate-secret', hook_secret
               ),
    body    := jsonb_build_object(
                 'table',  tg_table_name,
                 'id',     new.id::text,
                 'fields', to_jsonb(tg_argv)
               )
  );
  return new;
end $$;

-- ── Seed yardımcıları: service-role ile trigger'ları geçici sessize al
-- seed.mts başında disable, sonunda enable çağırır (trigger fırtınasını önler).
-- Vault kurulmadan önce fn_url=null zaten güvenli; bu fonksiyonlar ek güvencedir.
create or replace function public.disable_translation_triggers()
returns void language sql security definer set search_path = public as $$
  alter table public.products       disable trigger trg_translate_products;
  alter table public.categories     disable trigger trg_translate_categories;
  alter table public.filters        disable trigger trg_translate_filters;
  alter table public.filter_options disable trigger trg_translate_filter_options;
  alter table public.sort_options   disable trigger trg_translate_sort_options;
$$;

create or replace function public.enable_translation_triggers()
returns void language sql security definer set search_path = public as $$
  alter table public.products       enable trigger trg_translate_products;
  alter table public.categories     enable trigger trg_translate_categories;
  alter table public.filters        enable trigger trg_translate_filters;
  alter table public.filter_options enable trigger trg_translate_filter_options;
  alter table public.sort_options   enable trigger trg_translate_sort_options;
$$;

-- ── Triggerlar — izlenen tablolar (K5)
create trigger trg_translate_products
  after insert or update on public.products
  for each row execute function public.enqueue_translation('name', 'description');

create trigger trg_translate_categories
  after insert or update on public.categories
  for each row execute function public.enqueue_translation('name');

create trigger trg_translate_filters
  after insert or update on public.filters
  for each row execute function public.enqueue_translation('name');

create trigger trg_translate_filter_options
  after insert or update on public.filter_options
  for each row execute function public.enqueue_translation('label');

create trigger trg_translate_sort_options
  after insert or update on public.sort_options
  for each row execute function public.enqueue_translation('label');
