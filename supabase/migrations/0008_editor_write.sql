-- 0008_editor_write.sql
-- Faz 9C: Editör yazma politikaları (is_editor() tabanlı).
-- Mevcut anon SELECT politikaları KORUNUR; yalnız yazma ekleniyor.
-- Kapsam: Studio app'ten yapılabilecek tüm yazma işlemleri.
--
-- 9A.2 ALLOW-LIST (Studio'nun yazabileceği kolonlar):
--   products     : name, description, price, stock_quantity, status, gender, images, category_id
--   categories   : slug, name, sort_order, is_active
--   filters      : slug, name, sort_order, is_active
--   filter_options: filter_id, slug, label, sort_order
--   pfo          : product_id, filter_option_id  (junction, tümü)
--   sort_options : slug, label, field, direction, is_default, is_active, sort_order
--   store_settings: shopier_store_url, phone, address, instagram_url, whatsapp_number
--   site_content : value, image_path
--   theme_tokens : colors, fonts, spacing, radius  (0009'da tablo oluşturulur)
--   YASAK        : id, created_at, sync_*, shopier_product_id, shopier_url, updated_at(auto)

-- ── products ──────────────────────────────────────────────────────────────────
create policy "products_editor_write" on public.products
  for all using (public.is_editor()) with check (public.is_editor());

-- Sistem alan koruması: editör id/created_at/sync_* değiştiremez.
-- auth.uid() != NULL → JWT'li editör; NULL → service_role (RLS bypass, tüm alanlar serbest).
create or replace function public.guard_product_system_fields()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null then
    new.id                 := old.id;
    new.created_at         := old.created_at;
    new.sync_status        := old.sync_status;
    new.sync_error         := old.sync_error;
    new.shopier_product_id := old.shopier_product_id;
    new.shopier_url        := old.shopier_url;
  end if;
  return new;
end $$;

create trigger products_guard_system_fields
  before update on public.products
  for each row execute function public.guard_product_system_fields();

-- ── categories ────────────────────────────────────────────────────────────────
create policy "categories_editor_write" on public.categories
  for all using (public.is_editor()) with check (public.is_editor());

-- ── filters ───────────────────────────────────────────────────────────────────
create policy "filters_editor_write" on public.filters
  for all using (public.is_editor()) with check (public.is_editor());

-- ── filter_options ────────────────────────────────────────────────────────────
create policy "filter_options_editor_write" on public.filter_options
  for all using (public.is_editor()) with check (public.is_editor());

-- ── product_filter_options ────────────────────────────────────────────────────
create policy "pfo_editor_write" on public.product_filter_options
  for all using (public.is_editor()) with check (public.is_editor());

-- ── sort_options ──────────────────────────────────────────────────────────────
create policy "sort_options_editor_write" on public.sort_options
  for all using (public.is_editor()) with check (public.is_editor());

-- ── store_settings ────────────────────────────────────────────────────────────
create policy "settings_editor_write" on public.store_settings
  for all using (public.is_editor()) with check (public.is_editor());

-- ── site_content ──────────────────────────────────────────────────────────────
create policy "sc_editor_write" on public.site_content
  for all using (public.is_editor()) with check (public.is_editor());

-- ── theme_tokens (0009_theme_tokens.sql'de oluşturulur) ──────────────────────
-- Yazma politikası 0009'da eklenir (tablo önce oluşturulmalı).
