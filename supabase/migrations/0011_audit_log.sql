-- 9I.4: audit_log — kim/ne/ne zaman; defacement sonrası geri-al için
-- Trigger, editör CRUD'unu yakalar; service_role (seed/Edge) NULL uid → atlar.
create table public.audit_log (
  id           bigint generated always as identity primary key,
  editor_id    uuid references auth.users(id) on delete set null,
  action       text not null check (action in ('insert', 'update', 'delete')),
  table_name   text not null,
  row_id       text,
  old_data     jsonb,
  new_data     jsonb,
  created_at   timestamptz not null default now()
);

alter table public.audit_log enable row level security;

-- Editörler yalnız okuyabilir (geri-al için).
create policy "editors_read_audit_log" on public.audit_log
  for select
  using (public.is_editor());

-- INSERT yalnız aşağıdaki security-definer trigger fonksiyonu üzerinden.

-- Trigger fonksiyonu: security definer → audit_log'a her zaman yazabilir.
-- auth.uid() NULL = service_role / seed → audit yok.
create or replace function public.audit_trigger()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    return null; -- service_role / seed işlemleri loglanmaz
  end if;

  if tg_op = 'INSERT' then
    insert into public.audit_log (editor_id, action, table_name, row_id, new_data)
    values (auth.uid(), 'insert', tg_table_name, (to_jsonb(new) ->> 'id'), to_jsonb(new));
  elsif tg_op = 'UPDATE' then
    insert into public.audit_log (editor_id, action, table_name, row_id, old_data, new_data)
    values (auth.uid(), 'update', tg_table_name, (to_jsonb(new) ->> 'id'), to_jsonb(old), to_jsonb(new));
  elsif tg_op = 'DELETE' then
    insert into public.audit_log (editor_id, action, table_name, row_id, old_data)
    values (auth.uid(), 'delete', tg_table_name, (to_jsonb(old) ->> 'id'), to_jsonb(old));
  end if;

  return null; -- AFTER trigger; dönüş değeri yok sayılır
end;
$$;

-- Anahtar tablolarda audit trigger
create trigger audit_products
  after insert or update or delete on public.products
  for each row execute function public.audit_trigger();

create trigger audit_categories
  after insert or update or delete on public.categories
  for each row execute function public.audit_trigger();

create trigger audit_theme_tokens
  after insert or update or delete on public.theme_tokens
  for each row execute function public.audit_trigger();

create trigger audit_site_content
  after insert or update or delete on public.site_content
  for each row execute function public.audit_trigger();
