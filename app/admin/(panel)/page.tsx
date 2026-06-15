import { createClient } from "@/lib/supabase/server";
import { AlertTriangle } from "lucide-react";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function AdminDashboard() {
  let draftCount = 0;
  let activeCount = 0;
  let archCount = 0;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let syncErrors: any[] = [];

  if (isPreview) {
    const products = demoStore.products;
    activeCount = products.filter((p) => (p.status ?? "active") === "active").length;
    draftCount = products.filter((p) => p.status === "draft").length;
    archCount = products.filter((p) => p.status === "archived").length;
    syncErrors = products.filter((p) => p.sync_status === "error");
  } else {
    const sb = await createClient();
    const [{ count: d }, { count: a }, { count: ar }, { data: se }] = await Promise.all([
      sb.from("products").select("*", { count: "exact", head: true }).eq("status", "draft"),
      sb.from("products").select("*", { count: "exact", head: true }).eq("status", "active"),
      sb.from("products").select("*", { count: "exact", head: true }).eq("status", "archived"),
      sb.from("products").select("id, name, sync_error").eq("sync_status", "error").limit(10),
    ]);
    draftCount = d ?? 0;
    activeCount = a ?? 0;
    archCount = ar ?? 0;
    syncErrors = se ?? [];
  }

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Özet</h1>

      <div className="mb-10 grid grid-cols-3 gap-4">
        {[
          { label: "Yayında", count: activeCount, color: "text-clay" },
          { label: "Taslak", count: draftCount, color: "text-taupe" },
          { label: "Arşiv", count: archCount, color: "text-sand" },
        ].map((s) => (
          <div key={s.label} className="bg-bone border-sand/60 border p-6">
            <p className="text-taupe mb-2 text-xs tracking-widest uppercase">{s.label}</p>
            <p className={`font-display text-4xl ${s.color}`}>{s.count}</p>
          </div>
        ))}
      </div>

      {syncErrors.length > 0 && (
        <div>
          <h2 className="text-taupe mb-4 flex items-center gap-2 text-sm tracking-widest uppercase">
            <AlertTriangle size={14} className="text-rust" />
            Senkronizasyon Hataları
          </h2>
          <div className="flex flex-col gap-2">
            {syncErrors.map((p) => (
              <div
                key={p.id}
                className="bg-bone border-rust/20 flex items-start justify-between gap-4 border p-4"
              >
                <div>
                  <p className="text-ink text-sm font-medium">
                    {(p.name as Record<string, string>)?.tr ?? p.id}
                  </p>
                  <p className="text-rust mt-0.5 text-xs">{p.sync_error}</p>
                </div>
                <a
                  href={`/admin/urunler/${p.id}`}
                  className="text-taupe hover:text-ink border-taupe/40 border-b text-xs tracking-widest whitespace-nowrap uppercase"
                >
                  Düzenle
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
