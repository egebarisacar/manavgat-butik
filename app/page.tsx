"use client";

// Kök sayfa: ziyaretçi ülkesine göre locale yönlendirmesi.
// 'use client' + useEffect statik export uyumu için zorunlu. (PLAN B11)
// Çözüm sırası (86.1): localStorage tercih → geo-IP API → navigator.language → en.
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  resolveLocaleFromCountry,
  localeFromNavigator,
  DEFAULT_GEO_LOCALE,
} from "@/lib/geo-locale";

// DİKKAT: router.replace() basePath'i OTOMATİK ekler (Next addBasePath, dedupe
// etmez) — path'e elle basePath eklemek canlıda /repo/repo/tr çift önekiyle 404
// üretiyordu. Bu dosyada yollar daima basePath'siz yazılır.
const LS_KEY = "mb_locale_pref";

// ipwho.is: no-key, IP loglamayan, AB-dostu (86.2)
const GEO_API = "https://ipwho.is/?fields=country_code";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    async function resolve() {
      // 1. localStorage kayıtlı kullanıcı tercihi
      try {
        const pref = localStorage.getItem(LS_KEY);
        if (pref && ["tr", "en", "de", "ru", "uk"].includes(pref)) {
          router.replace(`/${pref}/`);
          return;
        }
      } catch {
        /* localStorage erişim hatası → devam */
      }

      // 2. Geo-IP API (1.5 sn timeout)
      try {
        const res = await fetch(GEO_API, { signal: AbortSignal.timeout(1500) });
        if (res.ok) {
          const json = (await res.json()) as { country_code?: string };
          if (json.country_code) {
            const locale = resolveLocaleFromCountry(json.country_code);
            router.replace(`/${locale}/`);
            return;
          }
        }
      } catch {
        /* timeout ya da ağ hatası → fallback */
      }

      // 3. navigator.language
      const navLocale = localeFromNavigator();
      if (navLocale !== DEFAULT_GEO_LOCALE) {
        router.replace(`/${navLocale}/`);
        return;
      }

      // 4. default en
      router.replace(`/${DEFAULT_GEO_LOCALE}/`);
    }

    void resolve();
  }, [router]);

  return null;
}
