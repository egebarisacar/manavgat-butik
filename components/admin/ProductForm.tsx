"use client";

import { useState, useTransition, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Loader2, RefreshCw, X, ArrowLeft, ArrowRight, ImagePlus, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from "@/lib/validations";

interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
}
interface FilterOption {
  id: string;
  slug: string;
  label: Record<string, string>;
  filter_id: string;
}
interface Filter {
  id: string;
  slug: string;
  name: Record<string, string>;
  filter_options: FilterOption[];
}

interface ProductFormProps {
  initialData?: Record<string, unknown>;
  categories: Category[];
  filters: Filter[];
  productId?: string;
}

// Represents a staged (not yet uploaded) image
interface PendingImage {
  id: string; // client-side UUID for keying
  file: File;
  previewUrl: string; // object URL for preview
}

const LOCALES = ["tr", "en", "de", "ru", "uk"] as const;
const LOCALE_LABELS = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  ru: "Русский",
  uk: "Українська",
};
const STATUS_OPTIONS = [
  { value: "draft", label: "Taslak" },
  { value: "active", label: "Yayında" },
  { value: "archived", label: "Arşiv" },
];
const MAX_IMAGES = 8; // storage limit per product (first 5 go to Shopier)
const SHOPIER_MAX = 5;

function uuid() {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
}

