#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — ONIZLEME SCRIPTI
# Hesap/API anahtari GEREKTIRMEZ. Ornek (fixture) verilerle gercek siteyi acar.
# .env.local'a DOKUNMAZ; ./run.sh akisini ve ana projeyi etkilemez.
#
# Kullanim:
#   ./RUN_PREVIEW.sh           -> http://localhost:3100/tr
#   ./RUN_PREVIEW.sh --check   -> sunucu acmadan tsc + lint saglik kontrolu
#   ./RUN_PREVIEW.sh --test    -> onizleme sunucusu acar, Playwright testlerini kosar, kapar
#
# Not: Admin/owner paneli kaldirildi (2026-06-15); onizleme yalniz statik vitrindir.
#
# KURAL: Projedeki her guncellemede bu script, run.sh, TEST_P.sh, TEST.sh ve README.md
# birlikte guncellenir (PLAN.md Bolum 18). Locale eklentisinde proxy.ts matcher +
# generateStaticParams + messages + fixtures da guncellenir.
# Versiyon: V13 (Faz 7)
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")"

MODE="preview"
for arg in "$@"; do
  case "$arg" in
    --check) MODE="check" ;;
    --test)  MODE="test"  ;;
    --help|-h)
      sed -n '2,18p' "$0" | sed 's/^# \{0,1\}//'
      exit 0 ;;
    *) echo "[preview] Bilinmeyen parametre: $arg"; exit 1 ;;
  esac
done

say()  { printf '\n[preview] %s\n' "$1"; }
fail() { printf '\n[preview] HATA: %s\n' "$1" >&2; exit 1; }

# B1: eski sunucuyu temizle — port baslatmadan once cagrilir
kill_port() {
  local port="$1"
  local busy
  busy=$(lsof -ti "tcp:$port" 2>/dev/null || true)
  if [ -n "$busy" ]; then
    say "Port $port eski bir surec tarafindan tutuluyor (PID: $busy) — kapatiliyor..."
    kill "$busy" 2>/dev/null || true
    sleep 2
    busy=$(lsof -ti "tcp:$port" 2>/dev/null || true)
    if [ -n "$busy" ]; then
      say "Port $port hala dolu — zorla kapatiliyor (kill -9)..."
      kill -9 "$busy" 2>/dev/null || true
      sleep 1
      busy=$(lsof -ti "tcp:$port" 2>/dev/null || true)
      [ -n "$busy" ] && fail "Port $port hala mesgul (PID: $busy). Lutfen manuel kapatip tekrar deneyin."
    fi
    say "Port $port temizlendi."
  fi
}

# ── Node.js / conda tespiti (run.sh ile ayni mantik) ─────────────────────────
NPM_CMD="npm"
NPX_CMD="npx"

if command -v node >/dev/null 2>&1; then
  NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$NODE_MAJOR" -ge 20 ] || fail "Node.js $NODE_MAJOR bulundu; en az 20 gerekli. 'nvm install 22' ile guncelleyin."
elif command -v conda >/dev/null 2>&1; then
  if ! conda env list 2>/dev/null | grep -q 'manavgat-butik'; then
    say "conda ortami 'manavgat-butik' olusturuluyor (nodejs>=22)..."
    conda create -y -n manavgat-butik -c conda-forge "nodejs>=22"
    say "Ortam olusturuldu."
  fi
  say "conda 'manavgat-butik' ortami kullaniliyor."
  NPM_CMD="conda run -n manavgat-butik --live-stream npm"
  NPX_CMD="conda run -n manavgat-butik --live-stream npx"
else
  fail "Node.js bulunamadi. Secenekler:
  1. https://nodejs.org adresinden LTS (>=22) kurun
  2. conda create -y -n manavgat-butik -c conda-forge 'nodejs>=22'  (conda varsa)
  3. nvm install 22 && nvm use 22  (nvm varsa)"
fi

