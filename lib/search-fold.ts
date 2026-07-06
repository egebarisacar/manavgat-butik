// Arama karşılaştırması için metin katlama: Türkçe kurallı küçük harf +
// aksan/diyakritik ayıklama. Böylece "gomlek" araması "Gömlek"i,
// "hasir" araması "Hasır"ı bulur (ş=s, ç=c, ğ=g, ö=o, ü=u, ı=i, İ=i).
// NFD ayrıştırması birleşik işaretleri (U+0300–U+036F) ayırır; ı'nın
// ayrıştırması olmadığından ayrıca i'ye katlanır.
export function foldSearch(input: string): string {
  return input.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
}
