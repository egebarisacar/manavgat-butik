import { defineRouting } from "next-intl/routing";

export type AppLocale = "tr" | "en" | "de" | "ru" | "uk";

export const routing = defineRouting({
  locales: ["tr", "en", "de", "ru", "uk"],
  defaultLocale: "tr",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/hakkimizda": {
      tr: "/hakkimizda",
      en: "/about",
      de: "/ueber-uns",
      ru: "/o-nas",
      uk: "/pro-nas",
    },
  },
});
