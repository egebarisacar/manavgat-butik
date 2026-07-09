// Faz 11A — İstemci taraflı coğrafi dil yönlendirmesi.
// GitHub Pages statik → sunucu/edge yok → IP sunucuda okunamaz.
// Çözüm: tarayıcıdan ücretsiz geo-IP API + navigator.language fallback.

export const DEFAULT_GEO_LOCALE = "en";

// Ülke kodu → locale allow-list (bilinmeyen ülke → default en)
const COUNTRY_LOCALE: Record<string, string> = {
  TR: "tr",
  // Almanca konuşulan ülkeler
  DE: "de",
  AT: "de",
  CH: "de",
  LI: "de",
  // Rusça konuşulan ülkeler
  RU: "ru",
  BY: "ru",
  KZ: "ru",
  KG: "ru",
  // Ukraynaca
  UA: "uk",
  // İngilizce konuşulan ülkeler → en
  US: "en",
  GB: "en",
  IE: "en",
  CA: "en",
  AU: "en",
  NZ: "en",
  ZA: "en",
  SG: "en",
  IN: "en",
  PK: "en",
  NG: "en",
  GH: "en",
  KE: "en",
  JM: "en",
};

export const SUPPORTED_LOCALES = new Set(["tr", "en", "de", "ru", "uk"]);

// Faz 16 (16A): switcher'ın kaydettiği açık tercih anahtarı — Header.switchLocale
// ile AutoLocaleRedirect/app/page.tsx arasında paylaşılır. Export edilmiş: Header.tsx
// bu sabiti import eder, ayrı bir string literal yazmaz (senkron kayması riski yok).
export const LOCALE_PREF_KEY = "mb_locale_pref";

export function resolveLocaleFromCountry(countryCode: string): string {
  const locale = COUNTRY_LOCALE[countryCode.toUpperCase()];
  if (locale && SUPPORTED_LOCALES.has(locale)) return locale;
  return DEFAULT_GEO_LOCALE;
}

// Faz 16 (16A): navigator.languages listesinde sırayla ilk DESTEKLENEN primary
// dili döndürür (ör. ["de-AT","en-US"] → "de"); hiçbiri desteklenmiyorsa null
// (karar çağıran tarafın: mevcut sayfada kal).
export function localeFromLanguages(langs: readonly string[]): string | null {
  for (const lang of langs) {
    const primary = lang?.split("-")[0]?.toLowerCase() ?? "";
    if (SUPPORTED_LOCALES.has(primary)) return primary;
  }
  return null;
}

// Faz 16 (16A): localStorage'daki switcher tercihini okur; allow-list dışı
// değer veya erişim hatasında null (geo-locale zincirinde en yüksek öncelik).
export function readStoredLocalePref(): string | null {
  try {
    const pref = localStorage.getItem(LOCALE_PREF_KEY);
    if (pref && SUPPORTED_LOCALES.has(pref)) return pref;
  } catch {
    /* erişim hatası (gizlilik modu vb.) → yok say */
  }
  return null;
}
