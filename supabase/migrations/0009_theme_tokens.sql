-- 0009_theme_tokens.sql
-- Faz 9D: Tasarım token tablosu (tek satır).
-- Studio Tier 1/2 tasarım editörü buraya yazar; vitrin build-anında okur.
-- Güvenlik: renk=#rrggbb regex + font whitelist CHECK kısıtları (stored-XSS sınırı).

-- Renk değerlerini doğrulayan yardımcı fonksiyon
create or replace function public.all_colors_valid(colors jsonb)
returns boolean language sql stable set search_path = public as $$
  select
    case when jsonb_typeof(colors) <> 'object' then false
    else coalesce(
      bool_and(val ~ '^#[0-9a-fA-F]{6}$'),
      true  -- boş nesne geçerli
    ) end
  from jsonb_each_text(colors) as t(key, val)
$$;

-- Font değerlerini whitelist'e göre doğrulayan yardımcı fonksiyon
create or replace function public.all_fonts_valid(fonts jsonb)
returns boolean language sql stable set search_path = public as $$
  select
    case when jsonb_typeof(fonts) <> 'object' then false
    else coalesce(
      bool_and(val in (
        'Playfair Display', 'Lora', 'Cormorant Garamond',
        'Montserrat', 'Inter', 'Nunito', 'Lato',
        'Georgia', 'serif', 'sans-serif'
      )),
      true
    ) end
  from jsonb_each_text(fonts) as t(key, val)
$$;

-- Tasarım token tablosu (tek satır — id=1 CHECK ile garanti)
create table public.theme_tokens (
  id       int primary key default 1 check (id = 1),
  colors   jsonb not null default '{}'::jsonb
    constraint colors_are_hex check (public.all_colors_valid(colors)),
  fonts    jsonb not null default '{}'::jsonb
    constraint fonts_are_whitelist check (public.all_fonts_valid(fonts)),
  spacing  jsonb not null default '{}'::jsonb,
  radius   jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.theme_tokens enable row level security;

-- Anon SELECT (vitrin build-anında okur)
create policy "theme_tokens_select_all" on public.theme_tokens
  for select using (true);

-- Editör yazma (is_editor() Faz 9C'de tanımlandı)
create policy "theme_tokens_editor_write" on public.theme_tokens
  for all using (public.is_editor()) with check (public.is_editor());

-- updated_at otomatik güncelleme
create or replace function public.set_theme_tokens_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger trg_theme_tokens_updated_at
  before update on public.theme_tokens
  for each row execute function public.set_theme_tokens_updated_at();

-- Varsayılan satır (mevcut palet ile — Studio düzenleyene kadar geçerli)
insert into public.theme_tokens (id, colors, fonts)
values (
  1,
  '{
    "bone":     "#F6F4EF",
    "linen":    "#ECE8DF",
    "sand":     "#D8D2C4",
    "taupe":    "#9C8E78",
    "clay":     "#A67C52",
    "charcoal": "#26231F",
    "ink":      "#121110",
    "rust":     "#8C3B2E"
  }'::jsonb,
  '{
    "display": "Playfair Display",
    "sans":    "Montserrat"
  }'::jsonb
)
on conflict (id) do nothing;
