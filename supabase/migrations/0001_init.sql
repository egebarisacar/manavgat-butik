-- Manavgat Butik — 0001_init.sql

-- Enums
create type public.user_role as enum ('admin', 'owner');
create type public.product_status as enum ('draft', 'active', 'archived');
create type public.sync_status as enum ('pending', 'synced', 'error');

-- Profiles (auth.users mirror + role)
create table public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  full_name  text,
  role       public.user_role,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Categories
create table public.categories (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       jsonb not null,
  sort_order int  not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);

-- Products
create table public.products (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique,
  name               jsonb not null,
  description        jsonb not null default '{}'::jsonb,
  price              numeric(10,2) not null check (price >= 0),
  currency           text not null default 'TRY',
  category_id        uuid references public.categories(id) on delete set null,
  images             text[] not null default '{}',
  stock_quantity     int not null default 10 check (stock_quantity >= 0),
  status             public.product_status not null default 'draft',
  shopier_product_id text,
  shopier_url        text,
  sync_status        public.sync_status not null default 'pending',
  sync_error         text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- Filters
create table public.filters (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       jsonb not null,
  sort_order int  not null default 0,
  is_active  boolean not null default true
);

create table public.filter_options (
  id         uuid primary key default gen_random_uuid(),
  filter_id  uuid not null references public.filters(id) on delete cascade,
  slug       text not null,
  label      jsonb not null,
  sort_order int  not null default 0,
  unique (filter_id, slug)
);

create table public.product_filter_options (
  product_id       uuid not null references public.products(id) on delete cascade,
  filter_option_id uuid not null references public.filter_options(id) on delete cascade,
  primary key (product_id, filter_option_id)
);

-- Sort options
create table public.sort_options (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  label      jsonb not null,
  field      text not null check (field in ('created_at','price')),
  direction  text not null check (direction in ('asc','desc')),
  is_default boolean not null default false,
  is_active  boolean not null default true,
  sort_order int  not null default 0
);

-- Store settings (single row)
create table public.store_settings (
  id                int primary key default 1 check (id = 1),
  shopier_store_url text,
  phone             text,
  address           text,
  instagram_url     text,
  updated_at        timestamptz not null default now()
);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();
create trigger store_settings_updated_at before update on public.store_settings
  for each row execute function public.set_updated_at();

-- Indexes
create index idx_products_status     on public.products (status);
create index idx_products_category   on public.products (category_id);
create index idx_products_created_at on public.products (created_at desc);
create index idx_pfo_option          on public.product_filter_options (filter_option_id);
create index idx_filter_options_fid  on public.filter_options (filter_id);

-- Storage bucket (run separately in Supabase dashboard or via CLI)
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
