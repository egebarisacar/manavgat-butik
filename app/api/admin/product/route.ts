import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ProductSchema } from "@/lib/validations";
import { syncProduct } from "@/lib/sync-product";

async function requireStaff() {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single();
  if (!profile?.role || !["admin", "owner"].includes(profile.role)) return null;
  return { user, sb };
}

export async function POST(req: NextRequest) {
  const ctx = await requireStaff();
  if (!ctx) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = ProductSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

  const { filter_option_ids, ...productData } = {
    ...parsed.data,
    ...(body.filter_option_ids ? { filter_option_ids: body.filter_option_ids } : {}),
  } as typeof parsed.data & { filter_option_ids?: string[] };

  const { data: product, error } = await ctx.sb
    .from("products")
    .insert(productData)
    .select("id")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  if (filter_option_ids?.length) {
    await ctx.sb
      .from("product_filter_options")
      .insert(
        filter_option_ids.map((foid) => ({ product_id: product.id, filter_option_id: foid })),
      );
  }

  // Do NOT sync here — images are empty at create time.
  // ProductForm will PUT to update images, which triggers sync with real image URLs.
  return NextResponse.json({ id: product.id });
}

export async function PUT(req: NextRequest) {
  const ctx = await requireStaff();
  if (!ctx) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const { id, filter_option_ids, ...rest } = body as {
    id: string;
    filter_option_ids?: string[];
  } & Record<string, unknown>;
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const parsed = ProductSchema.partial().safeParse(rest);
  if (!parsed.success)
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

  const { error } = await ctx.sb.from("products").update(parsed.data).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  if (filter_option_ids !== undefined) {
    await ctx.sb.from("product_filter_options").delete().eq("product_id", id);
    if (filter_option_ids.length) {
      await ctx.sb
        .from("product_filter_options")
        .insert(filter_option_ids.map((foid) => ({ product_id: id, filter_option_id: foid })));
    }
  }

  // Sync after update (non-blocking, images are already committed at this point)
  syncProduct(id).catch(() => {});

  return NextResponse.json({ id });
}
