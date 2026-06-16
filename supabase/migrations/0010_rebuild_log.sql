-- 9H: rebuild_log tablosu
-- Studio'nun trigger-rebuild Edge Function'ı bu tablodan rate-limit uygular ve kayıt tutar.
create table public.rebuild_log (
  id         bigint generated always as identity primary key,
  triggered_by uuid references auth.users(id) on delete set null,
  triggered_at timestamptz not null default now()
);

alter table public.rebuild_log enable row level security;

-- Editörler kendi tetikledikleri rebuild'leri görebilir; rate-limit kontrolü için SELECT gerekli.
create policy "editors_select_rebuild_log" on public.rebuild_log
  for select
  using (public.is_editor());

-- INSERT yalnız service_role (Edge Function) — anon/editor doğrudan yazamaz.
-- (service_role RLS'i atlar; politika eklenmez.)
