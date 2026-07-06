import { Fragment } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  getAllActiveProducts,
  getActiveCategories,
  getActiveFilters,
  getActiveSortOptions,
  getFeaturedProducts,
  getStoreSettings,
  getLayoutConfig,
  getSiteImages,
  getThemeTokens,
  type SectionKey,
} from "@/lib/queries";
import { tContent } from "@/lib/i18n-content";
import { safeJsonLd } from "@/lib/json-ld";
import { routing } from "@/i18n/routing";
import { Hero } from "@/components/store/sections/Hero";
import { CategoryTiles } from "@/components/store/sections/CategoryTiles";
import { CollectionSection } from "@/components/store/sections/CollectionSection";
import { EditorialBand } from "@/components/store/sections/EditorialBand";
import { AboutTeaser } from "@/components/store/sections/AboutTeaser";
import { MapBand } from "@/components/store/sections/MapBand";
import { FooterCta } from "@/components/store/sections/FooterCta";
import { FeaturedStrip } from "@/components/store/sections/FeaturedStrip";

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
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";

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

  const [
    categories,
    filters,
    sortOptions,
    products,
    settings,
    layoutConfig,
    siteImages,
    tokens,
    featured,
  ] = await Promise.all([
    getActiveCategories(),
    getActiveFilters(),
    getActiveSortOptions(),
    getAllActiveProducts(),
    getStoreSettings(),
    getLayoutConfig(),
    getSiteImages(),
    getThemeTokens(),
    getFeaturedProducts(),
  ]);

  const buttonStyle = tokens?.typography?.button_style ?? "outline";

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";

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

  // Bölümleri sırala + görünmezleri atla; bilinmeyen key → atla (74.2/#2)
  const sorted = [...layoutConfig.sections]
    .sort((a, b) => a.sort_order - b.sort_order)
    .filter((s) => s.visible);

  const tileImages = {
    tile_1: siteImages.tile_1,
    tile_2: siteImages.tile_2,
    tile_3: siteImages.tile_3,
  } as Record<string, string | undefined>;

  type SectionRenderer = (
    key: SectionKey,
    variant: string,
    bg: Parameters<typeof Hero>["0"]["bg"],
    fg: Parameters<typeof Hero>["0"]["fg"],
  ) => React.ReactNode;

  const SECTION_MAP: Partial<Record<SectionKey, SectionRenderer>> = {
    hero: (_k, variant, bg, fg) => (
      <Hero
        key="hero"
        variant={variant}
        bg={bg}
        fg={fg}
        imageUrl={siteImages.hero}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        sub={t("hero.sub")}
      />
    ),
    category_tiles: (_k, variant, bg, fg) => (
      <CategoryTiles
        key="category_tiles"
        variant={variant}
        bg={bg}
        fg={fg}
        categories={categories}
        locale={locale}
        tileImages={tileImages as Record<string, string>}
      />
    ),
    collection: (_k, _variant, bg, fg) => (
      <CollectionSection
        key="collection"
        bg={bg}
        fg={fg}
        locale={locale}
        products={products}
        categories={categories}
        filters={filters}
        sortOptions={sortOptions}
        title={t("shop.title")}
        gridCols={layoutConfig.grid_cols}
        cardStyle={layoutConfig.card_style}
        buttonStyle={buttonStyle}
        whatsappNumber={settings?.whatsapp_number}
      />
    ),
    editorial: (_k, variant, bg, fg) => (
      <EditorialBand
        key="editorial"
        variant={variant}
        bg={bg}
        fg={fg}
        imageUrl={siteImages.editorial}
        eyebrow={t("editorial.eyebrow")}
        title={t("editorial.title")}
        text={t("editorial.text")}
        cta={t("editorial.cta")}
      />
    ),
    about_teaser: (_k, variant, bg, fg) => (
      <AboutTeaser
        key="about_teaser"
        variant={variant}
        bg={bg}
        fg={fg}
        imageUrl={siteImages.about}
        locale={locale}
        title={t("about.title")}
        cta={t("about.more")}
      />
    ),
    map: (_k, variant, bg, fg) => (
      <MapBand
        key="map"
        variant={variant}
        bg={bg}
        fg={fg}
        address={settings?.address}
        title={t("map.title")}
      />
    ),
    footer_cta: (_k, variant, bg, fg) => (
      <FooterCta
        key="footer_cta"
        variant={variant}
        bg={bg}
        fg={fg}
        shopierUrl={settings?.shopier_store_url}
        whatsappNumber={settings?.whatsapp_number}
        ctaLabel={t("shop.cta")}
        buttonStyle={buttonStyle}
      />
    ),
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
      {sorted.map((sec) => {
        const renderer = SECTION_MAP[sec.key];
        if (!renderer) return null;
        const node = renderer(sec.key, sec.variant, sec.bg, sec.fg);
        // Öne çıkanlar şeridi koleksiyonun hemen üstünde (yalnız işaretli ürün varsa)
        if (sec.key === "collection" && featured.length > 0) {
          return (
            <Fragment key="featured-collection">
              <FeaturedStrip
                eyebrow={t("featured.eyebrow")}
                title={t("featured.title")}
                locale={locale}
                products={featured}
                whatsappNumber={settings?.whatsapp_number}
                cardStyle={layoutConfig.card_style}
                buttonStyle={buttonStyle}
              />
              {node}
            </Fragment>
          );
        }
        return node;
      })}
    </>
  );
}
