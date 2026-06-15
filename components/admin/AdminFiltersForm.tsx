"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Plus, ChevronDown, ChevronRight } from "lucide-react";

const RESERVED = ["category", "sort", "q"];

interface FilterOption {
  id: string;
  slug: string;
  label: Record<string, string>;
  sort_order: number;
  filter_id: string;
}
interface Filter {
  id: string;
  slug: string;
  name: Record<string, string>;
  sort_order: number;
  is_active: boolean;
  filter_options: FilterOption[];
}
interface Props {
  filters: Filter[];
}

export function AdminFiltersForm({ filters: initial }: Props) {
  const [filters, setFilters] = useState(initial);
  const [toast, setToast] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [newFilter, setNewFilter] = useState({ slug: "", tr: "", en: "", de: "", ru: "" });
  const [newOptions, setNewOptions] = useState<Record<string, { slug: string; tr: string }>>({});
  const sb = createClient();

  async function addFilter(e: React.FormEvent) {
    e.preventDefault();
    if (RESERVED.includes(newFilter.slug)) {
      setToast("Bu slug rezerve!");
      return;
    }
    const { data, error } = await sb
      .from("filters")
      .insert({
        slug: newFilter.slug,
        name: { tr: newFilter.tr, en: newFilter.en, de: newFilter.de, ru: newFilter.ru },
      })
      .select("*, filter_options(*)")
      .single();
    if (error) {
      setToast(error.message);
      return;
    }
    setFilters((p) => [...p, data]);
    setNewFilter({ slug: "", tr: "", en: "", de: "", ru: "" });
    setToast("Filtre eklendi");
  }

  async function deleteFilter(id: string) {
    if (!confirm("Filtre ve tüm seçenekleri silinecek. Devam?")) return;
    await sb.from("filters").delete().eq("id", id);
    setFilters((p) => p.filter((f) => f.id !== id));
  }

  async function addOption(filterId: string, e: React.FormEvent) {
    e.preventDefault();
    const opt = newOptions[filterId] ?? { slug: "", tr: "" };
    const { data, error } = await sb
      .from("filter_options")
      .insert({
        filter_id: filterId,
        slug: opt.slug,
        label: { tr: opt.tr },
      })
      .select()
      .single();
    if (error) {
      setToast(error.message);
      return;
    }
    setFilters((p) =>
      p.map((f) => (f.id === filterId ? { ...f, filter_options: [...f.filter_options, data] } : f)),
    );
    setNewOptions((p) => ({ ...p, [filterId]: { slug: "", tr: "" } }));
  }

  async function deleteOption(filterId: string, optId: string) {
    await sb.from("filter_options").delete().eq("id", optId);
    setFilters((p) =>
      p.map((f) =>
        f.id === filterId
          ? { ...f, filter_options: f.filter_options.filter((o) => o.id !== optId) }
          : f,
      ),
    );
  }

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      {toast && <p className="text-clay text-sm">{toast}</p>}

      {filters.map((filter) => (
        <div key={filter.id} className="bg-bone border-sand/60 border">
          <div
            className="flex cursor-pointer items-center justify-between px-5 py-3"
            onClick={() => setExpanded((p) => (p === filter.id ? null : filter.id))}
          >
            <div className="flex items-center gap-3">
              {expanded === filter.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span className="text-taupe font-mono text-xs">{filter.slug}</span>
              <span className="text-ink text-sm">{filter.name?.tr}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteFilter(filter.id);
              }}
              className="text-rust/50 hover:text-rust"
            >
              <Trash2 size={14} />
            </button>
          </div>

          {expanded === filter.id && (
            <div className="border-sand/40 flex flex-col gap-3 border-t px-5 py-4">
              {filter.filter_options.map((opt) => (
                <div key={opt.id} className="flex items-center justify-between">
                  <span className="text-charcoal text-sm">
                    {opt.label?.tr ?? opt.slug}{" "}
                    <span className="text-taupe ml-2 font-mono text-xs">{opt.slug}</span>
                  </span>
                  <button
                    onClick={() => deleteOption(filter.id, opt.id)}
                    className="text-rust/50 hover:text-rust"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}

              <form onSubmit={(e) => addOption(filter.id, e)} className="mt-2 flex gap-2">
                <input
                  placeholder="slug"
                  value={newOptions[filter.id]?.slug ?? ""}
                  onChange={(e) =>
                    setNewOptions((p) => ({
                      ...p,
                      [filter.id]: {
                        ...(p[filter.id] ?? { slug: "", tr: "" }),
                        slug: e.target.value,
                      },
                    }))
                  }
                  required
                  pattern="[a-z0-9-]+"
                  className="bg-bone border-sand focus:border-clay w-28 border px-3 py-1.5 text-xs focus:outline-none"
                />
                <input
                  placeholder="TR etiketi"
                  value={newOptions[filter.id]?.tr ?? ""}
                  onChange={(e) =>
                    setNewOptions((p) => ({
                      ...p,
                      [filter.id]: {
                        ...(p[filter.id] ?? { slug: "", tr: "" }),
                        tr: e.target.value,
                      },
                    }))
                  }
                  required
                  className="bg-bone border-sand focus:border-clay flex-1 border px-3 py-1.5 text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-ink text-bone hover:bg-charcoal flex items-center gap-1 px-3 py-1.5 text-xs"
                >
                  <Plus size={11} />
                  Ekle
                </button>
              </form>
            </div>
          )}
        </div>
      ))}

      {/* Add filter */}
      <form onSubmit={addFilter} className="bg-bone border-sand/60 flex flex-col gap-3 border p-5">
        <p className="text-taupe text-xs tracking-widest uppercase">Yeni Filtre Tanımı</p>
        <p className="text-charcoal/50 text-xs">Slug rezerve olamaz: category, sort, q</p>
        <div className="grid grid-cols-3 gap-2">
          <input
            placeholder="slug *"
            value={newFilter.slug}
            onChange={(e) => setNewFilter((p) => ({ ...p, slug: e.target.value }))}
            required
            pattern="[a-z0-9-]+"
            className="bg-bone border-sand focus:border-clay col-span-3 border px-3 py-1.5 text-xs focus:outline-none"
          />
          {(["tr", "en", "de", "ru"] as const).map((l) => (
            <input
              key={l}
              placeholder={`Ad ${l.toUpperCase()}${l === "tr" ? " *" : ""}`}
              value={(newFilter as Record<string, string>)[l]}
              onChange={(e) => setNewFilter((p) => ({ ...p, [l]: e.target.value }))}
              required={l === "tr"}
              className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-xs focus:outline-none"
            />
          ))}
        </div>
        <button
          type="submit"
          className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 self-start px-5 py-2 text-xs tracking-widest uppercase transition-colors"
        >
          <Plus size={12} /> Filtre Ekle
        </button>
      </form>
    </div>
  );
}
