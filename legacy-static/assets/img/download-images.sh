#!/usr/bin/env bash
# Manavgat Butik — Gorsel indirme scripti
# Calistirmak icin: chmod +x download-images.sh && ./download-images.sh

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

download() {
  local file="$1"; local url="$2"
  echo "Indiriliyor: $file"
  curl -sL -A "Mozilla/5.0" -o "$file" "$url"
  local size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file" 2>/dev/null || echo 0)
  if [ "$size" -gt 20000 ]; then
    echo "  OK (${size} byte)"
  else
    echo "  HATA: $file indirilemedi veya cok kucuk (${size} byte)"
    rm -f "$file"
  fi
}

download "hero.jpg"          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80"
download "tile-dress.jpg"    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80"
download "tile-accessory.jpg" "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1000&q=80"
download "tile-summer.jpg"   "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80"
download "p1.jpg"            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80"
download "p2.jpg"            "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80"
download "p3.jpg"            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80"
download "p4.jpg"            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80"
download "p5.jpg"            "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=80"
download "p6.jpg"            "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=80"
download "p7.jpg"            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80"
download "editorial.jpg"     "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
download "about.jpg"         "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=2000&q=80"

echo ""
echo "Bitti. assets/img/ klasoru:"
ls -lh *.jpg 2>/dev/null || echo "(hicbir gorsel bulunamadi)"
