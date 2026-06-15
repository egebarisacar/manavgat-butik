#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — TEST.sh  (Gerçek Ortam Test Zinciri)
#
# TEK KOMUTLA uçtan uca test: .env.local kontrolü → npm install →
# rm .next → tsc → eslint → messages-audit → chromium →
# npm run build → npm run start → playwright (TEST_TARGET=real) → rapor
#
# Kullanım: sh TEST.sh
#
# .env.local ZORUNLU — Bölüm 16 kurulumunu tamamlayın.
# Önizleme (Supabase/gerçek key'ler gerekmez) için: sh TEST_P.sh
#
# KURAL (PLAN.md Bölüm 18): Projedeki her güncellemede bu script,
# TEST_P.sh, run.sh, RUN_PREVIEW.sh ve README.md birlikte güncellenir.
# Versiyon: V12 (Faz 6)
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")"

say()  { printf '\n[TEST] %s\n' "$1"; }
fail() { printf '\n[TEST] HATA: %s\n' "$1" >&2; exit 1; }

# ── 1. .env.local kontrolu ──────────────────────────────────────────────────
if [ ! -f .env.local ]; then
  cat >&2 <<'EOF'

[TEST] .env.local bulunamadı.

Gerçek ortam testleri için PLAN.md Bölüm 16 kurulumunu tamamlayın:
  • NEXT_PUBLIC_SUPABASE_URL
  • NEXT_PUBLIC_SUPABASE_ANON_KEY
  • SUPABASE_SERVICE_ROLE_KEY   (yalnız server/seed — asla client'a verilmez)
  • SHOPIER_PAT                  (yalnız server/seed)

Önizleme testi için .env.local gerektirmeyen TEST_P.sh kullanın.
EOF
  exit 1
fi

# ── 2. Node.js / conda tespiti ───────────────────────────────────────────────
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

# ── 3. Port temizleme yardımcısı ─────────────────────────────────────────────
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

# ── 4. npm install (platform-marker'lı) ─────────────────────────────────────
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

# ── 5. Taze derleme: .next temizle ───────────────────────────────────────────
say "Bayat derleme cache siliniyor (rm -rf .next)..."
rm -rf .next

# ── 6. TypeScript kontrolu ──────────────────────────────────────────────────
say "tsc --noEmit..."
$NPX_CMD tsc --noEmit && say "TypeScript: TEMIZ" || { say "TypeScript HATA — yukariya bakin"; exit 1; }

# ── 7. ESLint kontrolu ──────────────────────────────────────────────────────
say "eslint . ..."
$NPX_CMD eslint . && say "ESLint: TEMIZ" || { say "ESLint UYARI/HATA — yukariya bakin"; exit 1; }

# ── 6A.12: Prettier bicim kontrolu ──────────────────────────────────────────
say "prettier --check . ..."
$NPX_CMD prettier --check . && say "Prettier: TEMIZ" || { say "Prettier UYARI — 'npm run format' ile duzelt"; exit 1; }

# ── 8. Sözlük denetimi (messages-audit) ─────────────────────────────────────
say "messages-audit (TR anahtarlari 4 dilde esit mi?)..."
node scripts/messages-audit.mjs || { say "messages-audit HATA"; exit 1; }

# ── 9. Chromium kurulumu (idempotent) ────────────────────────────────────────
say "playwright install chromium (idempotent)..."
$NPX_CMD playwright install chromium || { say "Chromium yuklenemedi"; exit 1; }

# ── 10. Prod derleme (statik export dahil) ───────────────────────────────────
say "npm run build (prod derleme + statik export)..."
$NPM_CMD run build || { say "Build HATA — yukariya bakin"; exit 1; }

# ── 11. TEST_TARGET ve port ──────────────────────────────────────────────────
export TEST_TARGET="real"

# ── 12. Port temizle + prod sunucusunu başlat ────────────────────────────────
kill_port 3000
say "Prod sunucu baslatiliyor (port 3000)..."
$NPM_CMD run start -- -p 3000 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null; exit' EXIT INT TERM

say "Sunucu hazir olana kadar bekleniyor..."
for i in $(seq 1 90); do
  if curl -sf -o /dev/null "http://localhost:3000"; then break; fi
  sleep 1
done
curl -sf -o /dev/null "http://localhost:3000" || fail "Sunucu 90 sn icinde baslamadi."

# ── 13. Statik export smoke: out/ dizini var mi? ─────────────────────────────
say "Statik export kontrolu (out/ dizini)..."
[ -d out ] && [ -f "out/tr/index.html" ] \
  && say "Statik export: OK (out/tr/index.html bulundu)" \
  || say "UYARI: out/tr/index.html bulunamadi — build ciktisini kontrol edin"

# ── 14. Playwright testlerini koş ────────────────────────────────────────────
say "Playwright testleri kosturuluyor (TEST_TARGET=real)..."
$NPX_CMD playwright test --reporter=list; PW_EXIT=$?

# ── 15. Özet rapor ───────────────────────────────────────────────────────────
echo ""
echo "============================================================"
if [ "$PW_EXIT" -eq 0 ]; then
  say "TUM TESTLER YEŞİL — gerçek ortam onaylandı."
else
  say "BAZI TESTLER KIRMIZI — detay: test-results/ dizinine bakin."
  say "Bir sonraki adim: hata mesajini CODE_PROGRESS.md'ye yapistir."
fi
echo "============================================================"

kill "$SERVER_PID" 2>/dev/null || true
exit "$PW_EXIT"
