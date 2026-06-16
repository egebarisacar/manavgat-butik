import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import {
  getStoreSettings,
  getActiveCategories,
  getThemeTokens,
  type ThemeTokens,
} from "@/lib/queries";
import { Topbar } from "@/components/store/Topbar";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { WhatsAppButton } from "@/components/store/WhatsAppButton";

// Bilinen token adları (allow-list) — DB'den gelen anahtar adı CSS değişkeni olur;
// bilinmeyen anahtar yok sayılır (stored-XSS sınırı tamamlayıcı katman).
const COLOR_TOKEN_NAMES = [
  "bone",
  "linen",
  "sand",
  "taupe",
  "clay",
  "charcoal",
  "ink",
  "rust",
] as const;
const FONT_TOKEN_NAMES = ["display", "sans"] as const;

function buildThemeCSS(tokens: ThemeTokens | null): string {
  if (!tokens) return "";
  const vars: string[] = [];
  for (const key of COLOR_TOKEN_NAMES) {
    const val = tokens.colors?.[key];
    // DB'de #rrggbb regex CHECK var; burada ikinci katman doğrulama.
    if (val && /^#[0-9a-fA-F]{6}$/.test(val)) vars.push(`--color-${key}:${val}`);
  }
  for (const key of FONT_TOKEN_NAMES) {
    const val = tokens.fonts?.[key];
    // Yalnız harf+boşluk içeren whitelist değerleri geçer.
    if (val && /^[a-zA-Z\s]+$/.test(val)) vars.push(`--font-${key}-var:${val}`);
  }
  if (!vars.length) return "";
  return `:root{${vars.join(";")}}`;
}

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
  const [settings, categories, tokens] = await Promise.all([
    getStoreSettings(),
    getActiveCategories(),
    getThemeTokens(),
  ]);
  const themeCSS = buildThemeCSS(tokens);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {themeCSS && <style suppressHydrationWarning>{themeCSS}</style>}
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
    </NextIntlClientProvider>
  );
}
