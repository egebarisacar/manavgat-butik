import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllProductSlugs } from "@/lib/queries";

// Statik export uyumu: sitemap.xml route handler'ı her zaman statik üretilmeli.
export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";
const locales = routing.locales;

// Pages available in all locales
const pages: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/hakkimizda", priority: 0.8, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    // Build alternates for this page across all locales
    const alternates: Record<string, string> = {};
    for (const locale of locales) {
      alternates[locale] = `${siteUrl}/${locale}${page.path}`;
    }
    alternates["x-default"] = `${siteUrl}/tr${page.path}`;

    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}${page.path}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: locale === "tr" ? page.priority : page.priority - 0.1,
        alternates: { languages: alternates },
      });
    }
  }

  // Ürün detay sayfaları (build anında; hata sitemap'i düşürmesin — temel
  // sayfalar her koşulda listelenir)
  let slugs: string[] = [];
  try {
    slugs = await getAllProductSlugs();
  } catch {
    slugs = [];
  }
  for (const slug of slugs) {
    const alternates: Record<string, string> = {};
    for (const locale of locales) {
      alternates[locale] = `${siteUrl}/${locale}/urun/${slug}`;
    }
    alternates["x-default"] = `${siteUrl}/tr/urun/${slug}`;

    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/urun/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
        alternates: { languages: alternates },
      });
    }
  }

  return entries;
}
