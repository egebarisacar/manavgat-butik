-- 9I.2: Storage — SVG-yasak, 5 MB sınır, yalnız JPEG/PNG/WebP
-- Bucket, kullanıcı Supabase Dashboard'dan oluşturur (9B.3).
-- Bu migration bucket varsa günceller, yoksa oluşturur.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,          -- public: vitrin doğrudan URL ile erişir
  5242880,       -- 5 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  file_size_limit    = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- RLS: Storage nesneleri için politikalar.
-- (storage.objects tablosunda RLS Supabase tarafından zaten etkinleştirilmiş)

-- Yalnız editör yükleyebilir
create policy "editors_insert_product_images" on storage.objects
  for insert
  with check (
    bucket_id = 'product-images'
    and public.is_editor()
  );

-- Yalnız editör silebilir
create policy "editors_delete_product_images" on storage.objects
  for delete
  using (
    bucket_id = 'product-images'
    and public.is_editor()
  );

-- Herkese okuma (public bucket; vitrin CDN URL'leri ile erişir)
create policy "public_read_product_images" on storage.objects
  for select
  using (bucket_id = 'product-images');
