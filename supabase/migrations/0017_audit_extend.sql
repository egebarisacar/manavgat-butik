-- 0017_audit_extend.sql
-- Faz 10A: layout_config, theme_presets, site_images tablolarına audit trigger.
-- 0011_audit_log.sql'deki audit_trigger() fonksiyonu kullanılır (uygulanmış olmalı).

create trigger audit_layout_config
  after insert or update or delete on public.layout_config
  for each row execute function public.audit_trigger();

create trigger audit_theme_presets
  after insert or update or delete on public.theme_presets
  for each row execute function public.audit_trigger();

create trigger audit_site_images
  after insert or update or delete on public.site_images
  for each row execute function public.audit_trigger();