export function ProductForm({ initialData, categories, filters, productId }: ProductFormProps) {
  const router = useRouter();
  const [, startT] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const sb = createClient();

  // ── UI state ──────────────────────────────────────────────────────────────
  const [tab, setTab] = useState<"tr" | "en" | "de" | "ru" | "uk">("tr");
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);
  const [imgErr, setImgErr] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // ── Form field state ──────────────────────────────────────────────────────
  const init = initialData ?? {};
  const name = (init.name ?? { tr: "", en: "", de: "", ru: "", uk: "" }) as Record<string, string>;
  const description = (init.description ?? { tr: "", en: "", de: "", ru: "", uk: "" }) as Record<
    string,
    string
  >;
  const [nameVals, setNameVals] = useState(name);
  const [descVals, setDescVals] = useState(description);
  const [price, setPrice] = useState(String(init.price ?? ""));
  const [stock, setStock] = useState(String(init.stock_quantity ?? "10"));
  const [slug, setSlug] = useState(String(init.slug ?? ""));
  const [status, setStatus] = useState(String(init.status ?? "draft"));
  const [gender, setGender] = useState(String(init.gender ?? "unisex"));
  const [categoryId, setCategoryId] = useState(String(init.category_id ?? ""));
  const [shopierUrl, setShopierUrl] = useState(String(init.shopier_url ?? ""));

  // ── Image state ───────────────────────────────────────────────────────────
  // savedUrls: already-uploaded Storage public URLs (from DB or just saved)
  const [savedUrls, setSavedUrls] = useState<string[]>((init.images as string[]) ?? []);
  // pendingFiles: selected locally, not yet uploaded
  const [pending, setPending] = useState<PendingImage[]>([]);

  // ── Filter state ──────────────────────────────────────────────────────────
  const initFO = (
    (init.product_filter_options as Array<{ filter_option_id: string }> | undefined) ?? []
  ).map((o) => o.filter_option_id);
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set(initFO));

  function toggleOption(id: string) {
    setSelectedOptions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  // ── Image helpers ─────────────────────────────────────────────────────────
  const totalImages = savedUrls.length + pending.length;

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setImgErr(null);
      const files = Array.from(e.target.files ?? []);
      if (!files.length) return;

      const remaining = MAX_IMAGES - totalImages;
      if (remaining <= 0) {
        setImgErr(`En fazla ${MAX_IMAGES} görsel eklenebilir.`);
        e.target.value = "";
        return;
      }

      const toAdd: PendingImage[] = [];
      for (const file of files.slice(0, remaining)) {
        if (!ALLOWED_IMAGE_TYPES.includes(file.type as "image/jpeg" | "image/png" | "image/webp")) {
          setImgErr("Yalnız JPG, PNG veya WEBP dosyaları kabul edilir.");
          continue;
        }
        if (file.size > MAX_IMAGE_SIZE_BYTES) {
          setImgErr(`"${file.name}" çok büyük (maks. 5 MB).`);
          continue;
        }
        toAdd.push({ id: uuid(), file, previewUrl: URL.createObjectURL(file) });
      }
      setPending((p) => [...p, ...toAdd]);
      e.target.value = "";
    },
    [totalImages],
  );

  function removeSaved(index: number) {
    setSavedUrls((p) => p.filter((_, i) => i !== index));
  }

  function removePending(id: string) {
    setPending((p) => {
      const item = p.find((x) => x.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return p.filter((x) => x.id !== id);
    });
  }

  function moveSaved(from: number, to: number) {
    setSavedUrls((p) => {
      const next = [...p];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }

  function movePending(from: number, to: number) {
    setPending((p) => {
      const next = [...p];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }

  // Upload all pending files, return their public URLs
  async function uploadPendingFiles(idForPath: string): Promise<string[]> {
    const urls: string[] = [];
    for (const item of pending) {
      const ext = item.file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const path = `products/${idForPath}/${uuid()}.${ext}`;
      const { error } = await sb.storage.from("product-images").upload(path, item.file, {
        contentType: item.file.type,
        upsert: false,
      });
      if (error) throw new Error(`Görsel yüklenemedi (${item.file.name}): ${error.message}`);
      const {
        data: { publicUrl },
      } = sb.storage.from("product-images").getPublicUrl(path);
      urls.push(publicUrl);
      URL.revokeObjectURL(item.previewUrl);
    }
    return urls;
  }

  // ── Save (linear flow, no setState side-effects) ─────────────────────────
  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setToast(null);
    setImgErr(null);

    try {
      let finalProductId = productId;

      // Step 1 (new products only): create stub with all text fields + empty images
      if (!productId) {
        const createRes = await fetch("/api/admin/product", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug,
            price: parseFloat(price),
            stock_quantity: parseInt(stock),
            status,
            gender,
            category_id: categoryId || null,
            shopier_url: shopierUrl || null,
            name: nameVals,
            description: descVals,
            filter_option_ids: Array.from(selectedOptions),
            images: [],
          }),
        });
        if (!createRes.ok) {
          const errData = await createRes.json().catch(() => ({}));
          throw new Error(errData.error ?? "Ürün oluşturulamadı");
        }
        const { id } = await createRes.json();
        finalProductId = id;
      }

      // Step 2: upload pending files → build final images array
      let finalImages = [...savedUrls];
      if (pending.length > 0) {
        setUploading(true);
        const newUrls = await uploadPendingFiles(finalProductId!);
        setUploading(false);
        finalImages = [...savedUrls, ...newUrls];
        setPending([]);
        setSavedUrls(finalImages);
      }

      // Step 3: single PUT to persist everything
      if (productId) {
        // Existing product: full update (text + filters + images)
        const res = await fetch("/api/admin/product", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: productId,
            slug,
            price: parseFloat(price),
            stock_quantity: parseInt(stock),
            status,
            gender,
            category_id: categoryId || null,
            shopier_url: shopierUrl || null,
            name: nameVals,
            description: descVals,
            filter_option_ids: Array.from(selectedOptions),
            images: finalImages,
          }),
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error ?? "Kaydetme hatası");
        }
      } else if (finalImages.length > 0) {
        // New product with images: update images field (text already saved in stub POST)
        await fetch("/api/admin/product", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: finalProductId, images: finalImages }),
        });
      }

      setToast({ msg: "Kaydedildi", type: "ok" });
      if (!productId && finalProductId) {
        startT(() => router.push(`/admin/urunler/${finalProductId}`));
      }
    } catch (err) {
      setUploading(false);
      setToast({ msg: err instanceof Error ? err.message : "Bir hata oluştu", type: "err" });
    } finally {
      setSaving(false);
    }
  }

  async function handleSync() {
    setSyncing(true);
    const res = await fetch("/api/shopier/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    setSyncing(false);
    if (res.ok) setToast({ msg: "Shopier senkronize edildi", type: "ok" });
    else setToast({ msg: "Shopier hatası", type: "err" });
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSave} className="flex max-w-3xl flex-col gap-8">
      {toast && (
        <div
          className={`px-4 py-3 text-sm ${toast.type === "ok" ? "bg-linen text-clay border-clay/20 border" : "bg-rust/10 text-rust border-rust/20 border"}`}
        >
          {toast.msg}
        </div>
      )}

      {/* ── Lang tabs ──────────────────────────────────────────────────────── */}
      <div className="border-sand/60 flex gap-1 border-b">
        {LOCALES.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setTab(l)}
            className={`px-4 py-2 text-xs tracking-widest uppercase transition-colors ${tab === l ? "border-ink text-ink border-b-2" : "text-taupe hover:text-charcoal"}`}
          >
            {LOCALE_LABELS[l]}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">
            Ad {tab === "tr" && "*"}
          </label>
          <input
            value={nameVals[tab] ?? ""}
            onChange={(e) => setNameVals((v) => ({ ...v, [tab]: e.target.value }))}
            required={tab === "tr"}
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Açıklama</label>
          <textarea
            value={descVals[tab] ?? ""}
            onChange={(e) => setDescVals((v) => ({ ...v, [tab]: e.target.value }))}
            rows={3}
            className="bg-bone border-sand text-ink focus:border-clay resize-none border px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* ── Core fields ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Slug *</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            pattern="[a-z0-9-]+"
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Fiyat (TRY) *</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            min="0"
            step="0.01"
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Stok</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            min="0"
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Durum</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Cinsiyet</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          >
            <option value="unisex">Unisex</option>
            <option value="kadin">Kadın</option>
            <option value="erkek">Erkek</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Kategori</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
          >
            <option value="">— Seç —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name?.tr ?? c.slug}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-taupe text-xs tracking-widest uppercase">Shopier URL</label>
          <input
            value={shopierUrl}
            onChange={(e) => setShopierUrl(e.target.value)}
            className="bg-bone border-sand text-ink focus:border-clay border px-4 py-2.5 text-sm focus:outline-none"
            placeholder="https://www.shopier.com/..."
          />
        </div>
      </div>

      {/* ── Image upload ────────────────────────────────────────────────────── */}
      <div>
        <div className="mb-3 flex items-baseline justify-between">
          <p className="text-taupe text-xs tracking-widest uppercase">
            Görseller ({totalImages}/{MAX_IMAGES})
          </p>
          <p className="text-charcoal/40 text-xs">
            İlk {SHOPIER_MAX} görsel Shopier&apos;e gönderilir · 3:4 oran önerilir · maks. 5 MB
          </p>
        </div>

        {imgErr && (
          <div className="text-rust mb-3 flex items-center gap-2 text-xs">
            <AlertCircle size={13} /> {imgErr}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {/* Saved (already uploaded) images */}
          {savedUrls.map((url, i) => (
            <div
              key={url}
              className="group bg-linen relative h-32 w-24 flex-shrink-0 overflow-hidden"
            >
              <Image src={url} alt={`Görsel ${i + 1}`} fill className="object-cover" sizes="96px" />

              {/* Cover badge */}
              {i === 0 && (
                <span className="bg-ink/70 text-bone absolute bottom-1 left-1 px-1.5 py-0.5 text-[9px] tracking-wider uppercase">
                  Kapak
                </span>
              )}

              {/* Shopier indicator */}
              {i < SHOPIER_MAX && (
                <span className="bg-clay/80 text-bone absolute top-1 left-1 px-1 py-0.5 text-[9px]">
                  S{i + 1}
                </span>
              )}

              {/* Controls overlay */}
              <div className="bg-ink/40 absolute inset-0 flex items-center justify-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => moveSaved(i, i - 1)}
                    className="bg-bone/90 text-ink hover:bg-bone p-1 transition-colors"
                    title="Sola taşı"
                  >
                    <ArrowLeft size={11} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removeSaved(i)}
                  className="bg-rust/90 text-bone hover:bg-rust p-1 transition-colors"
                  title="Kaldır"
                >
                  <X size={11} />
                </button>
                {i < savedUrls.length - 1 && (
                  <button
                    type="button"
                    onClick={() => moveSaved(i, i + 1)}
                    className="bg-bone/90 text-ink hover:bg-bone p-1 transition-colors"
                    title="Sağa taşı"
                  >
                    <ArrowRight size={11} />
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Pending (staged) images */}
          {pending.map((item, i) => {
            const globalIndex = savedUrls.length + i;
            return (
              <div
                key={item.id}
                className="group bg-linen ring-clay/40 relative h-32 w-24 flex-shrink-0 overflow-hidden ring-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.previewUrl}
                  alt="Yeni görsel"
                  className="h-full w-full object-cover"
                />

                {/* New badge */}
                <span className="bg-clay text-bone absolute right-1 bottom-1 px-1.5 py-0.5 text-[9px] tracking-wider uppercase">
                  Yeni
                </span>

                {globalIndex < SHOPIER_MAX && (
                  <span className="bg-clay/80 text-bone absolute top-1 left-1 px-1 py-0.5 text-[9px]">
                    S{globalIndex + 1}
                  </span>
                )}

                <div className="bg-ink/40 absolute inset-0 flex items-center justify-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => movePending(i, i - 1)}
                      className="bg-bone/90 text-ink hover:bg-bone p-1 transition-colors"
                    >
                      <ArrowLeft size={11} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removePending(item.id)}
                    className="bg-rust/90 text-bone hover:bg-rust p-1 transition-colors"
                  >
                    <X size={11} />
                  </button>
                  {i < pending.length - 1 && (
                    <button
                      type="button"
                      onClick={() => movePending(i, i + 1)}
                      className="bg-bone/90 text-ink hover:bg-bone p-1 transition-colors"
                    >
                      <ArrowRight size={11} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* Add button */}
          {totalImages < MAX_IMAGES && (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="bg-linen border-sand text-taupe hover:text-charcoal hover:border-charcoal flex h-32 w-24 flex-shrink-0 flex-col items-center justify-center gap-2 border border-dashed transition-colors"
            >
              <ImagePlus size={18} />
              <span className="text-[10px] tracking-widest uppercase">Ekle</span>
            </button>
          )}
        </div>

        {uploading && (
          <p className="text-taupe mt-3 flex items-center gap-2 text-xs">
            <Loader2 size={12} className="animate-spin" /> Görseller yükleniyor...
          </p>
        )}

        <input
          ref={fileRef}
          type="file"
          multiple
          accept={ALLOWED_IMAGE_TYPES.join(",")}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* ── Filters ────────────────────────────────────────────────────────── */}
      {filters.length > 0 && (
        <div>
          <p className="text-taupe mb-4 text-xs tracking-widest uppercase">Filtreler</p>
          <div className="flex flex-col gap-4">
            {filters.map((filter) => (
              <div key={filter.id}>
                <p className="text-charcoal/60 mb-2 text-xs">{filter.name?.tr ?? filter.slug}</p>
                <div className="flex flex-wrap gap-2">
                  {filter.filter_options.map((opt) => (
                    <label key={opt.id} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedOptions.has(opt.id)}
                        onChange={() => toggleOption(opt.id)}
                        className="accent-clay"
                      />
                      <span className="text-charcoal text-sm">{opt.label?.tr ?? opt.slug}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Actions ────────────────────────────────────────────────────────── */}
      <div className="border-sand/60 flex items-center gap-4 border-t pt-2">
        <button
          type="submit"
          disabled={saving || uploading}
          className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 px-6 py-2.5 text-xs tracking-widest uppercase transition-colors disabled:opacity-50"
        >
          {(saving || uploading) && <Loader2 size={13} className="animate-spin" />}
          {uploading ? "Yükleniyor..." : "Kaydet"}
        </button>

        {productId && (
          <button
            type="button"
            onClick={handleSync}
            disabled={syncing}
            className="border-sand text-charcoal hover:border-charcoal flex items-center gap-2 border px-5 py-2.5 text-xs tracking-widest uppercase transition-colors disabled:opacity-50"
          >
            {syncing ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
            Shopier&apos;e Senkronize Et
          </button>
        )}

        <Link
          href="/admin/urunler"
          className="text-taupe hover:text-ink ml-auto text-xs tracking-widest uppercase"
        >
          İptal
        </Link>
      </div>
    </form>
  );
}
