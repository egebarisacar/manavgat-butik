-- 0014_theme_typography.sql
-- Faz 10A: theme_tokens tablosuna typography sütunu ekleme (Tier 2 tipografi preset'leri).
-- Güvenlik: plpgsql CHECK fonksiyonu ile allow-list doğrulama.

create or replace function public.all_typography_valid(typography jsonb)
returns boolean language plpgsql stable set search_path = public as $$
declare
  hs text; tr text; bs text; ul text;
begin
  if jsonb_typeof(typography) <> 'object' then return false; end if;
  hs := typography->>'heading_scale';
  tr := typography->>'tracking';
  bs := typography->>'button_style';
  ul := typography->>'uppercase_labels';

  if hs is not null and hs not in ('sm','md','lg')                        then return false; end if;
  if tr is not null and tr not in ('normal','wide','widest')               then return false; end if;
  if bs is not null and bs not in ('outline','solid','ghost')              then return false; end if;
  if ul is not null and ul not in ('true','false')                         then return false; end if;
  return true;
end $$;

alter table public.theme_tokens
  add column if not exists typography jsonb not null default '{
    "heading_scale":"md",
    "tracking":"wide",
    "uppercase_labels":"true",
    "button_style":"outline"
  }'::jsonb
  constraint typography_valid check (public.all_typography_valid(typography));
