"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Plus } from "lucide-react";

interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
  sort_order: number;
  is_active: boolean;
}
interface Props {
  categories: Category[];
}

const EMPTY = {
  slug: "",
  name: { tr: "", en: "", de: "", ru: "" },
  sort_order: 0,
  is_active: true,
};

export function AdminCategoryForm({ categories }: Props) {
  const [cats, setCats] = useState(categories);
  const [form, setForm] = useState(EMPTY);
  const [toast, setToast] = useState("");
  const sb = createClient();

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await sb.from("categories").insert(form).select().single();
    if (error) {
      setToast(error.message);
      return;
    }
    setCats((p) => [...p, data]);
    setForm(EMPTY);
    setToast("Eklendi");
  }

  async function handleDelete(id: string) {
    if (!confirm("Silinsin mi?")) return;
    const { error } = await sb.from("categories").delete().eq("id", id);
    if (!error) setCats((p) => p.filter((c) => c.id !== id));
  }

  async function toggleActive(cat: Category) {
    const { error } = await sb
      .from("categories")
      .update({ is_active: !cat.is_active })
      .eq("id", cat.id);
    if (!error)
      setCats((p) => p.map((c) => (c.id === cat.id ? { ...c, is_active: !c.is_active } : c)));
  }

  return (
    <div className="flex max-w-2xl flex-col gap-8">
      {toast && <p className="text-clay text-sm">{toast}</p>}

      {/* Table */}
      <div className="bg-bone border-sand/60 border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-sand/60 text-taupe border-b text-xs tracking-widest uppercase">
              <th className="px-4 py-3 text-left">Slug</th>
              <th className="px-4 py-3 text-left">Ad (TR)</th>
              <th className="px-4 py-3 text-center">Sıra</th>
              <th className="px-4 py-3 text-center">Aktif</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {cats.map((c) => (
              <tr key={c.id} className="border-sand/30 border-b">
                <td className="text-taupe px-4 py-3 font-mono text-xs">{c.slug}</td>
                <td className="text-ink px-4 py-3">{c.name?.tr}</td>
                <td className="text-taupe px-4 py-3 text-center">{c.sort_order}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => toggleActive(c)}
                    className={`text-xs tracking-widest uppercase ${c.is_active ? "text-clay" : "text-sand"}`}
                  >
                    {c.is_active ? "Evet" : "Hayır"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-rust/60 hover:text-rust transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add form */}
      <form onSubmit={handleAdd} className="bg-bone border-sand/60 flex flex-col gap-4 border p-6">
        <p className="text-taupe text-xs tracking-widest uppercase">Yeni Kategori</p>
        <div className="grid grid-cols-2 gap-3">
          {(["slug", "tr", "en", "de", "ru"] as const).map((f) => (
            <div key={f} className="flex flex-col gap-1">
              <label className="text-taupe text-xs">
                {f === "slug" ? "Slug" : f.toUpperCase()}
              </label>
              {f === "slug" ? (
                <input
                  value={form.slug}
                  onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                  required
                  pattern="[a-z0-9-]+"
                  className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-sm focus:outline-none"
                />
              ) : (
                <input
                  value={form.name[f]}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: { ...p.name, [f]: e.target.value } }))
                  }
                  required={f === "tr"}
                  className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-sm focus:outline-none"
                />
              )}
            </div>
          ))}
          <div className="flex flex-col gap-1">
            <label className="text-taupe text-xs">Sıra</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm((p) => ({ ...p, sort_order: parseInt(e.target.value) }))}
              className="bg-bone border-sand focus:border-clay border px-3 py-1.5 text-sm focus:outline-none"
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 self-start px-5 py-2 text-xs tracking-widest uppercase transition-colors"
        >
          <Plus size={13} /> Ekle
        </button>
      </form>
    </div>
  );
}
