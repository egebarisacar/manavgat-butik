"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";

interface Settings {
  shopier_store_url?: string;
  phone?: string;
  address?: string;
  instagram_url?: string;
}
interface Props {
  settings: Settings | null;
}

export function AdminSettingsForm({ settings }: Props) {
  const [form, setForm] = useState<Settings>(settings ?? {});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const sb = createClient();

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await sb
      .from("store_settings")
      .upsert({ id: 1, ...form }, { onConflict: "id" });
    setSaving(false);
    setToast(error ? error.message : "Kaydedildi");
  }

  const fields = [
    { key: "shopier_store_url", label: "Shopier Mağaza URL" },
    { key: "phone", label: "Telefon" },
    { key: "address", label: "Adres" },
    { key: "instagram_url", label: "Instagram URL" },
  ] as const;

  return (
    <form onSubmit={handleSave} className="flex max-w-lg flex-col gap-5">
      {toast && <p className="text-clay text-sm">{toast}</p>}
      {fields.map((f) => (
        <div key={f.key} className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">{f.label}</label>
          <input
            value={form[f.key] ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>
      ))}
      <button
        type="submit"
        disabled={saving}
        className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 self-start px-6 py-2.5 text-xs tracking-widest uppercase transition-colors disabled:opacity-50"
      >
        {saving && <Loader2 size={13} className="animate-spin" />} Kaydet
      </button>
    </form>
  );
}
