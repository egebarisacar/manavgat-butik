import { createClient } from "@/lib/supabase/server";
import { AdminFiltersForm } from "@/components/admin/AdminFiltersForm";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function AdminFiltersPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let filters: any[] = [];

  if (isPreview) {
    filters = demoStore.filters;
  } else {
    const sb = await createClient();
    const { data } = await sb.from("filters").select("*, filter_options(*)").order("sort_order");
    filters = data ?? [];
  }

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Filtreler</h1>
      <AdminFiltersForm filters={filters} />
    </div>
  );
}
