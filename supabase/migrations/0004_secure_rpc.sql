-- =============================================================================
-- Faz 4.5 — Bölüm 28 B9: RPC güvenlik düzeltmesi
-- disable/enable_translation_triggers fonksiyonları yalnızca seed scripti
-- (service_role) tarafından kullanılmalı. PUBLIC/anon/authenticated erişimi
-- kapatılıyor. service_role yetkisi korunuyor.
-- =============================================================================

REVOKE EXECUTE ON FUNCTION disable_translation_triggers() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION disable_translation_triggers() FROM anon;
REVOKE EXECUTE ON FUNCTION disable_translation_triggers() FROM authenticated;

REVOKE EXECUTE ON FUNCTION enable_translation_triggers() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION enable_translation_triggers() FROM anon;
REVOKE EXECUTE ON FUNCTION enable_translation_triggers() FROM authenticated;
