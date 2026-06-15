import { z } from "zod";

const RESERVED_FILTER_SLUGS = ["category", "sort", "q", "gender", "fiyat"];

export const FilterSlugSchema = z
  .string()
  .regex(/^[a-z0-9-]+$/, "Slug yalnız küçük harf, rakam ve tire içerebilir")
  .refine((s) => !RESERVED_FILTER_SLUGS.includes(s), { message: "Bu slug rezerve edilmiştir" });

export const LocaleContentSchema = z.object({
  tr: z.string().min(1, "Türkçe alan zorunludur"),
  en: z.string().optional().default(""),
  de: z.string().optional().default(""),
  ru: z.string().optional().default(""),
  uk: z.string().optional().default(""),
});

export const ProductSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: LocaleContentSchema,
  description: LocaleContentSchema,
  price: z.coerce.number().min(0),
  currency: z.string().default("TRY"),
  category_id: z.string().uuid().nullable().optional(),
  gender: z.enum(["kadin", "erkek", "unisex"]).default("unisex"),
  stock_quantity: z.coerce.number().int().min(0).default(10),
  status: z.enum(["draft", "active", "archived"]).default("draft"),
  shopier_url: z.string().url().nullable().optional(),
  images: z.array(z.string()).default([]),
});

export const CategorySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: LocaleContentSchema,
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const FilterSchema = z.object({
  slug: FilterSlugSchema,
  name: LocaleContentSchema,
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const FilterOptionSchema = z.object({
  filter_id: z.string().uuid(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  label: LocaleContentSchema,
  sort_order: z.coerce.number().int().default(0),
});

export const SortOptionSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  label: LocaleContentSchema,
  field: z.enum(["created_at", "price"]),
  direction: z.enum(["asc", "desc"]),
  is_default: z.boolean().default(false),
  is_active: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
});

export const StoreSettingsSchema = z.object({
  shopier_store_url: z.string().url().nullable().optional().or(z.literal("")),
  phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  instagram_url: z.string().url().nullable().optional().or(z.literal("")),
  whatsapp_number: z.string().nullable().optional(),
});

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
