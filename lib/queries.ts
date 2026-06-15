import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import { PREVIEW } from "@/lib/preview/fixtures";
import {
  demoAdminProducts,
  demoAdminProductById,
  demoAdminSiteContent,
} from "@/lib/preview/admin-demo";

// Önizleme modu bayrağı — NEXT_PUBLIC_PREVIEW=1 ise fixture'lara erken dön.
// Erken dönüş createClient/createPublicClient'tan ÖNCE olduğundan Supabase bağlantısı kurulmaz.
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

// Admin: list all site_content rows
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function adminGetAllSiteContent(): Promise<any[]> {
  if (isPreview) return demoAdminSiteContent();
  const sb = await createClient();
  const { data, error } = await sb.from("site_content").select("*").order("key");
  if (error) throw error;
  return data ?? [];
}

// Product detail page (can use cookie client since it's not force-static exported per-slug)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getProductBySlug(slug: string): Promise<any | null> {
  if (isPreview) {
    const p = PREVIEW.products.find((x) => x.slug === slug);
    if (!p) return null;
    const cat = PREVIEW.categories.find((c) => c.id === p.category_id);
    return { ...p, category: cat ?? null };
  }
  const sb = await createClient();
  const { data, error } = await sb
    .from("products")
    .select(`*, category:categories(id,slug,name), product_filter_options(filter_option_id)`)
    .eq("slug", slug)
    .eq("status", "active")
    .single();
  if (error) return null;
  return data;
}

// ── Admin queries (cookie client, runs only in local/Vercel server context) ───

export async function adminGetProducts() {
  if (isPreview) return demoAdminProducts();
  const sb = await createClient();
  const { data, error } = await sb
    .from("products")
    .select(
      `id, slug, name, price, status, sync_status, sync_error, images, shopier_url, created_at,
             category:categories(id,slug,name)`,
    )
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminGetProductById(id: string) {
  if (isPreview) return demoAdminProductById(id);
  const sb = await createClient();
  const { data, error } = await sb
    .from("products")
    .select(`*, category:categories(id,slug,name), product_filter_options(filter_option_id)`)
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}
