-- Manavgat Butik — 0002_rls.sql

-- Helper: oturum sahibinin rolü (recursive RLS önlemi, security definer)
create or replace function public.staff_role()
returns text language sql stable security definer set search_path = public as $$
  select role::text from public.profiles where id = auth.uid()
$$;

-- RLS aktif
alter table public.profiles               enable row level security;
alter table public.categories             enable row level security;
alter table public.products               enable row level security;
alter table public.filters                enable row level security;
alter table public.filter_options         enable row level security;
alter table public.product_filter_options enable row level security;
alter table public.sort_options           enable row level security;
alter table public.store_settings         enable row level security;

-- profiles: kendi satırı + admin hepsini okur; rol atama yalnız admin
create policy "profiles_select" on public.profiles for select
  using (id = auth.uid() or public.staff_role() = 'admin');
create policy "profiles_update_admin" on public.profiles for update
  using (public.staff_role() = 'admin');

-- categories
create policy "categories_select" on public.categories for select
  using (is_active or public.staff_role() in ('admin','owner'));
create policy "categories_write" on public.categories for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- filters
create policy "filters_select" on public.filters for select
  using (is_active or public.staff_role() in ('admin','owner'));
create policy "filters_write" on public.filters for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- filter_options
create policy "filter_options_select" on public.filter_options for select using (true);
create policy "filter_options_write" on public.filter_options for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- sort_options
create policy "sort_options_select" on public.sort_options for select
  using (is_active or public.staff_role() in ('admin','owner'));
create policy "sort_options_write" on public.sort_options for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- products: anon yalnız aktif; personel tam CRUD
create policy "products_select" on public.products for select
  using (status = 'active' or public.staff_role() in ('admin','owner'));
create policy "products_write" on public.products for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- product_filter_options
create policy "pfo_select" on public.product_filter_options for select using (true);
create policy "pfo_write" on public.product_filter_options for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- store_settings: herkes okur; personel günceller
create policy "settings_select" on public.store_settings for select using (true);
create policy "settings_write" on public.store_settings for all
  using (public.staff_role() in ('admin','owner'))
  with check (public.staff_role() in ('admin','owner'));

-- Storage: product-images bucket
-- (Supabase Dashboard veya CLI ile bucket oluşturulduktan sonra çalıştır)
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
-- create policy "storage_public_read" on storage.objects for select using (bucket_id = 'product-images');
-- create policy "storage_staff_write" on storage.objects for all
--   using (bucket_id = 'product-images' and public.staff_role() in ('admin','owner'))
--   with check (bucket_id = 'product-images' and public.staff_role() in ('admin','owner'));
