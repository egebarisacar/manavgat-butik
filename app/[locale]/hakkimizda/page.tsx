import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getStoreSettings } from "@/lib/queries";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { safeJsonLd } from "@/lib/json-ld";

export const dynamic = "force-static";

interface Props {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://manavgatbutik.com";

  const langs: Record<string, string> = {};
  for (const l of routing.locales) langs[l] = `${siteUrl}/${l}/hakkimizda`;
  langs["x-default"] = `${siteUrl}/tr/hakkimizda`;

  return {
    title: t("meta.about.title"),
    description: t("meta.about.description"),
    alternates: {
      canonical: `${siteUrl}/${locale}/hakkimizda`,
      languages: langs,
    },
    openGraph: {
      title: t("meta.about.title"),
      description: t("meta.about.description"),
      url: `${siteUrl}/${locale}/hakkimizda`,
      siteName: "Manavgat Butik",
      type: "website",
      images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: "Manavgat Butik" }],
    },
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const settings = await getStoreSettings();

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(storeJsonLd) }}
      />

      {/* Banner */}
      <section className="bg-charcoal flex h-64 items-center px-6">
        <div className="mx-auto w-full max-w-7xl">
          <p className="tracking-widest2 text-bone/50 mb-3 text-xs uppercase">
            {t("about.eyebrow")}
          </p>
          <h1 className="font-display text-bone text-5xl">{t("about.title")}</h1>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-xl">
          <p className="text-charcoal/80 text-lg leading-relaxed">{t("about.intro")}</p>
        </div>
      </section>

      {/* Info + Map band */}
      <section id="iletisim" className="bg-linen scroll-mt-24 py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:grid-cols-2">
          {/* Info */}
          <div>
            <p className="tracking-widest2 text-taupe mb-6 text-xs uppercase">{t("about.visit")}</p>
            <address className="text-charcoal/80 mb-8 leading-relaxed not-italic">
              {settings?.address ?? t("about.address")}
              {settings?.phone && (
                <>
                  <br />
                  {settings.phone}
                </>
              )}
            </address>
            <div className="flex flex-wrap gap-3">
              {settings?.shopier_store_url && (
                <a
                  href={settings.shopier_store_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-charcoal/25 text-charcoal hover:bg-ink hover:text-bone hover:border-ink inline-flex items-center gap-2 border px-6 py-2.5 text-xs tracking-widest uppercase transition-colors"
                >
                  <ShoppingBag size={13} />
                  {t("shop.cta")}
                </a>
              )}
              {settings?.whatsapp_number && (
                <a
                  href={`https://wa.me/${String(settings.whatsapp_number).replace(/\D/g, "")}?text=${encodeURIComponent(t("whatsapp.preset"))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="whatsapp-tiklama"
                  className="border-charcoal/25 text-charcoal hover:bg-ink hover:text-bone hover:border-ink inline-flex items-center gap-2 border px-6 py-2.5 text-xs tracking-widest uppercase transition-colors"
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-sand map-frame aspect-[4/3]">
            <iframe
              src="https://www.google.com/maps?q=Kumk%C3%B6y%2C+Manavgat%2C+Antalya&z=14&output=embed"
              className="map-frame h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Konum"
            />
          </div>
        </div>
      </section>

      {/* Yasal Bilgilendirme block */}
      <section className="border-sand/40 mx-auto max-w-7xl border-t px-6 py-16">
        <p className="tracking-widest2 text-taupe mb-4 text-xs uppercase">{t("about.legalNote")}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {(["kvkk", "gizlilik", "kullanim", "satis"] as const).map((key) => (
            <Link
              key={key}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              href={`/yasal#${key}` as any}
              locale={locale as AppLocale}
              className="text-taupe hover:text-clay border-sand/40 border-b pb-0.5 text-sm transition-colors"
            >
              {t(`legal.${key}`)}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
