-- 0015_theme_presets.sql
-- Faz 10A: Adlandırılmış tema anlık-görüntüleri (kaydet/uygula/sil).
-- Vitrin preset'i okumaz — yalnız aktif theme_tokens + layout_config kullanılır.
-- Anon SELECT yok (yalnız editör görebilir).

create table public.theme_presets (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  theme      jsonb not null,
  layout     jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.theme_presets enable row level security;

-- Yalnız editörler (anon göremez)
create policy "theme_presets_editor_all" on public.theme_presets
  for all using (public.is_editor()) with check (public.is_editor());
