import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getStoreSettings, getActiveCategories } from "@/lib/queries";
import { Topbar } from "@/components/store/Topbar";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { PreviewBadge } from "@/components/store/PreviewBadge";
import { WhatsAppButton } from "@/components/store/WhatsAppButton";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";
const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC;
const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

type Locale = (typeof routing.locales)[number];

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) notFound();

  // A2 (K-12 fix): param'dan doğrudan yükle — getMessages() istek bağlamından
  // çözümlüyordu; Next 16 + force-static + middleware→proxy zincirinde param'daki
  // locale ile uyuşmuyordu → tüm dil değişimlerinde TR sözlük geliyordu.
  setRequestLocale(locale);
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const [settings, categories] = await Promise.all([getStoreSettings(), getActiveCategories()]);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {!isPreview && umamiSrc && umamiId && (
        <Script defer src={umamiSrc} data-website-id={umamiId} />
      )}
      <Topbar shopierUrl={settings?.shopier_store_url} />
      <Header locale={locale} shopierUrl={settings?.shopier_store_url} categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer
        shopierUrl={settings?.shopier_store_url}
        whatsappNumber={settings?.whatsapp_number}
        locale={locale}
      />
      {settings?.whatsapp_number && <WhatsAppButton whatsappNumber={settings.whatsapp_number} />}
      {isPreview && <PreviewBadge />}
    </NextIntlClientProvider>
  );
}
