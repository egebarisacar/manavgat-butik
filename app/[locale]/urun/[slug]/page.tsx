import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import {
  getAllActiveProducts,
  getAllProductSlugs,
  getProductBySlug,
  getActiveCategories,
  getActiveFilters,
  getStoreSettings,
  getLayoutConfig,
  getThemeTokens,
} from "@/lib/queries";
import { tContent } from "@/lib/i18n-content";
import { safeJsonLd } from "@/lib/json-ld";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ProductGallery } from "@/components/store/ProductGallery";
import { ProductCard } from "@/components/store/ProductCard";

// Statik export: tüm ürün sayfaları build'de üretilir; liste dışı slug → 404.
export const dynamic = "force-static";
export const dynamicParams = false;

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const name = tContent(product.name, locale);
  const description = tContent(product.description, locale).slice(0, 160);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";

  const langs: Record<string, string> = {};
  for (const l of routing.locales) langs[l] = `${siteUrl}/${l}/urun/${slug}`;
  langs["x-default"] = `${siteUrl}/tr/urun/${slug}`;

  return {
    title: `${name} — Manavgat Butik`,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/urun/${slug}`,
      languages: langs,
    },
    openGraph: {
      title: `${name} — Manavgat Butik`,
      description,
      url: `${siteUrl}/${locale}/urun/${slug}`,
      siteName: "Manavgat Butik",
      type: "website",
      images: [{ url: product.images[0] ?? `${siteUrl}/og.jpg`, alt: name }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale });

  const [product, categories, filters, settings, allProducts, layout, tokens] = await Promise.all([
    getProductBySlug(slug),
    getActiveCategories(),
    getActiveFilters(),
    getStoreSettings(),
    getAllActiveProducts(),
    getLayoutConfig(),
    getThemeTokens(),
  ]);

  if (!product) notFound();

  const name = tContent(product.name, locale);
  const description = tContent(product.description, locale);
  const priceLabel = product.price.toLocaleString("tr-TR", {
    style: "currency",
    currency: product.currency,
  });
  const soldOut = product.stock_quantity === 0;
  const category = categories.find((c) => c.id === product.category_id);
  const buttonStyle = tokens?.typography?.button_style ?? "outline";

  // Ürünün atanmış filtre seçenekleri (Renk: Bej / Beden: M, L ...)
  const assignedIds = new Set(
    (product.product_filter_options ?? []).map((pfo) => pfo.filter_option_id),
  );
  const optionGroups = filters
    .map((f) => ({
      filter: f,
      options: f.filter_options
        .filter((o) => assignedIds.has(o.id))
        .sort((a, b) => a.sort_order - b.sort_order),
    }))
    .filter((g) => g.options.length > 0);

  // Benzer parçalar: aynı kategori, kendisi hariç, en yeni 4
  const related = allProducts.filter(
    (p) => p.id !== product.id && p.category_id != null && p.category_id === product.category_id,
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";
  const productUrl = `${siteUrl}/${locale}/urun/${product.slug}`;
  const waHref = settings?.whatsapp_number
    ? `https://wa.me/${String(settings.whatsapp_number).replace(/\D/g, "")}?text=${encodeURIComponent(
        t("product.whatsappText", { name, url: productUrl }),
      )}`
    : null;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: product.images,
    sku: product.slug,
    brand: { "@type": "Brand", name: "Manavgat Butik" },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: String(product.price),
      availability: soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      url: product.shopier_url ?? productUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(productJsonLd) }}
      />

      <section className="mx-auto max-w-7xl px-6 pt-10 pb-20">
        <Link
          href="/"
          className="text-taupe hover:text-clay inline-flex items-center gap-2 text-xs tracking-widest uppercase transition-colors"
        >
          <ArrowLeft size={13} />
          {t("product.back")}
        </Link>

        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <ProductGallery
            images={product.images}
            alt={name}
            labels={{
              zoom: t("gallery.zoom"),
              close: t("gallery.close"),
              prev: t("gallery.prev"),
              next: t("gallery.next"),
              noImage: t("product.noImage"),
            }}
          />

          <div className="flex flex-col">
            {category && (
              <Link
                href={{ pathname: "/", query: { category: category.slug } }}
                className="text-taupe hover:text-clay text-xs tracking-widest uppercase transition-colors"
              >
                {tContent(category.name, locale)}
              </Link>
            )}
            <h1 className="font-display text-ink mt-2 text-3xl md:text-4xl">{name}</h1>
            <p className="text-taupe mt-3 text-lg">{priceLabel}</p>
            {soldOut && (
              <p className="text-clay mt-2 text-xs tracking-widest uppercase">
                {t("product.soldOut")}
              </p>
            )}
            {description && (
              <p className="text-charcoal/80 mt-6 max-w-md leading-relaxed">{description}</p>
            )}

            {optionGroups.map((g) => (
              <div className="mt-6" key={g.filter.id}>
                <p className="text-taupe mb-2 text-xs tracking-widest uppercase">
                  {tContent(g.filter.name, locale)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.options.map((o) => (
                    <span key={o.id} className="border-sand text-charcoal border px-3 py-1 text-xs">
                      {tContent(o.label, locale)}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-10 flex flex-wrap gap-3">
              {product.shopier_url && !soldOut && (
                <a
                  href={product.shopier_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event={`satin-al-tiklama-${product.slug}`}
                  className="bg-ink text-bone hover:bg-charcoal inline-flex items-center gap-2 px-8 py-3 text-xs tracking-widest uppercase transition-colors"
                >
                  {t("product.buy")}
                  <ArrowUpRight size={13} />
                </a>
              )}
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event={`whatsapp-urun-${product.slug}`}
                  className="border-charcoal/25 text-charcoal hover:bg-ink hover:text-bone hover:border-ink inline-flex items-center gap-2 border px-8 py-3 text-xs tracking-widest uppercase transition-colors"
                >
                  <MessageCircle size={13} />
                  {t("product.ask")}
                </a>
              )}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="border-sand/40 mt-20 border-t pt-12">
            <h2 className="font-display text-ink text-2xl">{t("product.related")}</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
              {related.slice(0, 4).map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p as Parameters<typeof ProductCard>[0]["product"]}
                  locale={locale}
                  index={i}
                  cardStyle={layout.card_style}
                  buttonStyle={buttonStyle}
                  whatsappNumber={settings?.whatsapp_number}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
