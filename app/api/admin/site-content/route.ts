import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const BodySchema = z.object({
  key: z.string().min(1),
  value_tr: z.string(),
});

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

export async function PUT(req: Request) {
  const ctx = await requireStaff();
  if (!ctx) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const parsed = BodySchema.safeParse(await req.json());
  if (!parsed.success)
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });

  const { key, value_tr } = parsed.data;

  const { data: existing } = await ctx.sb
    .from("site_content")
    .select("value")
    .eq("key", key)
    .maybeSingle();

  const merged = { ...(existing?.value ?? {}), tr: value_tr };

  const { error } = await ctx.sb
    .from("site_content")
    .upsert({ key, value: merged }, { onConflict: "key" });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
