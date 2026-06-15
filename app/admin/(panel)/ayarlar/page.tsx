import { createClient } from "@/lib/supabase/server";
import { AdminSettingsForm } from "@/components/admin/AdminSettingsForm";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function AdminSettingsPage() {
  const settings = isPreview
    ? demoStore.storeSettings
    : await (async () => {
        const sb = await createClient();
        const { data } = await sb.from("store_settings").select("*").eq("id", 1).single();
        return data;
      })();

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Mağaza Ayarları</h1>
      <AdminSettingsForm settings={settings} />
    </div>
  );
}
