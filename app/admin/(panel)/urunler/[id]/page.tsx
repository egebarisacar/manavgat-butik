import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/ProductForm";
import { adminGetProductById } from "@/lib/queries";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let product: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cats: any[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let filters: any[] = [];

  if (isPreview) {
    product = adminGetProductById(id);
    cats = demoStore.categories;
    filters = demoStore.filters;
  } else {
    const sb = await createClient();
    const [{ data: p }, { data: c }, { data: f }] = await Promise.all([
      sb
        .from("products")
        .select(`*, product_filter_options(filter_option_id)`)
        .eq("id", id)
        .single(),
      sb.from("categories").select("id,slug,name").order("sort_order"),
      sb
        .from("filters")
        .select("id,slug,name,filter_options(id,slug,label,filter_id)")
        .eq("is_active", true)
        .order("sort_order"),
    ]);
    product = p;
    cats = c ?? [];
    filters = f ?? [];
  }

  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">
        Ürün Düzenle —{" "}
        <span className="text-taupe">{(product.name as Record<string, string>)?.tr}</span>
      </h1>
      <ProductForm
        initialData={product}
        categories={cats}
        filters={filters as Parameters<typeof ProductForm>[0]["filters"]}
        productId={id}
      />
    </div>
  );
}
