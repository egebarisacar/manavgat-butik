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

const SUPPORTED_LOCALES = new Set(["tr", "en", "de", "ru", "uk"]);

export function resolveLocaleFromCountry(countryCode: string): string {
  const locale = COUNTRY_LOCALE[countryCode.toUpperCase()];
  if (locale && SUPPORTED_LOCALES.has(locale)) return locale;
  return DEFAULT_GEO_LOCALE;
}

export function localeFromNavigator(): string {
  if (typeof navigator === "undefined") return DEFAULT_GEO_LOCALE;
  const lang = navigator.language ?? "";
  const primary = lang.split("-")[0]?.toLowerCase() ?? "";
  // navigator.language "de-AT" gibi değerler verebilir → primary "de"
  const countryFromLang: Record<string, string> = {
    tr: "tr",
    de: "de",
    ru: "ru",
    uk: "uk",
    en: "en",
  };
  return countryFromLang[primary] ?? DEFAULT_GEO_LOCALE;
}
