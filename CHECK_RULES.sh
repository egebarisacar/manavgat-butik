#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — CHECK_RULES.sh  (Kural Bekçisi)
#
# Bilinen hata sınıflarını mekanik olarak yakalar; TEST_P.sh içinden koşar,
# tek başına da çalışır: sh CHECK_RULES.sh
#
# Neden var: kurallar dokümanda kalırsa model/insan farketmez unutulur.
# Bu script kuralları KODA çevirir (2026-07-05 dinamik-Tailwind dersi).
# ============================================================================
set -uo pipefail
cd "$(dirname "$0")"

fail=0
say() { printf '[CHECK_RULES] %s\n' "$1"; }

# ── 1) Dinamik Tailwind sınıfı yasağı ────────────────────────────────────────
# `bg-${x}` gibi şablon-dizgi sınıflarını Tailwind v4 JIT ÜRETMEZ; stil sessizce
# kaybolur. Literal sınıf veya inline CSS değişkeni (section-style.ts) kullanılır.
HITS=$(grep -rn --include="*.tsx" --include="*.ts" -E '(bg|text|border|from|to|ring|fill|stroke)-\$\{' app components lib 2>/dev/null | grep -v "section-style.ts" || true)
if [ -n "$HITS" ]; then
  echo "$HITS"
  say "HATA: dinamik Tailwind sınıfı bulundu — JIT bu sınıfı üretmez. Literal sınıf haritası veya CSS var kullanın."
  fail=1
fi

# ── 2) Emoji yasağı (kod + doküman + sözlükler) ──────────────────────────────
# U+2713 (✓) istisna: dokümanlardaki kanıt işaretlerinde tarihsel olarak kullanılır.
EMOJI=$(git ls-files '*.ts' '*.tsx' '*.json' '*.md' '*.css' | xargs perl -CSD -ne 'while (/([\x{1F000}-\x{1FAFF}\x{FE0F}]|[\x{2600}-\x{27BF}])/g) { next if ord($1) == 0x2713; printf "%s:%d U+%04X\n", $ARGV, $., ord($1) } close ARGV if eof' 2>/dev/null || true)
if [ -n "$EMOJI" ]; then
  echo "$EMOJI"
  say "HATA: emoji bulundu (proje kuralı: kesinlikle yasak; ikonlar yalnız lucide-react)."
  fail=1
fi

# ── 3) Service-role anahtarı vitrin koduna sızamaz ───────────────────────────
# İzinli yerler: supabase/functions (Edge), scripts/ (seed), dokümanlar.
SRK=$(grep -rn "SUPABASE_SERVICE_ROLE_KEY" app components lib 2>/dev/null || true)
if [ -n "$SRK" ]; then
  echo "$SRK"
  say "HATA: SUPABASE_SERVICE_ROLE_KEY vitrin katmanında geçiyor — yalnız seed/Edge Function'da kullanılabilir."
  fail=1
fi

# ── 4) Gerçek sır deseni taraması (izlenen dosyalar) ─────────────────────────
SECRETS=$(git grep -nE "eyJ[A-Za-z0-9_-]{30,}\.[A-Za-z0-9_-]{10,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9]{30,}" -- ':!package-lock.json' 2>/dev/null || true)
if [ -n "$SECRETS" ]; then
  echo "$SECRETS"
  say "HATA: olası sır/token deseni bulundu — sırlar asla koda/dokümana yazılmaz."
  fail=1
fi

# ── 5) Preview erken-dönüş kuralı hatırlatması ───────────────────────────────
# lib/queries.ts'e eklenen her yeni sorgu isPreview dalı içermeli; kaba kontrol:
# export async function sayısı ile isPreview geçiş sayısı karşılaştırılır.
FN_COUNT=$(grep -c "^export async function" lib/queries.ts || true)
PV_COUNT=$(grep -c "if (isPreview)" lib/queries.ts || true)
if [ "$PV_COUNT" -lt "$FN_COUNT" ]; then
  say "HATA: lib/queries.ts'te $FN_COUNT sorgu var ama yalnız $PV_COUNT tanesinde 'if (isPreview)' erken dönüşü bulundu. Yeni sorgulara preview fallback ekleyin (TEST_P bu dala dayanır)."
  fail=1
fi

if [ "$fail" -eq 0 ]; then
  say "TEMIZ — tüm kural kontrolleri geçti."
  exit 0
else
  say "KIRMIZI — yukarıdaki kural ihlallerini düzeltin."
  exit 1
fi
