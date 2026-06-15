"use client";

import { useState } from "react";
import { Save, ChevronDown, ChevronUp } from "lucide-react";

interface SiteContentRow {
  key: string;
  value: Record<string, string>;
  image_path: string | null;
  updated_at: string;
}

interface Props {
  rows: SiteContentRow[];
}

const SECTION_LABELS: Record<string, string> = {
  "legal.kvkk": "KVKK Aydınlatma Metni",
  "legal.gizlilik": "Gizlilik ve Çerez Politikası",
  "legal.kullanim": "Kullanım Koşulları",
  "legal.satis": "Satış, Teslimat ve İade",
};

export function SiteContentEditor({ rows }: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(rows.map((r) => [r.key, r.value.tr ?? ""])),
  );
  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<Record<string, string>>({});

  async function handleSave(key: string) {
    setSaving((p) => ({ ...p, [key]: true }));
    setError((p) => ({ ...p, [key]: "" }));
    try {
      const res = await fetch("/api/admin/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value_tr: values[key] }),
      });
      if (!res.ok) throw new Error(await res.text());
      setSaved((p) => ({ ...p, [key]: true }));
      setTimeout(() => setSaved((p) => ({ ...p, [key]: false })), 2500);
    } catch (e) {
      setError((p) => ({ ...p, [key]: (e as Error).message }));
    } finally {
      setSaving((p) => ({ ...p, [key]: false }));
    }
  }

  return (
    <div className="space-y-3">
      {rows.map((row) => {
        const isOpen = expanded[row.key];
        const label = SECTION_LABELS[row.key] ?? row.key;
        const updated = new Date(row.updated_at).toLocaleDateString("tr-TR");

        return (
          <div key={row.key} className="border-sand bg-bone border">
            <button
              onClick={() => setExpanded((p) => ({ ...p, [row.key]: !p[row.key] }))}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left"
            >
              <div>
                <span className="text-ink text-sm font-medium">{label}</span>
                <span className="text-taupe ml-3 text-xs">{row.key}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-taupe text-xs">Son güncelleme: {updated}</span>
                {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </div>
            </button>

            {isOpen && (
              <div className="border-sand/60 border-t px-5 py-4">
                <label className="text-taupe mb-2 block text-xs tracking-widest uppercase">
                  Türkçe metin
                </label>
                <textarea
                  rows={10}
                  value={values[row.key] ?? ""}
                  onChange={(e) => setValues((p) => ({ ...p, [row.key]: e.target.value }))}
                  className="bg-linen border-sand text-ink focus:border-clay w-full resize-y border px-3 py-2 font-mono text-sm focus:outline-none"
                />
                {error[row.key] && <p className="text-rust mt-1 text-xs">{error[row.key]}</p>}
                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() => handleSave(row.key)}
                    disabled={saving[row.key]}
                    className="bg-ink text-bone hover:bg-charcoal inline-flex items-center gap-2 px-5 py-2 text-xs tracking-widest uppercase transition-colors disabled:opacity-50"
                  >
                    <Save size={12} />
                    {saving[row.key] ? "Kaydediliyor..." : "Kaydet"}
                  </button>
                  {saved[row.key] && <span className="text-clay text-xs">Kaydedildi</span>}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {rows.length === 0 && (
        <p className="text-taupe py-8 text-center text-sm">
          Henüz içerik bulunmuyor. Seed scripti çalıştırılarak örnek içerikler eklenebilir.
        </p>
      )}
    </div>
  );
}
