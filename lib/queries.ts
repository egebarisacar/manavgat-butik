import { createPublicClient } from "@/lib/supabase/public";
import { PREVIEW } from "@/lib/preview/fixtures";

// Önizleme modu bayrağı — NEXT_PUBLIC_PREVIEW=1 ise fixture'lara erken dön.
// Erken dönüş createPublicClient'tan ÖNCE olduğundan Supabase bağlantısı kurulmaz.
const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

// ── Satır tipleri (DB jsonb içerikleri Record<string,string> olarak gelir) ──

export type LocaleJson = Record<string, string>;

export interface ProductRow {
  id: string;
  slug: string;
  name: LocaleJson;
  description: LocaleJson;
  price: number;
  currency: string;
  images: string[];
  shopier_url: string | null;
  category_id: string | null;
  created_at: string;
  gender?: string;
  stock_quantity?: number;
  is_featured?: boolean;
  product_filter_options?: Array<{ filter_option_id: string }>;
}

export interface CategoryRow {
  id: string;
  slug: string;
  name: LocaleJson;
  sort_order: number;
  is_active: boolean;
}

export interface FilterRow {
  id: string;
  slug: string;
  name: LocaleJson;
  sort_order: number;
  is_active: boolean;
  filter_options: Array<{ id: string; slug: string; label: LocaleJson; sort_order: number }>;
}

export interface SortOptionRow {
  id: string;
  slug: string;
  label: LocaleJson;
  field: "created_at" | "price";
  direction: "asc" | "desc";
  is_default: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface StoreSettingsRow {
  id: number;
  shopier_store_url: string | null;
  phone: string | null;
  address: string | null;
  instagram_url: string | null;
  whatsapp_number: string | null;
}

// ── Vitrin queries (static-export-safe, anon public client) ──────────────────

// Full select including category_id + created_at for client-side sort/filter.
export async function getAllActiveProducts(): Promise<ProductRow[]> {
  if (isPreview) return [...PREVIEW.products] as unknown as ProductRow[];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("products")
    .select(
      `
      id, slug, name, description, price, currency, images, shopier_url,
      category_id, created_at, gender, stock_quantity,
      product_filter_options(filter_option_id)
    `,
    )
    .eq("status", "active")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as ProductRow[];
}

// Ürün detay sayfaları — statik export'ta generateStaticParams bu listeden üretir.
export async function getAllProductSlugs(): Promise<string[]> {
  if (isPreview) return PREVIEW.products.map((p) => p.slug);
  const sb = createPublicClient();
  const { data, error } = await sb.from("products").select("slug").eq("status", "active");
  if (error) throw error;
  return ((data ?? []) as { slug: string }[]).map((r) => r.slug);
}

export async function getProductBySlug(slug: string): Promise<ProductRow | null> {
  if (isPreview) {
    const p = PREVIEW.products.find((x) => x.slug === slug);
    return p ? ({ ...p } as unknown as ProductRow) : null;
  }
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("products")
    .select(
      `
      id, slug, name, description, price, currency, images, shopier_url,
      category_id, created_at, gender, stock_quantity,
      product_filter_options(filter_option_id)
    `,
    )
    .eq("status", "active")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return (data as unknown as ProductRow) ?? null;
}

// Öne çıkanlar — is_featured kolonu migration 0018 ile gelir. Kolon canlı DB'de
// henüz yoksa sorgu hatası build'i KIRMAZ: boş liste döner, şerit render edilmez.
// (Önizlemede ilk 2 fixture ürünü döner ki şerit test edilebilsin.)
export async function getFeaturedProducts(limit = 4): Promise<ProductRow[]> {
  if (isPreview) return [...PREVIEW.products].slice(0, 2) as unknown as ProductRow[];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("products")
    .select(
      "id, slug, name, description, price, currency, images, shopier_url, category_id, created_at, gender, stock_quantity",
    )
    .eq("status", "active")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) return [];
  return (data ?? []) as unknown as ProductRow[];
}

export async function getActiveCategories(): Promise<CategoryRow[]> {
  if (isPreview) return [...PREVIEW.categories] as unknown as CategoryRow[];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as CategoryRow[];
}

export async function getActiveFilters(): Promise<FilterRow[]> {
  if (isPreview) return [...PREVIEW.filters] as unknown as FilterRow[];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("filters")
    .select("*, filter_options(*)")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as FilterRow[];
}

export async function getActiveSortOptions(): Promise<SortOptionRow[]> {
  if (isPreview) return [...PREVIEW.sortOptions] as unknown as SortOptionRow[];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("sort_options")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as SortOptionRow[];
}

export async function getStoreSettings(): Promise<StoreSettingsRow | null> {
  if (isPreview) return { ...PREVIEW.storeSettings } as StoreSettingsRow;
  const sb = createPublicClient();
  const { data } = await sb.from("store_settings").select("*").eq("id", 1).single();
  return data as StoreSettingsRow | null;
}

