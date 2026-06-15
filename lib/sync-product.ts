// Direct Shopier sync — replaces fragile self-HTTP-fetch via NEXT_PUBLIC_SITE_URL.
// Uses admin client so no session cookie is required. (PLAN B8)
// Always resolves (best-effort); updates sync_status in DB.
import { createAdminClient } from "@/lib/supabase/admin";
import { createProduct, updateProduct } from "@/lib/shopier";

export async function syncProduct(productId: string): Promise<void> {
  const sb = createAdminClient();
  try {
    const { data: product } = await sb
      .from("products")
      .select("id, name, description, price, stock_quantity, images, shopier_product_id")
      .eq("id", productId)
      .single();
    if (!product) return;

    const payload = {
      nameTr: (product.name as Record<string, string>)?.tr ?? "",
      descriptionTr: (product.description as Record<string, string>)?.tr ?? "",
      price: Number(product.price),
      stockQuantity: product.stock_quantity as number,
      imageUrls: ((product.images as string[]) ?? []).slice(0, 5),
    };

    let shopierData;
    if (product.shopier_product_id) {
      shopierData = await updateProduct(product.shopier_product_id as string, payload);
    } else {
      shopierData = await createProduct(payload);
    }

    await sb
      .from("products")
      .update({
        shopier_product_id: shopierData.id,
        shopier_url: shopierData.url,
        sync_status: "synced",
        sync_error: null,
      })
      .eq("id", productId);
  } catch (err) {
    try {
      await sb
        .from("products")
        .update({
          sync_status: "error",
          sync_error: err instanceof Error ? err.message : String(err),
        })
        .eq("id", productId);
    } catch {
      // double-fault: ignore
    }
  }
}
