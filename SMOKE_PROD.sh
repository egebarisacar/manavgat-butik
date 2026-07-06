#!/usr/bin/env bash
# ============================================================================
# MANAVGAT BUTIK — SMOKE_PROD.sh  (Deploy Sonrası Canlı Doğrulama)
#
# Kullanım: sh SMOKE_PROD.sh [BASE_URL]
#   Varsayılan BASE_URL: https://egebarisacar.github.io/manavgat-butik
#   Özel domain'e geçince: sh SMOKE_PROD.sh https://manavgatbutik.com
#
# Ne yapar: canlı siteye HTTP istekleri atar; sayfaların yüklendiğini,
# sitemap/robots'un üretildiğini, hreflang + JSON-LD'nin bastığını ve
# sitemap'teki ilk ürün detay sayfasının açıldığını doğrular.
# Node/npm GEREKMEZ — yalnız curl. Her deploy'dan sonra koşulabilir.
# ============================================================================
set -uo pipefail

BASE="${1:-https://egebarisacar.github.io/manavgat-butik}"
fail=0

say() { printf '[SMOKE] %s\n' "$1"; }

chk() { # $1=url  $2=aranan-metin(opsiyonel)
  local url="$1" want="${2:-}" body
  if ! body=$(curl -fsSL --max-time 20 "$url" 2>/dev/null); then
    say "HATA: $url erisilemedi"
    fail=1
    return
  fi
  if [ -n "$want" ] && ! printf '%s' "$body" | grep -qi -- "$want"; then
    say "HATA: $url yanitinda '$want' bulunamadi"
    fail=1
    return
  fi
  say "OK: $url${want:+ (icerik: $want)}"
}

say "Hedef: $BASE"

# Ana sayfalar (5 dil örneklemi) + hakkimizda
# DİKKAT: URL'lerde sondaki "/" YOK — statik export tr.html üretir; GH Pages
# /tr'yi tr.html'e eşler ama /tr/ için tr/index.html arar ve 404 döner
# (2026-07-06 canlı kanıtı: /tr 200, /tr/ 404).
chk "$BASE/tr" "<h1"
chk "$BASE/en" "<h1"
chk "$BASE/ru" "<h1"
chk "$BASE/tr/hakkimizda" "<h1"

# SEO yüzeyi
chk "$BASE/sitemap.xml" "<urlset"
chk "$BASE/robots.txt" "sitemap"
chk "$BASE/tr" "hreflang"
chk "$BASE/tr" "application/ld+json"

# Sitemap'ten ilk ürün detayını bul ve doğrula (ürün sayfaları bu sürümle geldi)
PROD_URL=$(curl -fsSL --max-time 20 "$BASE/sitemap.xml" 2>/dev/null | grep -o "$BASE/tr/urun/[^<]*" | head -1 || true)
if [ -n "$PROD_URL" ]; then
  chk "$PROD_URL" "application/ld+json"
  chk "$PROD_URL" '"@type":"Product"'
else
  say "NOT: sitemap'te ürün URL'si yok — ürün detay sürümü henüz deploy edilmemiş olabilir."
fi

echo "============================================================"
if [ "$fail" -eq 0 ]; then
  say "TÜM CANLI KONTROLLER YEŞİL"
  exit 0
else
  say "KIRMIZI — yukarıdaki hataları inceleyin (deploy logu + Supabase durumu)."
  exit 1
fi
