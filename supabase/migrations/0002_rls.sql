-- Manavgat Butik — 0002_rls.sql
--
-- Admin/owner rol mekanizması kaldırıldı (2026-06-15): staff_role() yardımcı
-- fonksiyonu, profiles RLS'i ve tüm staff (admin/owner) YAZMA politikaları çıkarıldı.
-- Yeni model: RLS aktif + yalnız anon SELECT politikaları. Yazma için hiçbir anon
-- politika yoktur → içerik yalnız service_role (Supabase Dashboard / seed) ile yazılır
-- (service_role RLS'i baypas eder). Müşteri üyeliği / register yüzeyi yoktur.

-- RLS aktif
alter table public.categories             enable row level security;
alter table public.products               enable row level security;
alter table public.filters                enable row level security;
alter table public.filter_options         enable row level security;
alter table public.product_filter_options enable row level security;
alter table public.sort_options           enable row level security;
alter table public.store_settings         enable row level security;

-- categories: anon yalnız aktifleri okur
create policy "categories_select" on public.categories for select
  using (is_active);

-- filters: anon yalnız aktifleri okur
create policy "filters_select" on public.filters for select
  using (is_active);

-- filter_options: herkes okur
create policy "filter_options_select" on public.filter_options for select using (true);

-- sort_options: anon yalnız aktifleri okur
create policy "sort_options_select" on public.sort_options for select
  using (is_active);

-- products: anon yalnız aktif ürünleri okur
create policy "products_select" on public.products for select
  using (status = 'active');

-- product_filter_options: herkes okur
create policy "pfo_select" on public.product_filter_options for select using (true);

-- store_settings: herkes okur (topbar/footer/iletişim)
create policy "settings_select" on public.store_settings for select using (true);

-- Storage: product-images bucket
-- (Supabase Dashboard veya CLI ile bucket oluşturulduktan sonra çalıştır)
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
-- create policy "storage_public_read" on storage.objects for select using (bucket_id = 'product-images');
-- Yazma yalnız service_role iledir (Dashboard/seed); anon storage yazma politikası yoktur.
