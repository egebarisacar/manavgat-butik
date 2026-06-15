import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminUsersPanel } from "@/components/admin/AdminUsersPanel";
import { demoStore } from "@/lib/preview/admin-demo";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export default async function AdminUsersPage() {
  if (isPreview) {
    // Demo admin can view users; owner role is excluded per business rule
    // In preview, show demo users list
    return (
      <div>
        <h1 className="font-display text-ink mb-8 text-2xl">Kullanıcılar</h1>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <AdminUsersPanel profiles={demoStore.users as any[]} />
      </div>
    );
  }

  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/admin");

  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single();
  // Only admin role can access this page
  if (profile?.role !== "admin") redirect("/admin");

  const { data: profiles } = await sb
    .from("profiles")
    .select("id, email, full_name, role, created_at")
    .order("created_at");

  return (
    <div>
      <h1 className="font-display text-ink mb-8 text-2xl">Kullanıcılar</h1>
      <AdminUsersPanel profiles={profiles ?? []} />
    </div>
  );
}
