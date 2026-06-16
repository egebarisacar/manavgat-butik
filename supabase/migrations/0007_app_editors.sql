-- 0007_app_editors.sql
-- Faz 9C: Dar editör kavramı — kaldırılan profiles/role'un halefi.
-- AYRI app (Studio PWA) üzerinden içerik+tasarım yönetimi yapacak personel.
-- Tasarım: yalnız 2 hesap (mağaza sahibi + admin); müşteri üyeliği YOK.

-- Editörler tablosu
create table public.app_editors (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

alter table public.app_editors enable row level security;

-- Editörler yalnız kendi satırını okuyabilir (self-read; listeleme yok)
create policy "editors_self_select" on public.app_editors
  for select using (id = auth.uid());

-- is_editor(): oturum sahibi app_editors tablosunda mı?
-- security definer: recursive RLS döngüsünü önler.
create or replace function public.is_editor()
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.app_editors where id = auth.uid())
$$;
