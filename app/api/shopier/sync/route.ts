import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createProduct, updateProduct, deleteProduct } from "@/lib/shopier";

export async function POST(req: NextRequest) {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single();
  if (!profile?.role || !["admin", "owner"].includes(profile.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { productId } = await req.json();
  if (!productId) return NextResponse.json({ error: "productId required" }, { status: 400 });

  const { data: product, error: pe } = await sb
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();
  if (pe || !product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

  const payload = {
    nameTr: (product.name as Record<string, string>)?.tr ?? "",
    descriptionTr: (product.description as Record<string, string>)?.tr ?? "",
    price: Number(product.price),
    stockQuantity: product.stock_quantity,
    imageUrls: (product.images as string[]).slice(0, 5),
  };

  try {
    let shopierData;
    if (product.shopier_product_id) {
      shopierData = await updateProduct(product.shopier_product_id, payload);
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

    return NextResponse.json({ ok: true, shopierUrl: shopierData.url });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await sb
      .from("products")
      .update({
        sync_status: "error",
        sync_error: msg,
      })
      .eq("id", productId);
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}

export async function DELETE(req: NextRequest) {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single();
  if (!profile?.role || !["admin", "owner"].includes(profile.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { productId } = await req.json();
  const { data: product } = await sb
    .from("products")
    .select("shopier_product_id")
    .eq("id", productId)
    .single();
  if (product?.shopier_product_id) {
    try {
      await deleteProduct(product.shopier_product_id);
    } catch {
      /* best-effort */
    }
  }
  return NextResponse.json({ ok: true });
}
