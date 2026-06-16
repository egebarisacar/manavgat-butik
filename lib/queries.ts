import { createPublicClient } from "@/lib/supabase/public";
import { PREVIEW } from "@/lib/preview/fixtures";

// Önizleme modu bayrağı — NEXT_PUBLIC_PREVIEW=1 ise fixture'lara erken dön.
// Erken dönüş createPublicClient'tan ÖNCE olduğundan Supabase bağlantısı kurulmaz.
const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

// ── Vitrin queries (static-export-safe, anon public client) ──────────────────

// Full select including category_id + created_at for client-side sort/filter.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getAllActiveProducts(): Promise<any[]> {
  if (isPreview) return [...PREVIEW.products];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("products")
    .select(
      `
      id, slug, name, description, price, currency, images, shopier_url,
      category_id, created_at, gender,
      product_filter_options(filter_option_id)
    `,
    )
    .eq("status", "active")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getActiveCategories(): Promise<any[]> {
  if (isPreview) return [...PREVIEW.categories];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getActiveFilters(): Promise<any[]> {
  if (isPreview) return [...PREVIEW.filters];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("filters")
    .select("*, filter_options(*)")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getActiveSortOptions(): Promise<any[]> {
  if (isPreview) return [...PREVIEW.sortOptions];
  const sb = createPublicClient();
  const { data, error } = await sb
    .from("sort_options")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getStoreSettings(): Promise<any> {
  if (isPreview) return { ...PREVIEW.storeSettings };
  const sb = createPublicClient();
  const { data } = await sb.from("store_settings").select("*").eq("id", 1).single();
  return data;
}

// Returns one site_content row or null (falls back gracefully)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getSiteContent(key: string): Promise<any | null> {
  if (isPreview) return PREVIEW.siteContent?.[key] ?? null;
  const sb = createPublicClient();
  const { data } = await sb.from("site_content").select("*").eq("key", key).maybeSingle();
  return data;
}

// Theme tokens for Tier 1/2 design editor (Faz 9D)
export type ThemeTokens = {
  colors: Record<string, string>;
  fonts: Record<string, string>;
  spacing: Record<string, string>;
  radius: Record<string, string>;
};

export async function getThemeTokens(): Promise<ThemeTokens | null> {
  if (isPreview) return PREVIEW.theme as ThemeTokens;
  const sb = createPublicClient();
  const { data } = await sb
    .from("theme_tokens")
    .select("colors,fonts,spacing,radius")
    .eq("id", 1)
    .maybeSingle();
  return (data as ThemeTokens | null) ?? null;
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
