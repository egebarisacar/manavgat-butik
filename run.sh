#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — RUN SCRIPTI
# Tek komutla siteyi calistirir: ortam kontrolu + paket kurulumu + sunucu.
#
# Kullanim:
#   ./run.sh             gelistirme sunucusu (http://localhost:3000)
#   ./run.sh --prod      production build + start
#   ./run.sh --seed      once seed calistirir (icerik: kategori/filtre/urun/ayar), sonra dev
#   ./run.sh --export    statik export build + yerel onizleme (npx serve out)
#   ./run.sh --check     sunucu acmadan tsc + lint saglik kontrolu
#   ./run.sh --test      onizleme sunucusu acar, Playwright testlerini kosar, kapar
#   ./run.sh --help      yardim
#
# Node.js yoksa conda 'manavgat-butik' ortami otomatik kullanilir/olusturulur.
# conda yoksa: https://nodejs.org (LTS >=22) ya da nvm install 22
#
# KURAL: Projedeki her guncellemede bu script, RUN_PREVIEW.sh ve README.md
# birlikte guncellenir (PLAN.md Bolum 18). Locale eklentisinde proxy.ts
# matcher + generateStaticParams + messages + fixtures da guncellenir.
# Versiyon: V13 (Faz 7)
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")"

MODE="dev"; RUN_SEED=0
for arg in "$@"; do
  case "$arg" in
    --prod)   MODE="prod"   ;;
    --seed)   RUN_SEED=1    ;;
    --export) MODE="export" ;;
    --check)  MODE="check"  ;;
    --test)   MODE="test"   ;;
    --help|-h)
      sed -n '2,18p' "$0" | sed 's/^# \{0,1\}//'
      exit 0 ;;
    *) echo "[run] Bilinmeyen parametre: $arg (--help ile secenekleri gorun)"; exit 1 ;;
  esac
done

say()  { printf '\n[run] %s\n' "$1"; }
fail() { printf '\n[run] HATA: %s\n' "$1" >&2; exit 1; }

# B1: eski sunucuyu temizle — tum portlarda sunucu baslatmadan once cagrilir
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

# ── 1. Node.js / conda kontrolu ─────────────────────────────────────────────
NPM_CMD="npm"
NPX_CMD="npx"

if command -v node >/dev/null 2>&1; then
  NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$NODE_MAJOR" -ge 20 ] || fail "Node.js $NODE_MAJOR bulundu; en az 20 gerekli. 'nvm install --lts' ile guncelleyin."
elif command -v conda >/dev/null 2>&1; then
  # Node.js yok ama conda var — manavgat-butik ortamini kullan / olustur
  if ! conda env list 2>/dev/null | grep -q 'manavgat-butik'; then
    say "conda ortami 'manavgat-butik' bulunamadi. Olusturuluyor (nodejs>=22)..."
    conda create -y -n manavgat-butik -c conda-forge "nodejs>=22"
    say "Ortam olusturuldu."
  fi
  say "conda 'manavgat-butik' ortami kullaniliyor (node/npm sisteme kurulmuyor)."
  NPM_CMD="conda run -n manavgat-butik --live-stream npm"
  NPX_CMD="conda run -n manavgat-butik --live-stream npx"
else
  fail "Node.js bulunamadi. Secenekler:
  1. https://nodejs.org adresinden LTS (>=22) kurun
  2. conda create -y -n manavgat-butik -c conda-forge 'nodejs>=22'  (conda varsa)
  3. nvm install 22 && nvm use 22  (nvm varsa)"
fi

# ── 2. Ortam dosyasi (.env.local) ───────────────────────────────────────────
# --check modunda env dosyasi gerekmez
if [ "$MODE" != "check" ]; then
  if [ ! -f .env.local ]; then
    cp .env.example .env.local
    say ".env.local yoktu; .env.example'dan olusturuldu."
    say "Lutfen .env.local icindeki <...> alanlarini doldurun (README.md > Ilk Kurulum):"
    say "  - NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY (zorunlu)"
    say "  - SUPABASE_SERVICE_ROLE_KEY (seed / icerik yazma icin)"
    exit 1
  fi
  if grep -qE '^(NEXT_PUBLIC_SUPABASE_URL|NEXT_PUBLIC_SUPABASE_ANON_KEY)=.*<' .env.local; then
    fail ".env.local icinde doldurulmamis <...> alanlari var. README.md > Ilk Kurulum bolumune bakin."
  fi
