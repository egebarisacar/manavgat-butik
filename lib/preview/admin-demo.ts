/**
 * lib/preview/admin-demo.ts
 * Preview admin demo katmanı — module-level in-memory store.
 * Yalnız NEXT_PUBLIC_PREVIEW=1 ortamında kullanılır.
 * Sunucu yeniden başlatılınca sıfırlanır; sekme kapanınca sessionStorage da sıfırlanır.
 */
import { products, categories, filters, sortOptions, storeSettings, siteContent } from "./fixtures";

// ── Derin kopya (fixture değerlerini mutasyondan koruma) ──────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

function deepCopy<T>(val: T): T {
  return JSON.parse(JSON.stringify(val));
}

// Module-level mutable store
export const demoStore = {
  products: deepCopy(Array.from(products)) as Row[],
  categories: deepCopy(Array.from(categories)) as Row[],
  filters: deepCopy(Array.from(filters)) as Row[],
  sortOptions: deepCopy(Array.from(sortOptions)) as Row[],
  storeSettings: deepCopy(storeSettings) as Row,
  siteContent: deepCopy(Object.values(siteContent)) as Row[],
  users: [
    {
      id: "demo-owner-id",
      email: "owner@demo.preview",
      role: "owner",
      full_name: "Demo Owner",
      created_at: "2026-01-01T00:00:00Z",
    },
    {
      id: "demo-admin-id",
      email: "admin@demo.preview",
      role: "admin",
      full_name: "Demo Admin",
      created_at: "2026-01-01T00:00:00Z",
    },
  ] as Row[],
};

// Ürünleri admin list formatına dönüştür (category join ile)
export function demoAdminProducts() {
  return demoStore.products.map((p) => ({
    ...p,
    status: p.status ?? "active",
    sync_status: p.sync_status ?? "synced",
    sync_error: p.sync_error ?? null,
    category: demoStore.categories.find((c) => c.id === p.category_id) ?? null,
  }));
}

export function demoAdminProductById(id: string) {
  const p = demoStore.products.find((x) => x.id === id);
  if (!p) return null;
  return {
    ...p,
    status: p.status ?? "active",
    sync_status: p.sync_status ?? "synced",
    sync_error: null,
    category: demoStore.categories.find((c) => c.id === p.category_id) ?? null,
  };
}

export function demoAdminSiteContent() {
  return demoStore.siteContent.map((row) => ({
    ...row,
    updated_at: row.updated_at ?? new Date().toISOString(),
  }));
}
