"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Plus } from "lucide-react";

interface SortOption {
  id: string;
  slug: string;
  label: Record<string, string>;
  field: string;
  direction: string;
  is_default: boolean;
  is_active: boolean;
  sort_order: number;
}
interface Props {
  options: SortOption[];
}

const EMPTY = { slug: "", tr: "", field: "created_at", direction: "desc", is_default: false };

export function AdminSortForm({ options: initial }: Props) {
  const [opts, setOpts] = useState(initial);
  const [form, setForm] = useState(EMPTY);
  const [toast, setToast] = useState("");
  const sb = createClient();

  async function addOption(e: React.FormEvent) {
    e.preventDefault();
    if (form.is_default) {
      // unset current default
      const current = opts.find((o) => o.is_default);
      if (current) await sb.from("sort_options").update({ is_default: false }).eq("id", current.id);
    }
    const { data, error } = await sb
      .from("sort_options")
      .insert({
        slug: form.slug,
        label: { tr: form.tr },
        field: form.field,
        direction: form.direction,
        is_default: form.is_default,
      })
      .select()
      .single();
    if (error) {
      setToast(error.message);
      return;
    }
    setOpts((p) => [...p, data]);
    setForm(EMPTY);
    setToast("Eklendi");
  }

  async function deleteOpt(id: string) {
    await sb.from("sort_options").delete().eq("id", id);
    setOpts((p) => p.filter((o) => o.id !== id));
  }

  return (
    <div className="flex max-w-xl flex-col gap-6">
      {toast && <p className="text-clay text-sm">{toast}</p>}
      <div className="bg-bone border-sand/60 border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-sand/60 text-taupe border-b text-xs tracking-widest uppercase">
              <th className="px-4 py-3 text-left">Slug</th>
              <th className="px-4 py-3 text-left">Ad (TR)</th>
              <th className="px-4 py-3 text-left">Alan</th>
              <th className="px-4 py-3 text-left">Yön</th>
              <th className="px-4 py-3 text-center">Varsayılan</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {opts.map((o) => (
              <tr key={o.id} className="border-sand/30 border-b">
                <td className="text-taupe px-4 py-3 font-mono text-xs">{o.slug}</td>
                <td className="text-ink px-4 py-3">{o.label?.tr}</td>
                <td className="text-taupe px-4 py-3 text-xs">{o.field}</td>
                <td className="text-taupe px-4 py-3 text-xs">{o.direction}</td>
                <td className="px-4 py-3 text-center text-xs">
                  {o.is_default ? <span className="text-clay">Evet</span> : "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => deleteOpt(o.id)} className="text-rust/50 hover:text-rust">
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={addOption} className="bg-bone border-sand/60 flex flex-col gap-3 border p-5">
        <p className="text-taupe text-xs tracking-widest uppercase">Yeni Seçenek</p>
        <div className="grid grid-cols-2 gap-3">
          <input
            placeholder="slug *"
            value={form.slug}
            onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
            required
            className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-xs focus:outline-none"
          />
          <input
            placeholder="Ad TR *"
            value={form.tr}
            onChange={(e) => setForm((p) => ({ ...p, tr: e.target.value }))}
            required
            className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-xs focus:outline-none"
          />
          <select
            value={form.field}
            onChange={(e) => setForm((p) => ({ ...p, field: e.target.value }))}
            className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-xs focus:outline-none"
          >
            <option value="created_at">created_at</option>
            <option value="price">price</option>
          </select>
          <select
            value={form.direction}
            onChange={(e) => setForm((p) => ({ ...p, direction: e.target.value }))}
            className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-xs focus:outline-none"
          >
            <option value="asc">asc</option>
            <option value="desc">desc</option>
          </select>
          <label className="text-charcoal col-span-2 flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={form.is_default}
              onChange={(e) => setForm((p) => ({ ...p, is_default: e.target.checked }))}
              className="accent-clay"
            />
            Varsayılan yap
          </label>
        </div>
        <button
          type="submit"
          className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 self-start px-5 py-2 text-xs tracking-widest uppercase"
        >
          <Plus size={12} />
          Ekle
        </button>
      </form>
    </div>
  );
}