fi

# ── 3. Bagimliliklar ────────────────────────────────────────────────────────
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

# ── 4. Istege bagli: seed ───────────────────────────────────────────────────
if [ "$RUN_SEED" = 1 ]; then
  if grep -qE '^SUPABASE_SERVICE_ROLE_KEY=.*<' .env.local; then
    fail "Seed icin SUPABASE_SERVICE_ROLE_KEY degeri .env.local'da dolu olmali."
  fi
  say "Seed calistiriliyor (icerik: kategori/filtre/urun/ayar)..."
  $NPM_CMD run seed
fi

# ── 5. Sunucu / Build / Check ───────────────────────────────────────────────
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

if [ "$MODE" = "check" ]; then
  say "Saglik kontrolu basliyor (tsc + eslint + prettier + npm audit)..."
  $NPX_CMD tsc --noEmit && say "TypeScript: TEMIZ" || { say "TypeScript HATA — yukariya bakin"; exit 1; }
  # C1: next lint Next 16'da kaldirildi (K-7); eslint dogrudan kullanilir
  $NPX_CMD eslint . && say "ESLint: TEMIZ" || { say "ESLint UYARI/HATA — yukariya bakin"; exit 1; }
  # 6A.11: Prettier bicim kontrolu (duzeltmek icin: npm run format)
  $NPX_CMD prettier --check . && say "Prettier: TEMIZ" || { say "Prettier UYARI — 'npm run format' ile duzelt"; exit 1; }
  # 7C.1: npm audit — uyari-only; transitive/false-positive build'i bloklamasin
  $NPX_CMD npm audit --audit-level=high || say "npm audit: yuksek/kritik acik VAR — yukariya bak (build bloklanmaz)"
  say "Saglik kontrolu tamamlandi."

elif [ "$MODE" = "export" ]; then
  say "Statik export build aliniyor (STATIC_EXPORT=1)..."
  kill_port 5000  # B1
  STATIC_EXPORT=1 $NPM_CMD run build
  say "Cikti: out/  — Yerel onizleme basliyor: http://localhost:5000"
  open_when_ready "http://localhost:5000" 5000
  $NPX_CMD --yes serve out -l 5000

elif [ "$MODE" = "prod" ]; then
  say "Production build aliniyor..."
  kill_port 3000  # B1
  $NPM_CMD run build
  say "Production sunucusu basliyor: http://localhost:3000"
  open_when_ready "http://localhost:3000" 3000
  $NPM_CMD run start

elif [ "$MODE" = "test" ]; then
  say "Playwright test modu: chromium yukleniyor..."
  $NPX_CMD playwright install chromium || { say "Chromium yuklenemedi — yukariya bakin"; exit 1; }
  kill_port 3100  # B1: eski sunucu varsa temizle — K-5 fix
  say "Playwright test modu: onizleme sunucusu baslatiliyor (port 3100)..."
  export NEXT_PUBLIC_PREVIEW=1
  export NEXT_PUBLIC_SUPABASE_URL="https://preview.invalid"
  export NEXT_PUBLIC_SUPABASE_ANON_KEY="preview-anon-key"
  export NEXT_PUBLIC_SITE_URL="http://localhost:3100"

  $NPM_CMD run dev -- -p 3100 &
  SERVER_PID=$!
  # B2: EXIT eklendi — Ctrl+C, normal cikis veya sinyal; port 3100 bosaltilir
  trap 'kill "$SERVER_PID" 2>/dev/null; exit' EXIT INT TERM

  say "Sunucu hazir olana kadar bekleniyor..."
  for _ in $(seq 1 60); do
    if curl -sf -o /dev/null "http://localhost:3100"; then break; fi
    sleep 1
  done

  say "Playwright testleri kosturuluyor..."
  $NPX_CMD playwright test --reporter=list; TEST_EXIT=$?

  # trap EXIT bu noktada SERVER_PID'i zaten kapatacak; burada da guvenli cagri
  kill "$SERVER_PID" 2>/dev/null || true
  say "Sunucu kapatildi."
  exit "$TEST_EXIT"

else
  say "Gelistirme sunucusu basliyor: http://localhost:3000  (durdurmak icin Ctrl+C)"
  kill_port 3000  # B1
  open_when_ready "http://localhost:3000" 3000
  $NPM_CMD run dev
fi