// Returns one site_content row or null (falls back gracefully)
export async function getSiteContent(key: string): Promise<SiteContentRow | null> {
  if (isPreview) return (PREVIEW.siteContent?.[key] as SiteContentRow) ?? null;
  const sb = createPublicClient();
  const { data } = await sb.from("site_content").select("*").eq("key", key).maybeSingle();
  return data as SiteContentRow | null;
}

// Theme tokens for Tier 1/2 design editor (Faz 9D + Faz 10)
export type ThemeTokens = {
  colors: Record<string, string>;
  fonts: Record<string, string>;
  spacing: Record<string, string>;
  radius: Record<string, string>;
  typography?: {
    heading_scale?: "sm" | "md" | "lg";
    tracking?: "normal" | "wide" | "widest";
    uppercase_labels?: "true" | "false";
    button_style?: "outline" | "solid" | "ghost";
  };
};

export async function getThemeTokens(): Promise<ThemeTokens | null> {
  if (isPreview) return PREVIEW.theme as ThemeTokens;
  const sb = createPublicClient();
  const { data } = await sb
    .from("theme_tokens")
    .select("colors,fonts,spacing,radius,typography")
    .eq("id", 1)
    .maybeSingle();
  return (data as ThemeTokens | null) ?? null;
}

// ── Layout config (Faz 10A/10B) ─────────────────────────────────────────

export type SectionKey =
  | "hero"
  | "category_tiles"
  | "collection"
  | "editorial"
  | "about_teaser"
  | "map"
  | "footer_cta";

export type ColorRole = "bone" | "linen" | "sand" | "taupe" | "clay" | "charcoal" | "ink";

export interface SectionConfig {
  key: SectionKey;
  variant: string;
  visible: boolean;
  bg: ColorRole;
  fg: ColorRole;
  sort_order: number;
}

export interface LayoutConfig {
  sections: SectionConfig[];
  density: "airy" | "balanced" | "compact";
  grid_cols: 2 | 3 | 4;
  card_style: "bordered" | "borderless" | "overlay";
  // Migration 0018 alanları — eski DB'de kolon yoksa sanitize varsayılana düşer.
  motion: "on" | "off";
  hero_height: "standard" | "tall" | "full";
  card_ratio: "portrait" | "square" | "tall";
}

// Mevcut tasarımın birebir karşılığı — DB'den config gelmezse bu kullanılır.
export const DEFAULT_LAYOUT: LayoutConfig = {
  sections: [
    {
      key: "hero",
      variant: "full_image",
      visible: true,
      bg: "charcoal",
      fg: "bone",
      sort_order: 1,
    },
    {
      key: "category_tiles",
      variant: "image",
      visible: true,
      bg: "linen",
      fg: "ink",
      sort_order: 2,
    },
    { key: "collection", variant: "grid", visible: true, bg: "bone", fg: "ink", sort_order: 3 },
    {
      key: "editorial",
      variant: "text_only",
      visible: true,
      bg: "linen",
      fg: "ink",
      sort_order: 4,
    },
    { key: "about_teaser", variant: "band", visible: false, bg: "linen", fg: "ink", sort_order: 5 },
    { key: "map", variant: "embed", visible: false, bg: "bone", fg: "ink", sort_order: 6 },
    { key: "footer_cta", variant: "shopier", visible: false, bg: "bone", fg: "ink", sort_order: 7 },
  ],
  density: "balanced",
  grid_cols: 3,
  card_style: "bordered",
  motion: "on",
  hero_height: "standard",
  card_ratio: "portrait",
};

// Bölüm başına izinli varyantlar (74.3) — üçüncü katman (vitrin runtime) allow-list.
// Bilinmeyen varyant ilk (varsayılan) varyanta düşer; serbest string asla geçmez.
export const SECTION_VARIANTS: Record<SectionKey, readonly string[]> = {
  hero: ["full_image", "split", "minimal"],
  category_tiles: ["image", "overlay", "text"],
  collection: ["grid", "list"],
  editorial: ["text_only", "image_left", "image_right"],
  about_teaser: ["band", "hidden_inline"],
  map: ["embed", "static"],
  footer_cta: ["shopier", "shopier_whatsapp"],
};

const VALID_SECTION_KEYS = new Set<string>(Object.keys(SECTION_VARIANTS));
const VALID_COLOR_ROLES = new Set<string>([
  "bone",
  "linen",
  "sand",
  "taupe",
  "clay",
  "charcoal",
  "ink",
]);

