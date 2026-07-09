import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import {
  getStoreSettings,
  getActiveCategories,
  getThemeTokens,
  getLayoutConfig,
  getSiteContent,
  type ThemeTokens,
  type LayoutConfig,
} from "@/lib/queries";
import { tContent } from "@/lib/i18n-content";
import { Topbar } from "@/components/store/Topbar";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { WhatsAppButton } from "@/components/store/WhatsAppButton";
import { MotionProvider } from "@/components/store/MotionProvider";
import { AutoLocaleRedirect } from "@/components/store/AutoLocaleRedirect";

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

// Tipografi allow-list'leri (DB CHECK ile aynı; vitrin üçüncü katman).
// Varsayılan değerler (md / wide / uppercase / balanced) mevcut tasarımın birebir
// karşılığıdır — bölüm bileşenlerindeki var() fallback'leri de aynı değerleri taşır.
const HEADING_SCALE_MAP: Record<string, string> = {
  sm: "0.85",
  md: "1",
  lg: "1.15",
};
const TRACKING_MAP: Record<string, string> = {
  normal: "0.05em",
  wide: "0.1em",
  widest: "0.25em",
};
const DENSITY_SCALE_MAP: Record<string, string> = {
  airy: "1.35",
  balanced: "1",
  compact: "0.65",
};
// Font adı: harf ile başlar; harf/boşluk/tire (generic aileler: sans-serif, serif) — 10D.3
const FONT_NAME_RE = /^[a-zA-Z][a-zA-Z\s-]*$/;

// Migration 0018 tasarım kontrolleri — allow-list eşlemeleri.
// Varsayılanlar (standard 80vh / portrait 3/4) mevcut tasarımın birebir karşılığı;
// bileşenlerdeki var() fallback'leri aynı değerleri taşır (regresyon yok).
const HERO_HEIGHT_MAP: Record<string, string> = {
  standard: "80vh",
  tall: "92vh",
  full: "100svh",
};
const CARD_RATIO_MAP: Record<string, string> = {
  portrait: "3/4",
  square: "1/1",
  tall: "2/3",
};

function buildThemeCSS(tokens: ThemeTokens | null, layout: LayoutConfig): string {
  const vars: string[] = [];
  if (tokens) {
    for (const key of COLOR_TOKEN_NAMES) {
      const val = tokens.colors?.[key];
      if (val && /^#[0-9a-fA-F]{6}$/.test(val)) vars.push(`--color-${key}:${val}`);
    }
    for (const key of FONT_TOKEN_NAMES) {
      const val = tokens.fonts?.[key];
      if (val && FONT_NAME_RE.test(val)) vars.push(`--font-${key}-var:${val}`);
    }
    // Tipografi (üçüncü katman allow-list doğrulaması)
    const typo = tokens.typography;
    if (typo) {
      if (typo.heading_scale && HEADING_SCALE_MAP[typo.heading_scale]) {
        vars.push(`--hs:${HEADING_SCALE_MAP[typo.heading_scale]}`);
      }
      if (typo.tracking && TRACKING_MAP[typo.tracking]) {
        vars.push(`--tracking-theme:${TRACKING_MAP[typo.tracking]}`);
      }
      if (typo.uppercase_labels === "false") {
        vars.push(`--label-transform:none`);
      }
    }
  }
  // Düzen kontrolleri (layout_config; sanitize allow-list'ten geçmiş değerler)
  if (DENSITY_SCALE_MAP[layout.density]) {
    vars.push(`--density-scale:${DENSITY_SCALE_MAP[layout.density]}`);
  }
  if (HERO_HEIGHT_MAP[layout.hero_height]) {
    vars.push(`--hero-h:${HERO_HEIGHT_MAP[layout.hero_height]}`);
  }
  if (CARD_RATIO_MAP[layout.card_ratio]) {
    vars.push(`--card-ratio:${CARD_RATIO_MAP[layout.card_ratio]}`);
  }
  let css = vars.length ? `:root{${vars.join(";")}}` : "";
  // Animasyon kapalı → hero zoom'u durdur (framer tarafını MotionProvider kısar)
  if (layout.motion === "off") {
    css += `.hero-media{animation:none !important}`;
  }
  return css;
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
  const [settings, categories, tokens, layoutConfig, announcement] = await Promise.all([
    getStoreSettings(),
    getActiveCategories(),
    getThemeTokens(),
    getLayoutConfig(),
    getSiteContent("announcement"),
  ]);
  const themeCSS = buildThemeCSS(tokens, layoutConfig);
  // Duyuru çubuğu metni: Studio "İçerik" sekmesindeki announcement anahtarı.
  // Boş/tanımsızsa Topbar sözlükteki varsayılan metne düşer (React text olarak
  // render edilir — kaçışlanır, HTML enjekte edilemez).
  const announcementText = tContent(announcement?.value, locale).trim();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AutoLocaleRedirect currentLocale={locale} />
      {themeCSS && <style suppressHydrationWarning>{themeCSS}</style>}
      {!isPreview && umamiSrc && umamiId && (
        <Script defer src={umamiSrc} data-website-id={umamiId} />
      )}
      <MotionProvider reduced={layoutConfig.motion === "off"}>
        <Topbar
          shopierUrl={settings?.shopier_store_url}
          announcement={announcementText || undefined}
        />
        <Header locale={locale} shopierUrl={settings?.shopier_store_url} categories={categories} />
        <main className="flex-1">{children}</main>
        <Footer
          shopierUrl={settings?.shopier_store_url}
          whatsappNumber={settings?.whatsapp_number}
          locale={locale}
        />
        {settings?.whatsapp_number && <WhatsAppButton whatsappNumber={settings.whatsapp_number} />}
      </MotionProvider>
    </NextIntlClientProvider>
  );
}
