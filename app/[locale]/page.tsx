import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import {
  getAllActiveProducts,
  getActiveCategories,
  getActiveFilters,
  getActiveSortOptions,
  getStoreSettings,
} from "@/lib/queries";
import { tContent } from "@/lib/i18n-content";
import { safeJsonLd } from "@/lib/json-ld";
import { CollectionClient } from "@/components/store/CollectionClient";
import { routing } from "@/i18n/routing";

// Static export compatibility: no searchParams in RSC.
// All data fetched once; CollectionClient handles filtering client-side. (Bölüm 23/2)
export const dynamic = "force-static";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://manavgatbutik.com";

  const langs: Record<string, string> = {};
  for (const l of routing.locales) langs[l] = `${siteUrl}/${l}`;
  langs["x-default"] = `${siteUrl}/tr`;

  return {
    title: t("meta.home.title"),
    description: t("meta.home.description"),
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: langs,
    },
    openGraph: {
      title: t("meta.home.title"),
      description: t("meta.home.description"),
      url: `${siteUrl}/${locale}`,
      siteName: "Manavgat Butik",
      type: "website",
      images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: "Manavgat Butik" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.home.title"),
      description: t("meta.home.description"),
      images: [`${siteUrl}/og.jpg`],
    },
  };
}

export default async function StorefrontPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  const [categories, filters, sortOptions, products, settings] = await Promise.all([
    getActiveCategories(),
    getActiveFilters(),
    getActiveSortOptions(),
    getAllActiveProducts(),
    getStoreSettings(),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://manavgatbutik.com";

  const storeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: "Manavgat Butik",
    url: siteUrl,
    telephone: settings?.phone ?? "",
    address: {
      "@type": "PostalAddress",
      streetAddress: settings?.address ?? "Kumköy Mah.",
      addressLocality: "Manavgat",
      addressRegion: "Antalya",
      addressCountry: "TR",
    },
    openingHours: "Mo-Su 09:00-21:00",
    image: `${siteUrl}/og.jpg`,
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t("shop.title"),
    numberOfItems: products.length,
    itemListElement: products.slice(0, 20).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: tContent(p.name, locale),
        image: p.images[0] ?? `${siteUrl}/og.jpg`,
        offers: {
          "@type": "Offer",
          priceCurrency: p.currency,
          price: String(p.price),
          availability: "https://schema.org/InStock",
          url: p.shopier_url ?? siteUrl,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(storeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(itemListJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-charcoal relative flex h-[80vh] min-h-[520px] items-end overflow-hidden">
        <div className="from-charcoal/20 to-charcoal/80 absolute inset-0 z-10 bg-gradient-to-b" />
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-16">
          <p className="tracking-widest2 text-bone/60 mb-4 text-xs uppercase">
            {t("hero.eyebrow")}
          </p>
          <h1 className="font-display text-bone mb-4 text-5xl leading-none md:text-7xl">
            {t("hero.title")}
          </h1>
          <p className="text-bone/70 max-w-md text-base">{t("hero.sub")}</p>
        </div>
      </section>

      {/* Category tiles */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-3 gap-4">
          {categories.slice(0, 3).map((cat) => (
            <Link
              key={cat.id}
              href={`?category=${cat.slug}#koleksiyon`}
              className="bg-linen group relative flex aspect-[4/5] items-end overflow-hidden p-6"
            >
              <div className="bg-ink/20 group-hover:bg-ink/30 absolute inset-0 transition-colors" />
              <span className="font-display text-bone relative z-10 text-xl">
                {tContent(cat.name, locale)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Collection — client component owns all filter/search/sort state */}
      <section id="koleksiyon" className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="font-display text-ink mb-8 text-3xl">{t("shop.title")}</h2>

        <Suspense>
          <CollectionClient
            locale={locale}
            products={products as Parameters<typeof CollectionClient>[0]["products"]}
            categories={categories}
            filters={filters as Parameters<typeof CollectionClient>[0]["filters"]}
            sortOptions={sortOptions}
          />
        </Suspense>
      </section>

      {/* Editorial band */}
      <section className="bg-linen px-6 py-24 text-center">
        <p className="tracking-widest2 text-taupe mb-6 text-xs uppercase">
          {t("editorial.eyebrow")}
        </p>
        <h2 className="font-display text-ink mx-auto mb-6 max-w-2xl text-4xl leading-snug md:text-5xl">
          {t("editorial.title")}
        </h2>
        <p className="text-charcoal/70 mx-auto mb-10 max-w-lg">{t("editorial.text")}</p>
        <a
          href="#koleksiyon"
          className="text-ink border-ink/40 hover:border-ink inline-flex items-center gap-2 border-b pb-0.5 text-xs tracking-widest uppercase transition-colors"
        >
          {t("editorial.cta")}
        </a>
      </section>
    </>
  );
}