function sanitizeLayoutConfig(raw: unknown): LayoutConfig {
  if (!raw || typeof raw !== "object") return DEFAULT_LAYOUT;
  const r = raw as Record<string, unknown>;
  const sections: SectionConfig[] = [];
  if (Array.isArray(r.sections)) {
    for (const s of r.sections as unknown[]) {
      if (!s || typeof s !== "object") continue;
      const sec = s as Record<string, unknown>;
      const key = String(sec.key ?? "");
      if (!VALID_SECTION_KEYS.has(key)) continue;
      const allowedVariants = SECTION_VARIANTS[key as SectionKey];
      const variant = allowedVariants.includes(String(sec.variant ?? ""))
        ? String(sec.variant)
        : allowedVariants[0];
      const bg = VALID_COLOR_ROLES.has(String(sec.bg ?? "")) ? (sec.bg as ColorRole) : "bone";
      const fg = VALID_COLOR_ROLES.has(String(sec.fg ?? "")) ? (sec.fg as ColorRole) : "ink";
      sections.push({
        key: key as SectionKey,
        variant,
        visible: sec.visible !== false,
        bg,
        fg,
        sort_order: Number(sec.sort_order ?? 0),
      });
    }
  }
  const density = ["airy", "balanced", "compact"].includes(String(r.density ?? ""))
    ? (r.density as LayoutConfig["density"])
    : "balanced";
  const gridCols = [2, 3, 4].includes(Number(r.grid_cols)) ? (Number(r.grid_cols) as 2 | 3 | 4) : 3;
  const cardStyle = ["bordered", "borderless", "overlay"].includes(String(r.card_style ?? ""))
    ? (r.card_style as LayoutConfig["card_style"])
    : "bordered";
  const motion = ["on", "off"].includes(String(r.motion ?? ""))
    ? (r.motion as LayoutConfig["motion"])
    : "on";
  const heroHeight = ["standard", "tall", "full"].includes(String(r.hero_height ?? ""))
    ? (r.hero_height as LayoutConfig["hero_height"])
    : "standard";
  const cardRatio = ["portrait", "square", "tall"].includes(String(r.card_ratio ?? ""))
    ? (r.card_ratio as LayoutConfig["card_ratio"])
    : "portrait";
  return {
    sections: sections.length ? sections : DEFAULT_LAYOUT.sections,
    density,
    grid_cols: gridCols,
    card_style: cardStyle,
    motion,
    hero_height: heroHeight,
    card_ratio: cardRatio,
  };
}

export async function getLayoutConfig(): Promise<LayoutConfig> {
  if (isPreview) return DEFAULT_LAYOUT;
  try {
    const sb = createPublicClient();
    // select("*"): migration 0018 kolonları eski canlı DB'de henüz yokken açık
    // kolon listesi TÜM satırı düşürürdü (tasarım varsayılana dönerdi);
    // "*" eksik kolonu yok sayar, sanitize varsayılanı doldurur.
    const { data } = await sb.from("layout_config").select("*").eq("id", 1).maybeSingle();
    if (!data) return DEFAULT_LAYOUT;
    return sanitizeLayoutConfig(data);
  } catch {
    return DEFAULT_LAYOUT;
  }
}

// ── Site images (Faz 10A/10B) ─────────────────────────────────────────────

export type SiteImageKey = "hero" | "tile_1" | "tile_2" | "tile_3" | "editorial" | "about";

const VALID_SITE_IMAGE_KEYS = new Set<string>([
  "hero",
  "tile_1",
  "tile_2",
  "tile_3",
  "editorial",
  "about",
]);

export async function getSiteImages(): Promise<Partial<Record<SiteImageKey, string>>> {
  if (isPreview) return {};
  try {
    const sb = createPublicClient();
    const { data } = await sb.from("site_images").select("key,path");
    if (!data) return {};
    const out: Partial<Record<SiteImageKey, string>> = {};
    for (const row of data as { key: string; path: string | null }[]) {
      if (!row.path || !VALID_SITE_IMAGE_KEYS.has(row.key)) continue;
      const { data: urlData } = sb.storage.from("site-assets").getPublicUrl(row.path);
      if (urlData?.publicUrl) out[row.key as SiteImageKey] = urlData.publicUrl;
    }
    return out;
  } catch {
    return {};
  }
}

// Returns a map of key → site_content row for multiple keys
export type SiteContentRow = {
  key: string;
  value: Record<string, string>;
  image_path?: string | null;
  updated_at?: string;
};

export async function getSiteContentBulk(keys: string[]): Promise<Record<string, SiteContentRow>> {
  if (isPreview) {
    const out: Record<string, SiteContentRow> = {};
    for (const k of keys) {
      const row = (PREVIEW.siteContent as Record<string, SiteContentRow>)?.[k];
      if (row) out[k] = row;
    }
    return out;
  }
  const sb = createPublicClient();
  const { data } = await sb.from("site_content").select("*").in("key", keys);
  const out: Record<string, SiteContentRow> = {};
  for (const row of (data ?? []) as SiteContentRow[]) out[row.key] = row;
  return out;
}
