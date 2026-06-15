"use client";

import { AdminNav } from "@/components/admin/AdminNav";
import { Eye } from "lucide-react";

interface Props {
  role: string;
  children: React.ReactNode;
}

export function PreviewAdminProvider({ role, children }: Props) {
  function switchRole(next: "owner" | "admin") {
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `preview-role=${next}; path=/; max-age=86400`;
    window.location.reload();
  }

  return (
    <div className="bg-linen flex min-h-screen">
      <AdminNav role={role as "owner" | "admin"} isPreview />
      <div className="flex flex-1 flex-col">
        {/* Preview banner */}
        <div className="bg-clay/10 border-clay/30 flex items-center justify-between gap-4 border-b px-6 py-2">
          <div className="text-clay flex items-center gap-2">
            <Eye size={13} />
            <span className="text-xs font-medium tracking-widest uppercase">
              Önizleme &middot; değişiklikler kalıcı değildir
            </span>
          </div>
          {/* Rol toggle */}
          <div className="flex items-center gap-1">
            <span className="text-taupe mr-2 text-xs tracking-widest uppercase">Rol:</span>
            {(["owner", "admin"] as const).map((r) => (
              <button
                key={r}
                data-testid={`role-toggle-${r}`}
                onClick={() => switchRole(r)}
                className={`border px-3 py-0.5 text-xs tracking-widest uppercase transition-colors ${
                  role === r
                    ? "border-clay text-clay bg-clay/10"
                    : "border-taupe/30 text-taupe hover:border-clay hover:text-clay"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <header className="bg-bone border-sand/60 flex items-center justify-between border-b px-8 py-4">
          <span className="font-display text-ink text-lg">Manavgat Butik — Panel</span>
          <span className="text-taupe text-xs tracking-widest uppercase">
            {role === "owner" ? "Demo Owner" : "Demo Admin"}
          </span>
        </header>
        <main className="flex-1 px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
