"use client";

// Kök sayfa: ziyaretçi tarayıcı diline göre locale yönlendirmesi.
// 'use client' + useEffect statik export uyumu için zorunlu. (PLAN B11)
// Faz 16 (16B): sıralama navigator-önce — localStorage tercih → navigator.languages
// → geo-IP API (YEDEK) → en. Yönlendirme window.location.replace ile YAPILIR
// (router.replace DEĞİL): basePath'i router OTOMATİK ekler ama window.location
// EKLEMEZ → burada basePath ELLE eklenir (SKILL "basePath iki yüzlü" tuzağı).
import { useEffect } from "react";
import {
  resolveLocaleFromCountry,
  localeFromLanguages,
  readStoredLocalePref,
  DEFAULT_GEO_LOCALE,
} from "@/lib/geo-locale";

// ipwho.is: no-key, IP loglamayan, AB-dostu (86.2) — yalnız YEDEK (navigator boşsa)
const GEO_API = "https://ipwho.is/?fields=country_code";

function redirectTo(locale: string) {
  // DİKKAT: window.location basePath'i OTOMATİK EKLEMEZ (router.replace'in aksine)
  // → GH Pages alt-yol dağıtımında elle eklenir. `||` fallback — CI boş string
  // geçirir, `??` bunu yakalamaz (AGENTS.md kural 7).
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  // SONDA SLASH YOK: `/${locale}/` GH Pages'te 404 üretiyordu (canlı kanıt 2026-07-09).
  window.location.replace(basePath + "/" + locale);
}

export default function RootPage() {
  useEffect(() => {
    async function resolve() {
      // 1. localStorage kayıtlı switcher tercihi — EN YÜKSEK öncelik
      const pref = readStoredLocalePref();
      if (pref) {
        redirectTo(pref);
        return;
      }

      // 2. navigator.languages — tarayıcının açık dil tercihi (geo-IP'den ÖNCE)
      const navLocale = localeFromLanguages(navigator.languages ?? [navigator.language]);
      if (navLocale) {
        redirectTo(navLocale);
        return;
      }

      // 3. Geo-IP API (YEDEK, 1.5 sn timeout) — navigator hiçbir desteklenen dili
      // işaret etmiyorsa devreye girer.
      try {
        const res = await fetch(GEO_API, { signal: AbortSignal.timeout(1500) });
        if (res.ok) {
          const json = (await res.json()) as { country_code?: string };
          if (json.country_code) {
            redirectTo(resolveLocaleFromCountry(json.country_code));
            return;
          }
        }
      } catch {
        /* timeout ya da ağ hatası → fallback */
      }

      // 4. default en
      redirectTo(DEFAULT_GEO_LOCALE);
    }

    void resolve();
  }, []);

  return null;
}
