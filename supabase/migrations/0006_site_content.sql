-- 0006_site_content.sql
-- Owner düzenlenebilir içerik tablosu (Bölüm 43 / Madde 20-21)
-- Yasal belgeler + hero/editorial/topbar overrides
-- NOT: site_content çeviri trigger'ı, translate-content Edge Function
--      site_content'i destekleyecek şekilde güncellendikten sonra eklenecek.

create table if not exists public.site_content (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  image_path  text,
  updated_at  timestamptz not null default now()
);

alter table public.site_content enable row level security;

create policy "sc_select_all" on public.site_content
  for select using (true);

-- Yazma yalnız service_role iledir (Dashboard/seed). Admin/owner rol mekanizması
-- kaldırıldığı için (2026-06-15) staff yazma politikası çıkarıldı.

-- updated_at otomatik güncelleme
create or replace function public.set_site_content_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger trg_sc_updated_at
  before update on public.site_content
  for each row execute function public.set_site_content_updated_at();
