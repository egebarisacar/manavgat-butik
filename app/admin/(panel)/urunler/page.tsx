import Link from "next/link";
import Image from "next/image";
import { adminGetProducts } from "@/lib/queries";
import { Plus } from "lucide-react";

const syncColor = { pending: "text-taupe", synced: "text-clay", error: "text-rust" } as const;
const syncLabel = { pending: "Bekliyor", synced: "Senkronize", error: "Hata" } as const;

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allProducts: any[] = await adminGetProducts();

  // Client-side search fallback for preview; server-side filtering for real DB
  const products = q
    ? allProducts.filter((p) => {
        const name = typeof p.name === "object" ? (p.name?.tr ?? "") : String(p.name ?? "");
        return name.toLowerCase().includes(q.toLowerCase());
      })
    : allProducts;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-ink text-2xl">Ürünler</h1>
        <Link
          href="/admin/urunler/yeni"
          className="bg-ink text-bone hover:bg-charcoal flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase transition-colors"
        >
          <Plus size={14} /> Yeni Ürün
        </Link>
      </div>

      {/* Search */}
      <form className="mb-6">
        <input
          name="q"
          defaultValue={q}
          placeholder="Ürün adına göre ara..."
          className="bg-bone border-sand text-ink placeholder-taupe focus:border-clay w-72 border px-4 py-2 text-sm focus:outline-none"
        />
      </form>

      <div className="bg-bone border-sand/60 overflow-x-auto border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-sand/60 text-taupe border-b text-xs tracking-widest uppercase">
              <th className="w-16 px-4 py-3 text-left">Görsel</th>
              <th className="px-4 py-3 text-left">Ad (TR)</th>
              <th className="px-4 py-3 text-right">Fiyat</th>
              <th className="px-4 py-3 text-left">Durum</th>
              <th className="px-4 py-3 text-left">Shopier</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-sand/30 hover:bg-linen border-b transition-colors">
                <td className="px-4 py-3">
                  {p.images?.[0] ? (
                    <Image
                      src={p.images[0]}
                      alt=""
                      width={40}
                      height={52}
                      className="aspect-[3/4] object-cover"
                    />
                  ) : (
                    <div className="bg-linen h-[52px] w-10" />
                  )}
                </td>
                <td className="text-ink px-4 py-3">{(p.name as Record<string, string>)?.tr}</td>
                <td className="text-charcoal px-4 py-3 text-right">
                  {Number(p.price).toLocaleString("tr-TR")} ₺
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs tracking-widest uppercase ${p.status === "active" ? "text-clay" : p.status === "archived" ? "text-sand" : "text-taupe"}`}
                  >
                    {p.status === "active"
                      ? "Yayında"
                      : p.status === "archived"
                        ? "Arşiv"
                        : "Taslak"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs tracking-widest uppercase ${syncColor[p.sync_status as keyof typeof syncColor] ?? "text-taupe"}`}
                  >
                    {syncLabel[p.sync_status as keyof typeof syncLabel] ?? p.sync_status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/urunler/${p.id}`}
                    className="text-taupe hover:text-ink border-taupe/40 border-b text-xs tracking-widest uppercase"
                  >
                    Düzenle
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="text-taupe py-12 text-center text-sm">Ürün bulunamadı.</p>
        )}
      </div>
    </div>
  );
}
