import { adminGetAllSiteContent } from "@/lib/queries";
import { SiteContentEditor } from "@/components/admin/SiteContentEditor";

export const metadata = { title: "İçerik Yönetimi — Manavgat Butik" };

export default async function AdminIcerikPage() {
  const rows = await adminGetAllSiteContent();
  return (
    <div>
      <h1 className="font-display text-ink mb-2 text-2xl">İçerik Yönetimi</h1>
      <p className="text-taupe mb-8 text-xs">
        Türkçe metni kaydedin — çeviri pipeline&apos;ı diğer dilleri otomatik günceller.
      </p>
      <SiteContentEditor rows={rows} />
    </div>
  );
}
