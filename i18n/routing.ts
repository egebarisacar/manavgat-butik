import { defineRouting } from "next-intl/routing";

export type AppLocale = "tr" | "en" | "de" | "ru" | "uk";

export const routing = defineRouting({
  locales: ["tr", "en", "de", "ru", "uk"],
  defaultLocale: "tr",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    // Ürün detay — slug TR üretildiğinden tüm dillerde aynı path kullanılır
    "/urun/[slug]": "/urun/[slug]",
    // Dil-başına farklı path (/en/about, /de/ueber-uns) middleware rewrite'ına
    // dayanır; GH Pages statik sunucuda proxy KOŞMAZ → canlıda 404 üretiyordu
    // (kanıt 2026-07-06: /en/about 404, /en/hakkimizda 200). Tüm dillerde aynı path.
    "/hakkimizda": "/hakkimizda",
  },
});
