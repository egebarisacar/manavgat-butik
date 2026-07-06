"use client";

import { useMemo, useRef, useTransition, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { tContent } from "@/lib/i18n-content";
import { foldSearch } from "@/lib/search-fold";
import { ProductCard } from "@/components/store/ProductCard";
import { FilterBar } from "@/components/store/FilterBar";

// Mirror of the DB row shape — keep aligned with lib/queries.ts
interface FilterOption {
  id: string;
  slug: string;
  label: Record<string, string>;
}
interface Product {
  id: string;
  slug: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: number;
  currency: string;
  images: string[];
  shopier_url: string | null;
  category_id: string | null;
  created_at: string;
  gender?: string;
  product_filter_options?: Array<{ filter_option_id: string }>;
}
interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
}
interface Filter {
  id: string;
  slug: string;
  name: Record<string, string>;
  filter_options: FilterOption[];
}
interface SortOption {
  id: string;
  slug: string;
  label: Record<string, string>;
  field: string;
  direction: string;
  is_default: boolean;
}

type GridCols = 2 | 3 | 4;
type CardStyle = "bordered" | "borderless" | "overlay";
type ButtonStyle = "outline" | "solid" | "ghost";

// grid_cols token'ı → JIT-güvenli literal sınıflar.
// 3 (varsayılan) mevcut responsive ölçeğin birebir karşılığıdır (regresyon yok).
const GRID_CLASSES: Record<GridCols, string> = {
  2: "mt-8 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2",
  3: "mt-8 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4",
  4: "mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4",
};

interface CollectionClientProps {
  locale: string;
  products: Product[];
  categories: Category[];
  filters: Filter[];
  sortOptions: SortOption[];
  gridCols?: GridCols;
  cardStyle?: CardStyle;
  buttonStyle?: ButtonStyle;
  whatsappNumber?: string | null;
}

export function CollectionClient({
  locale,
  products,
  categories,
  filters,
  sortOptions,
  gridCols = 3,
  cardStyle = "bordered",
  buttonStyle = "outline",
  whatsappNumber,
}: CollectionClientProps) {
  const t = useTranslations();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startT] = useTransition();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Read URL state ────────────────────────────────────────────────────────
  const category = params.get("category") ?? undefined;
  const gender = params.get("gender") ?? undefined;
  const fiyatRaw = params.get("fiyat") ?? undefined;
  const sortSlug = params.get("sort") ?? undefined;
  const q = params.get("q") ?? undefined;

  // Parse ?fiyat=min-max (each part optional, e.g. "-1000" or "500-")
  const [priceMin, priceMax] = useMemo(() => {
    if (!fiyatRaw) return [undefined, undefined];
    const [a, b] = fiyatRaw.split("-");
    return [a ? parseFloat(a) : undefined, b ? parseFloat(b) : undefined];
  }, [fiyatRaw]);

  const dynamicFilters = useMemo(() => {
    const out: Record<string, string[]> = {};
    for (const filter of filters) {
      const val = params.get(filter.slug);
      if (val) out[filter.slug] = val.split(",").filter(Boolean);
    }
    return out;
  }, [filters, params]);

  // ── Client-side filter + sort (replaces server getProducts in static mode) ─
  const filtered = useMemo(() => {
    let result = [...products];

    // Price range — ?fiyat=min-max
    if (priceMin !== undefined) result = result.filter((p) => p.price >= priceMin);
    if (priceMax !== undefined) result = result.filter((p) => p.price <= priceMax);

    // Gender — kadin/erkek shows that gender + unisex; no filter = all
    if (gender && (gender === "kadin" || gender === "erkek")) {
      result = result.filter((p) => p.gender === gender || p.gender === "unisex" || !p.gender);
    }

    // Category
    if (category) {
      const cat = categories.find((c) => c.slug === category);
      if (cat) result = result.filter((p) => p.category_id === cat.id);
    }

    // Dynamic filters (AND logic across filter types, OR within each type)
    for (const [filterSlug, selectedSlugs] of Object.entries(dynamicFilters)) {
      if (!selectedSlugs.length) continue;
      const filter = filters.find((f) => f.slug === filterSlug);
      if (!filter) continue;
      const optionIds = filter.filter_options
        .filter((o) => selectedSlugs.includes(o.slug))
        .map((o) => o.id);
      result = result.filter((p) =>
        (p.product_filter_options ?? []).some((pfo) => optionIds.includes(pfo.filter_option_id)),
      );
    }

    // Text search (name + description, active locale; TR fallback).
    // foldSearch: TR karakter duyarsız eşleşme ("hasir" → "Hasır")
    if (q && q.trim()) {
      const term = foldSearch(q.trim());
      result = result.filter((p) => {
        const name = foldSearch(tContent(p.name, locale));
        const desc = foldSearch(tContent(p.description, locale));
        return name.includes(term) || desc.includes(term);
      });
    }

    // Sort
    const sortOpt =
      sortOptions.find((s) => s.slug === sortSlug) ?? sortOptions.find((s) => s.is_default);

    if (sortOpt) {
      result = [...result].sort((a, b) => {
        const field = sortOpt.field as "price" | "created_at";
        const av = field === "price" ? a.price : new Date(a.created_at).getTime();
        const bv = field === "price" ? b.price : new Date(b.created_at).getTime();
        return sortOpt.direction === "asc" ? (av < bv ? -1 : 1) : av > bv ? -1 : 1;
      });
    }

    return result;
  }, [
    products,
    categories,
    filters,
    sortOptions,
    category,
    gender,
    priceMin,
    priceMax,
    dynamicFilters,
    q,
    sortSlug,
    locale,
  ]);

  // ── Search input (300 ms debounce via URL replace) ────────────────────────
  const handleSearch = useCallback(
    (value: string) => {
      const next = new URLSearchParams(params.toString());
      if (value) {
        next.set("q", value);
      } else {
        next.delete("q");
      }
      startT(() => router.replace(`${pathname}?${next.toString()}` as "/"));
    },
    [params, pathname, router],
  );

  return (
    <>
      {/* Search input */}
      <div className="mx-auto max-w-7xl px-6 pt-2 pb-0">
        <input
          type="search"
          defaultValue={q ?? ""}
          placeholder={t("search.placeholder")}
          onChange={(e) => {
            const v = e.target.value;
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => handleSearch(v), 300);
          }}
          className="bg-bone border-sand text-ink placeholder:text-taupe/60 focus:border-clay w-full max-w-sm border px-4 py-2 text-sm focus:outline-none"
        />
      </div>

      <FilterBar
        locale={locale}
        categories={categories}
        filters={filters as Parameters<typeof FilterBar>[0]["filters"]}
        sortOptions={sortOptions}
        total={filtered.length}
        allPrices={products.map((p) => p.price)}
      />

      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-taupe text-sm tracking-widest uppercase">{t("search.noResults")}</p>
          <a
            href="?"
            className="text-clay mt-4 inline-block text-xs tracking-widest uppercase hover:underline"
          >
            {t("filter.clear")}
          </a>
        </div>
      ) : (
        <div className={GRID_CLASSES[gridCols]}>
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product as Parameters<typeof ProductCard>[0]["product"]}
              locale={locale}
              index={i}
              cardStyle={cardStyle}
              buttonStyle={buttonStyle}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      )}
    </>
  );
}
