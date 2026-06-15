// YALNIZ server — service role key kullanılır
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function requireAdmin() {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") return null;
  return user;
}

// Invite new user
export async function POST(req: NextRequest) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { email, role } = await req.json();
  if (!email || !role)
    return NextResponse.json({ error: "email and role required" }, { status: 400 });

  const admin = createAdminClient();
  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    email_confirm: true,
    password: Math.random().toString(36).slice(-12) + "Aa1!", // temporary
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await admin.from("profiles").update({ role }).eq("id", created.user.id);
  const { data: profile } = await admin
    .from("profiles")
    .select("*")
    .eq("id", created.user.id)
    .single();

  return NextResponse.json({ profile });
}

// Update role
export async function PATCH(req: NextRequest) {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id, role } = await req.json();
  const admin = createAdminClient();
  await admin
    .from("profiles")
    .update({ role: role || null })
    .eq("id", id);
  return NextResponse.json({ ok: true });
}
