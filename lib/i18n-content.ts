export type LocaleContent = Record<string, string>;
export type SupportedLocale = "tr" | "en" | "de" | "ru" | "uk";

/**
 * Extracts the string for the given locale from a jsonb content object.
 * Falls back to Turkish if the locale key is missing.
 */
export function tContent(json: LocaleContent | null | undefined, locale: string): string {
  if (!json) return "";
  return json[locale] ?? json["tr"] ?? "";
}
