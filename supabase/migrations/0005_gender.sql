-- 0005_gender.sql
-- Ürünlere cinsiyet sütunu ekler (madde 38.2)
-- Mağaza ayarlarına WhatsApp numarası ekler (madde 40)

alter table products
  add column if not exists gender text not null default 'unisex'
    check (gender in ('kadin', 'erkek', 'unisex'));

create index if not exists products_gender_idx on products (gender);

alter table store_settings
  add column if not exists whatsapp_number text;
