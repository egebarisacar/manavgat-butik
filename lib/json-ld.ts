// JSON-LD'yi <script> icine guvenle basmak icin kacis yardimcisi.
// JSON.stringify; `<`, `>`, `&`, U+2028 ve U+2029'u kacirmaz -> owner-girisli
// icerik (urun adi, adres) `</script>` ile etiketten kacip XSS'e yol acabilir.
// Asagidaki kacislar gecerli JSON uretir ve breakout'u engeller.
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
