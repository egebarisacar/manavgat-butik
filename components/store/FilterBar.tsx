"use client";

import { useTransition, useMemo, useState } from "react";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { tContent } from "@/lib/i18n-content";
import { X } from "lucide-react";

interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
}
interface Filter {
  id: string;
  slug: string;
  name: Record<string, string>;
  filter_options: Array<{ id: string; slug: string; label: Record<string, string> }>;
}
interface SortOption {
  id: string;
  slug: string;
  label: Record<string, string>;
  is_default: boolean;
}

interface FilterBarProps {
  locale: string;
  categories: Category[];
  filters: Filter[];
  sortOptions: SortOption[];
  total: number;
  allPrices?: number[];
}

export function FilterBar({
  locale,
  categories,
  filters,
  sortOptions,
  total,
  allPrices = [],
}: FilterBarProps) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startT] = useTransition();

  // Price input state (controlled locally; applied on blur/Enter)
  const fiyatRaw = params.get("fiyat") ?? "";
  const [rawMin, rawMax] = fiyatRaw ? fiyatRaw.split("-") : ["", ""];
  const [localMin, setLocalMin] = useState(rawMin ?? "");
  const [localMax, setLocalMax] = useState(rawMax ?? "");

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value === null || value === "") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    startT(() => router.replace(`${pathname}?${next.toString()}` as "/"));
  }

  function applyPrice(min: string, max: string) {
    const mn = min.trim();
    const mx = max.trim();
    if (!mn && !mx) {
      updateParam("fiyat", null);
      return;
    }
    updateParam("fiyat", `${mn}-${mx}`);
  }

  function toggleMulti(filterSlug: string, optionSlug: string) {
    const current = (params.get(filterSlug) ?? "").split(",").filter(Boolean);
    const idx = current.indexOf(optionSlug);
    const next = idx >= 0 ? current.filter((s) => s !== optionSlug) : [...current, optionSlug];
    updateParam(filterSlug, next.join(",") || null);
  }

  function clearAll() {
    setLocalMin("");
    setLocalMax("");
    startT(() => router.replace(pathname as "/"));
  }

  // Quartile price range chips
  const priceChips = useMemo(() => {
    if (allPrices.length < 2) return [];
    const sorted = [...allPrices].sort((a, b) => a - b);
    const q = (p: number) => sorted[Math.floor(sorted.length * p)] ?? 0;
    const mn = sorted[0];
    const q1 = q(0.25);
    const q2 = q(0.5);
    const q3 = q(0.75);
    const mx = sorted[sorted.length - 1];
    return [
      { label: `≤ ${q1.toLocaleString("tr")} ₺`, min: "", max: String(q1) },
      {
        label: `${q1.toLocaleString("tr")}–${q2.toLocaleString("tr")} ₺`,
        min: String(q1),
        max: String(q2),
      },
      {
        label: `${q2.toLocaleString("tr")}–${q3.toLocaleString("tr")} ₺`,
        min: String(q2),
        max: String(q3),
      },
      { label: `≥ ${q3.toLocaleString("tr")} ₺`, min: String(q3), max: "" },
    ].filter((c) => !(c.min === String(mn) && c.max === "" && mn === mx));
  }, [allPrices]);

  const hasFilters = Array.from(params.entries()).some(([k]) => k !== "sort");
  const activeSort = params.get("sort") ?? sortOptions.find((s) => s.is_default)?.slug ?? "";

  return (
    <div className="border-sand/40 border-b py-4">
      {/* Gender tabs — 38.2 */}
      <div className="border-sand/20 mx-auto mb-3 flex max-w-7xl items-center gap-5 border-b px-6 pb-3">
        {(["", "kadin", "erkek"] as const).map((g) => {
          const active = g === "" ? !params.get("gender") : params.get("gender") === g;
          const label = g === "" ? t("gender.all") : t(`gender.${g as "kadin" | "erkek"}`);
          return (
            <button
              key={g || "all"}
              onClick={() => updateParam("gender", g || null)}
              className={`pb-0.5 text-xs tracking-widest uppercase transition-colors ${active ? "border-ink text-ink border-b" : "text-taupe hover:text-charcoal"}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Category + sort row */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-6 px-6">
        <div className="flex flex-1 flex-wrap gap-2">
          <button
            onClick={() => updateParam("category", null)}
            className={`pb-0.5 text-xs tracking-widest uppercase transition-colors ${!params.get("category") ? "border-ink text-ink border-b" : "text-taupe hover:text-charcoal"}`}
          >
            {t("shop.all")}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateParam("category", cat.slug)}
              className={`pb-0.5 text-xs tracking-widest uppercase transition-colors ${params.get("category") === cat.slug ? "border-ink text-ink border-b" : "text-taupe hover:text-charcoal"}`}
            >
              {tContent(cat.name, locale)}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={activeSort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="border-sand text-charcoal focus:border-clay border bg-transparent px-3 py-1.5 text-xs tracking-widest uppercase focus:outline-none"
        >
          {sortOptions.map((s) => (
            <option key={s.id} value={s.slug}>
              {tContent(s.label, locale)}
            </option>
          ))}
        </select>

        {/* Count */}
        <span className="text-charcoal/50 text-xs">{t("collection.count", { count: total })}</span>
      </div>

      {/* Price filter — 39.1 */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-6 pt-3">
        <span className="text-taupe text-xs tracking-widest uppercase">{t("filter.price")}:</span>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            value={localMin}
            onChange={(e) => setLocalMin(e.target.value)}
            onBlur={() => applyPrice(localMin, localMax)}
            onKeyDown={(e) => e.key === "Enter" && applyPrice(localMin, localMax)}
            placeholder={t("filter.priceMin")}
            className="bg-bone border-sand text-ink placeholder-taupe/50 focus:border-clay w-20 border px-2 py-1 text-xs focus:outline-none"
          />
          <span className="text-taupe text-xs">—</span>
          <input
            type="number"
            min="0"
            value={localMax}
            onChange={(e) => setLocalMax(e.target.value)}
            onBlur={() => applyPrice(localMin, localMax)}
            onKeyDown={(e) => e.key === "Enter" && applyPrice(localMin, localMax)}
            placeholder={t("filter.priceMax")}
            className="bg-bone border-sand text-ink placeholder-taupe/50 focus:border-clay w-20 border px-2 py-1 text-xs focus:outline-none"
          />
        </div>
        {/* Preset range chips */}
        <div className="flex flex-wrap gap-1.5">
          {priceChips.map((chip, i) => {
            const isActive = localMin === chip.min && localMax === chip.max;
            return (
              <button
                key={i}
                onClick={() => {
                  setLocalMin(chip.min);
                  setLocalMax(chip.max);
                  applyPrice(chip.min, chip.max);
                }}
                className={`border px-2.5 py-1 text-xs transition-colors ${isActive ? "bg-ink text-bone border-ink" : "border-sand text-charcoal hover:border-charcoal"}`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic filter chips */}
      {filters.length > 0 && (
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-6 pt-3">
          {filters.map((filter) => (
            <div key={filter.id} className="flex items-center gap-2">
              <span className="text-taupe text-xs tracking-widest uppercase">
                {tContent(filter.name, locale)}:
              </span>
              {filter.filter_options.map((opt) => {
                const active = (params.get(filter.slug) ?? "").split(",").includes(opt.slug);
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleMulti(filter.slug, opt.slug)}
                    className={`border px-3 py-1 text-xs transition-colors ${active ? "bg-ink text-bone border-ink" : "border-sand text-charcoal hover:border-charcoal"}`}
                  >
                    {tContent(opt.label, locale)}
                  </button>
                );
              })}
            </div>
          ))}

          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-taupe hover:text-ink ml-2 flex items-center gap-1 text-xs transition-colors"
            >
              <X size={12} /> {t("filter.clear")}
            </button>
          )}
        </div>
      )}

      {/* Show clear button even with no dynamic filters if other filters are active */}
      {filters.length === 0 && hasFilters && (
        <div className="mx-auto max-w-7xl px-6 pt-2">
          <button
            onClick={clearAll}
            className="text-taupe hover:text-ink flex items-center gap-1 text-xs transition-colors"
          >
            <X size={12} /> {t("filter.clear")}
          </button>
        </div>
      )}
    </div>
  );
}
