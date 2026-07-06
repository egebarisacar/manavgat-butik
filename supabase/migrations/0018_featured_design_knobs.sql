-- 0018_featured_design_knobs.sql
-- Bakım oturumu 2 (2026-07-05): öne çıkan ürünler + yeni tasarım kontrolleri
-- (motion, hero_height, card_ratio). Güvenlik: her yeni alan DB CHECK
-- allow-list ile kısıtlı (üç katmanlı doğrulamanın 1. katmanı).
-- RLS: mevcut tablo politikaları yeni kolonları otomatik kapsar
-- (anon salt-okur; yazma yalnız is_editor()/service_role).

alter table public.products
  add column if not exists is_featured boolean not null default false;

alter table public.layout_config
  add column if not exists motion text not null default 'on'
    constraint layout_motion_check check (motion in ('on','off'));

alter table public.layout_config
  add column if not exists hero_height text not null default 'standard'
    constraint layout_hero_height_check check (hero_height in ('standard','tall','full'));

alter table public.layout_config
  add column if not exists card_ratio text not null default 'portrait'
    constraint layout_card_ratio_check check (card_ratio in ('portrait','square','tall'));
