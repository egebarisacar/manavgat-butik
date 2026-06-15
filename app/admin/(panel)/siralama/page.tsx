import { createClient } from "@/lib/supabase/server";
import { AdminSortForm } from "@/components/admin/AdminSortForm";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function AdminSortPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let opts: any[] = [];

  if (isPreview) {
    opts = demoStore.sortOptions;
  } else {
    const sb = await createClient();
    const { data } = await sb.from("sort_options").select("*").order("sort_order");
    opts = data ?? [];
  }

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Sıralama Seçenekleri</h1>
      <AdminSortForm options={opts} />
    </div>
  );
}
