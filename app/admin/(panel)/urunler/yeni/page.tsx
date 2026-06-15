import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/ProductForm";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function NewProductPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cats: any[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let filters: any[] = [];

  if (isPreview) {
    cats = demoStore.categories;
    filters = demoStore.filters;
  } else {
    const sb = await createClient();
    const [{ data: c }, { data: f }] = await Promise.all([
      sb.from("categories").select("id,slug,name").order("sort_order"),
      sb
        .from("filters")
        .select("id,slug,name,filter_options(id,slug,label,filter_id)")
        .eq("is_active", true)
        .order("sort_order"),
    ]);
    cats = c ?? [];
    filters = f ?? [];
  }

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Yeni Ürün</h1>
      <ProductForm
        categories={cats}
        filters={filters as Parameters<typeof ProductForm>[0]["filters"]}
      />
    </div>
  );
}
