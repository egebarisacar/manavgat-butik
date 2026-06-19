-- 0013_layout_config.sql
-- Faz 10A: Vitrin düzen konfigürasyonu (Tier 2 — bölüm sıra/görünürlük/varyant/renk-rol).
-- Güvenlik: her alan DB CHECK allow-list ile kısıtlı (stored-XSS sınırı, 74.2/#1-2).

-- ── Yardımcı: bölüm key allow-list ────────────────────────────────────────
create or replace function public.layout_sections_valid(sections jsonb)
returns boolean language plpgsql stable set search_path = public as $$
declare
  elem       jsonb;
  sec_key    text;
  variant    text;
  bg         text;
  fg         text;
  color_ok   text[] := array['bone','linen','sand','taupe','clay','charcoal','ink'];
  key_ok     text[] := array['hero','category_tiles','collection','editorial',
                             'about_teaser','map','footer_cta'];
  var_hero   text[] := array['full_image','split','minimal'];
  var_tiles  text[] := array['image','overlay','text'];
  var_coll   text[] := array['grid','list'];
  var_edit   text[] := array['image_left','image_right','text_only'];
  var_about  text[] := array['band','hidden_inline'];
  var_map    text[] := array['embed','static'];
  var_footer text[] := array['shopier','shopier_whatsapp'];
begin
  if jsonb_typeof(sections) <> 'array' then return false; end if;
  for elem in select * from jsonb_array_elements(sections)
  loop
    sec_key := elem->>'key';
    variant  := elem->>'variant';
    bg       := elem->>'bg';
    fg       := elem->>'fg';

    if sec_key is null or sec_key <> all(key_ok) then return false; end if;
    if (elem->>'visible') is null then return false; end if;
    if bg is not null and bg <> all(color_ok) then return false; end if;
    if fg is not null and fg <> all(color_ok) then return false; end if;

    if variant is not null then
      case sec_key
        when 'hero'           then if variant <> all(var_hero)   then return false; end if;
        when 'category_tiles' then if variant <> all(var_tiles)  then return false; end if;
        when 'collection'     then if variant <> all(var_coll)   then return false; end if;
        when 'editorial'      then if variant <> all(var_edit)   then return false; end if;
        when 'about_teaser'   then if variant <> all(var_about)  then return false; end if;
        when 'map'            then if variant <> all(var_map)    then return false; end if;
        when 'footer_cta'     then if variant <> all(var_footer) then return false; end if;
        else null;
      end case;
    end if;
  end loop;
  return true;
end $$;

-- ── Tablo ─────────────────────────────────────────────────────────────────
create table public.layout_config (
  id         int primary key default 1 check (id = 1),
  sections   jsonb not null default '[]'::jsonb
               constraint layout_sections_valid check (public.layout_sections_valid(sections)),
  density    text not null default 'balanced'
               check (density in ('airy','balanced','compact')),
  grid_cols  int  not null default 3
               check (grid_cols in (2,3,4)),
  card_style text not null default 'bordered'
               check (card_style in ('bordered','borderless','overlay')),
  updated_at timestamptz not null default now()
);

alter table public.layout_config enable row level security;

create policy "layout_config_select" on public.layout_config
  for select using (true);

create policy "layout_config_editor_write" on public.layout_config
  for all using (public.is_editor()) with check (public.is_editor());

create or replace function public.set_layout_config_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger trg_layout_config_updated_at
  before update on public.layout_config
  for each row execute function public.set_layout_config_updated_at();

-- DEFAULT satır — mevcut tasarımın birebir karşılığı (regresyon yok)
insert into public.layout_config (id, sections, density, grid_cols, card_style)
values (
  1,
  '[
    {"key":"hero",          "variant":"full_image",  "visible":true,  "bg":"charcoal","fg":"bone",    "sort_order":1},
    {"key":"category_tiles","variant":"image",       "visible":true,  "bg":"linen",   "fg":"ink",     "sort_order":2},
    {"key":"collection",    "variant":"grid",        "visible":true,  "bg":"bone",    "fg":"ink",     "sort_order":3},
    {"key":"editorial",     "variant":"text_only",   "visible":true,  "bg":"linen",   "fg":"ink",     "sort_order":4},
    {"key":"about_teaser",  "variant":"band",        "visible":false, "bg":"linen",   "fg":"ink",     "sort_order":5},
    {"key":"map",           "variant":"embed",       "visible":false, "bg":"bone",    "fg":"ink",     "sort_order":6},
    {"key":"footer_cta",    "variant":"shopier",     "visible":false, "bg":"bone",    "fg":"ink",     "sort_order":7}
  ]'::jsonb,
  'balanced',
  3,
  'bordered'
)
on conflict (id) do nothing;
