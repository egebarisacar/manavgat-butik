import { createClient } from "@/lib/supabase/server";
import { AdminCategoryForm } from "@/components/admin/AdminCategoryForm";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function AdminCategoriesPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cats: any[] = [];

  if (isPreview) {
    cats = demoStore.categories;
  } else {
    const sb = await createClient();
    const { data } = await sb.from("categories").select("*").order("sort_order");
    cats = data ?? [];
  }

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Kategoriler</h1>
      <AdminCategoryForm categories={cats} />
    </div>
  );
}
