import { cookies } from "next/headers";
import { PreviewAdminProvider } from "@/components/admin/PreviewAdminProvider";

export const metadata = { title: "Manavgat Butik — Yönetim Paneli" };

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";
const VALID_ROLES = ["owner", "admin"] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (isPreview) {
    // B3: Cookie yoksa varsayılan 'owner' — login yönlendirmesi YOK
    const cookieStore = await cookies();
    const raw = cookieStore.get("preview-role")?.value;
    const demoRole =
      raw && VALID_ROLES.includes(raw as "owner" | "admin") ? (raw as "owner" | "admin") : "owner";

    return <PreviewAdminProvider role={demoRole}>{children}</PreviewAdminProvider>;
  }

  // B4 — Gerçek (canlı) dal: Supabase auth KALDIRILDI (kullanıcı kararı 2026-06-11).
  // Canlıda tüm yazma işlemleri RLS gereği staff JWT olmadan zaten çalışmaz
  // (veri güvenliği düşmez); ancak panel işlevsizdir. Kullanıcı yeni yöntemi
  // (Cloudflare Access / Basic Auth / VPN vb.) seçince burası güncellenir.
  return (
    <div className="bg-linen flex min-h-screen items-center justify-center">
      <div className="max-w-md px-8 text-center">
        <p className="font-display text-ink mb-4 text-2xl">Yönetim Paneli</p>
        <p className="text-taupe text-sm leading-relaxed">
          Yönetim erişimi henüz yapılandırılmadı. Önizleme için{" "}
          <code className="bg-sand/40 rounded px-1 py-0.5 text-xs">./RUN_PREVIEW.sh</code> komutunu
          kullanın.
        </p>
      </div>
    </div>
  );
}
