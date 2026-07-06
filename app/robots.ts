import type { MetadataRoute } from "next";

// Statik export uyumu: robots.txt route handler'ı her zaman statik üretilmeli.
export const dynamic = "force-static";

// ||: CI'da değişken boş string gelirse de varsayılana düşsün (?? düşmez)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
