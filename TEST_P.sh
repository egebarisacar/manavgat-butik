#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — TEST_P.sh  (Önizleme Test Zinciri)
#
# TEK KOMUTLA uçtan uca test: node tespiti → npm install → rm .next →
# tsc → eslint → messages-audit → chromium → sunucu → playwright → rapor
#
# Kullanım: sh TEST_P.sh
#
# .env.local GEREKMEZ — tamamen önizleme sahte env ile çalışır.
# Supabase / Shopier anahtarı olmadan koşar.
#
# Gerçek ortam testi için: sh TEST.sh (Bölüm 16 kurulumu gerektirir)
#
# KURAL (PLAN.md Bölüm 18): Projedeki her güncellemede bu script,
# TEST.sh, run.sh, RUN_PREVIEW.sh ve README.md birlikte güncellenir.
# Versiyon: V13 (bakım oturumu 2 — CHECK_RULES.sh adımı eklendi)
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")"

say()  { printf '\n[TEST_P] %s\n' "$1"; }
fail() { printf '\n[TEST_P] HATA: %s\n' "$1" >&2; exit 1; }

# ── 1. Node.js / conda tespiti ───────────────────────────────────────────────
NPM_CMD="npm"
NPX_CMD="npx"

if command -v node >/dev/null 2>&1; then
  NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$NODE_MAJOR" -ge 20 ] || fail "Node.js $NODE_MAJOR bulundu; en az 20 gerekli."
elif command -v conda >/dev/null 2>&1; then
  if ! conda env list 2>/dev/null | grep -q 'manavgat-butik'; then
    say "conda ortami 'manavgat-butik' olusturuluyor..."
    conda create -y -n manavgat-butik -c conda-forge "nodejs>=22"
  fi
  NPM_CMD="conda run -n manavgat-butik --live-stream npm"
  NPX_CMD="conda run -n manavgat-butik --live-stream npx"
else
  fail "Node.js bulunamadi. nodejs.org (LTS >=22) veya 'conda create -n manavgat-butik nodejs>=22'"
fi

# ── 2. Port temizleme yardımcısı ─────────────────────────────────────────────
kill_port() {
  local port="$1" busy
  busy=$(lsof -ti "tcp:$port" 2>/dev/null || true)
  if [ -n "$busy" ]; then
    say "Port $port temizleniyor (PID: $busy)..."
    kill "$busy" 2>/dev/null || true; sleep 2
    busy=$(lsof -ti "tcp:$port" 2>/dev/null || true)
    if [ -n "$busy" ]; then
      kill -9 "$busy" 2>/dev/null || true; sleep 1
      busy=$(lsof -ti "tcp:$port" 2>/dev/null || true)
      [ -n "$busy" ] && fail "Port $port hala mesgul. Manuel kapatip tekrar deneyin."
    fi
    say "Port $port temizlendi."
  fi
}

# ── 3. npm install (platform-marker'lı) ─────────────────────────────────────
PLATFORM="$(uname -s)-$(uname -m)"
MARKER="node_modules/.install-platform"
if [ -d node_modules ] && [ -f "$MARKER" ] && [ "$(cat "$MARKER")" != "$PLATFORM" ]; then
  say "Farkli platform — node_modules yeniden kuruluyor..."; rm -rf node_modules
fi
if [ ! -d node_modules ] || [ ! -f "$MARKER" ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  say "npm install..."
  $NPM_CMD install
  printf '%s' "$PLATFORM" > "$MARKER"
fi

# ── 4. Taze derleme: .next temizle ───────────────────────────────────────────
say "Bayat derleme cache siliniyor (rm -rf .next)..."
rm -rf .next

# ── 5. TypeScript kontrolu ──────────────────────────────────────────────────
say "tsc --noEmit..."
$NPX_CMD tsc --noEmit && say "TypeScript: TEMIZ" || { say "TypeScript HATA — yukariya bakin"; exit 1; }

# ── 6. ESLint kontrolu ──────────────────────────────────────────────────────
say "eslint . ..."
$NPX_CMD eslint . && say "ESLint: TEMIZ" || { say "ESLint UYARI/HATA — yukariya bakin"; exit 1; }

# ── 6A.12: Prettier bicim kontrolu ──────────────────────────────────────────
say "prettier --check . ..."
$NPX_CMD prettier --check . && say "Prettier: TEMIZ" || { say "Prettier UYARI — 'npm run format' ile duzelt"; exit 1; }

# ── 6B. Kural bekçisi (CHECK_RULES.sh) ──────────────────────────────────────
say "CHECK_RULES.sh (dinamik Tailwind / emoji / sır / preview-fallback)..."
sh CHECK_RULES.sh || { say "Kural ihlali — yukariya bakin"; exit 1; }

# ── 7. Sözlük denetimi (messages-audit) ─────────────────────────────────────
say "messages-audit (TR anahtarlari 4 dilde esit mi?)..."
node scripts/messages-audit.mjs || { say "messages-audit HATA"; exit 1; }

# ── 8. Chromium kurulumu (idempotent) ────────────────────────────────────────
say "playwright install chromium (idempotent)..."
$NPX_CMD playwright install chromium || { say "Chromium yuklenemedi"; exit 1; }

# ── 9. Önizleme env'leri (dosyaya yazilmaz) ─────────────────────────────────
export NEXT_PUBLIC_PREVIEW=1
export NEXT_PUBLIC_SUPABASE_URL="https://preview.invalid"
export NEXT_PUBLIC_SUPABASE_ANON_KEY="preview-anon-key"
export NEXT_PUBLIC_SITE_URL="http://localhost:3100"
export TEST_TARGET="preview"

# ── 10. Port temizle + sunucuyu başlat ───────────────────────────────────────
kill_port 3100
say "Onizleme sunucusu baslatiliyor (port 3100)..."
$NPM_CMD run dev -- -p 3100 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null; exit' EXIT INT TERM

say "Sunucu hazir olana kadar bekleniyor..."
for i in $(seq 1 60); do
  if curl -sf -o /dev/null "http://localhost:3100"; then break; fi
  sleep 1
done
curl -sf -o /dev/null "http://localhost:3100" || fail "Sunucu 60 sn icinde baslamadi."

# ── 11. Playwright testlerini koş ────────────────────────────────────────────
say "Playwright testleri kosturuluyor (TEST_TARGET=preview)..."
$NPX_CMD playwright test --reporter=list; PW_EXIT=$?

# ── 12. Özet rapor ───────────────────────────────────────────────────────────
echo ""
echo "============================================================"
if [ "$PW_EXIT" -eq 0 ]; then
  say "TUM TESTLER YEŞİL — Faz 5.8 kapanış koşulunu karşılıyor."
else
  say "BAZI TESTLER KIRMIZI — detay: test-results/ dizinine bakin."
  say "Bir sonraki adim: hata mesajini CODE_PROGRESS.md'ye yapistir."
fi
echo "============================================================"

kill "$SERVER_PID" 2>/dev/null || true
exit "$PW_EXIT"
