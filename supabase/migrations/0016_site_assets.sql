-- 0016_site_assets.sql
-- Faz 10A: site-assets bucket + site_images tablosu.
-- Hero/tile/editorial/about görselleri. SVG YASAK. ≤5MB. (74.2/#4)

-- site-assets Storage bucket
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-assets',
  'site-assets',
  true,
  5242880,   -- 5 MB
  array['image/jpeg','image/png','image/webp']
)
on conflict (id) do nothing;

-- Storage policy: herkes okur
create policy "site_assets_public_read" on storage.objects
  for select using (bucket_id = 'site-assets');

-- Storage policy: editör yazar/siler
create policy "site_assets_editor_insert" on storage.objects
  for insert with check (bucket_id = 'site-assets' and public.is_editor());

create policy "site_assets_editor_delete" on storage.objects
  for delete using  (bucket_id = 'site-assets' and public.is_editor());

-- site_images: key → Storage path eşlemesi
create table public.site_images (
  key        text primary key check (key in (
               'hero','tile_1','tile_2','tile_3','editorial','about'
             )),
  path       text,
  updated_at timestamptz not null default now()
);

alter table public.site_images enable row level security;

create policy "site_images_select" on public.site_images
  for select using (true);

create policy "site_images_editor_write" on public.site_images
  for all using (public.is_editor()) with check (public.is_editor());

create or replace function public.set_site_images_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger trg_site_images_updated_at
  before update on public.site_images
  for each row execute function public.set_site_images_updated_at();
