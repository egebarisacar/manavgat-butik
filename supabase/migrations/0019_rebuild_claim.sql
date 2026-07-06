-- 0019_rebuild_claim.sql
-- Bakım oturumu 2 (2026-07-06): trigger-rebuild rate-limit yarışının kapatılması.
-- Eski akış check-then-act idi (SELECT son kayıt → INSERT); iki eşzamanlı istek
-- ikisi de cooldown'ı boş görüp iki dispatch atabiliyordu. Bu fonksiyon kilit
-- altında kontrol + insert yapar (atomik); Edge Function yalnız bunu çağırır.
-- Dönüş: yeni rebuild_log.id (başarı) veya NULL (cooldown içinde → 429).

create or replace function public.claim_rebuild_slot(cooldown_seconds int default 300)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id bigint;
begin
  -- Yalnız editörler slot alabilir (JWT bağlamından; yetkisiz çağrı → exception)
  if not public.is_editor() then
    raise exception 'forbidden';
  end if;

  -- Eşzamanlı iki çağrıyı sıraya sokar (tablo küçük; kilit maliyeti önemsiz)
  lock table public.rebuild_log in share row exclusive mode;

  if exists (
    select 1 from public.rebuild_log
    where triggered_at > now() - make_interval(secs => cooldown_seconds)
  ) then
    return null;
  end if;

  insert into public.rebuild_log (triggered_by)
  values (auth.uid())
  returning id into new_id;

  return new_id;
end $$;

revoke execute on function public.claim_rebuild_slot(int) from public;
revoke execute on function public.claim_rebuild_slot(int) from anon;
grant execute on function public.claim_rebuild_slot(int) to authenticated;
grant execute on function public.claim_rebuild_slot(int) to service_role;