# ── Bagimliliklar ────────────────────────────────────────────────────────────
PLATFORM="$(uname -s)-$(uname -m)"
MARKER="node_modules/.install-platform"
if [ -d node_modules ] && [ -f "$MARKER" ] && [ "$(cat "$MARKER")" != "$PLATFORM" ]; then
  say "node_modules baska platformda kurulmus ($(cat "$MARKER") -> $PLATFORM). Yeniden kuruluyor..."
  rm -rf node_modules
fi
if [ ! -d node_modules ] || [ ! -f "$MARKER" ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  say "Paketler kuruluyor (npm install)..."
  $NPM_CMD install
  printf '%s' "$PLATFORM" > "$MARKER"
fi

# ── Saglik kontrolu modu ─────────────────────────────────────────────────────
if [ "$MODE" = "check" ]; then
  say "Saglik kontrolu basliyor (tsc + eslint + prettier + npm audit)..."
  $NPX_CMD tsc --noEmit && say "TypeScript: TEMIZ" || { say "TypeScript HATA — yukariya bakin"; exit 1; }
  # C1: next lint Next 16'da kaldirildi (K-7); eslint dogrudan kullanilir
  $NPX_CMD eslint . && say "ESLint: TEMIZ" || { say "ESLint UYARI/HATA — yukariya bakin"; exit 1; }
  # 6A.12: Prettier bicim kontrolu (duzeltmek icin: npm run format)
  $NPX_CMD prettier --check . && say "Prettier: TEMIZ" || { say "Prettier UYARI — 'npm run format' ile duzelt"; exit 1; }
  # 7C.1: npm audit — uyari-only; transitive/false-positive build'i bloklamasin
  $NPX_CMD npm audit --audit-level=high || say "npm audit: yuksek/kritik acik VAR — yukariya bak (build bloklanmaz)"
  say "Saglik kontrolu tamamlandi."
  exit 0
fi

# ── Sahte env'ler — YALNIZ bu surec icin ────────────────────────────────────
# Kabuk env'i .env.local'i ezer; dosyaya hicbir sey yazilmaz.
export NEXT_PUBLIC_PREVIEW=1
export NEXT_PUBLIC_SUPABASE_URL="https://preview.invalid"
export NEXT_PUBLIC_SUPABASE_ANON_KEY="preview-anon-key"
export NEXT_PUBLIC_SITE_URL="http://localhost:3100"

say "Onizleme basliyor: http://localhost:3100/tr"
say "Ornek verilerle gercek tasarim — Ctrl+C ile durdur"
say ".env.local olusturulmadi / degistirilmedi; ./run.sh akisi aynen korunuyor."

open_when_ready() {
  local url="$1" port="$2"
  ( for _ in $(seq 1 60); do
      if curl -sf -o /dev/null "http://localhost:$port"; then
        command -v open >/dev/null 2>&1 && open "$url" && exit 0
        command -v xdg-open >/dev/null 2>&1 && xdg-open "$url" && exit 0
        exit 0
      fi
      sleep 1
    done ) &
}
if [ "$MODE" = "test" ]; then
  say "Playwright test modu: chromium yukleniyor..."
  $NPX_CMD playwright install chromium || { say "Chromium yuklenemedi — yukariya bakin"; exit 1; }
  kill_port 3100  # B1: K-5 fix — eski sunucu varsa temizle
  say "Playwright test modu basliyor (port 3100)..."
  $NPM_CMD run dev -- -p 3100 &
  SERVER_PID=$!
  # B2: EXIT eklendi — her turlu cikista port 3100 bosaltilir
  trap 'kill "$SERVER_PID" 2>/dev/null; exit' EXIT INT TERM

  say "Sunucu hazir olana kadar bekleniyor..."
  for _ in $(seq 1 60); do
    if curl -sf -o /dev/null "http://localhost:3100"; then break; fi
    sleep 1
  done

  say "Playwright testleri kosturuluyor..."
  $NPX_CMD playwright test --reporter=list; TEST_EXIT=$?

  kill "$SERVER_PID" 2>/dev/null || true
  say "Sunucu kapatildi."
  exit "$TEST_EXIT"
fi

kill_port 3100  # B1: preview modu icin de eski sunucu temizle
open_when_ready "http://localhost:3100/tr" 3100

$NPM_CMD run dev -- -p 3100
