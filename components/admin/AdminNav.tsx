"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tag,
  Filter,
  ArrowUpDown,
  Settings,
  Users,
  FileText,
} from "lucide-react";

interface Props {
  role: "admin" | "owner";
  isPreview?: boolean;
}

const navItems = [
  { href: "/admin", label: "Özet", icon: LayoutDashboard },
  { href: "/admin/urunler", label: "Ürünler", icon: Package },
  { href: "/admin/kategoriler", label: "Kategoriler", icon: Tag },
  { href: "/admin/filtreler", label: "Filtreler", icon: Filter },
  { href: "/admin/siralama", label: "Sıralama", icon: ArrowUpDown },
  { href: "/admin/icerik", label: "İçerik", icon: FileText },
  { href: "/admin/ayarlar", label: "Ayarlar", icon: Settings },
];

export function AdminNav({ role, isPreview }: Props) {
  const pathname = usePathname();

  return (
    <nav className="bg-ink text-bone flex min-h-screen w-56 flex-col py-8" data-testid="admin-nav">
      <div className="mb-8 px-6">
        <span className="font-display text-xl">Manavgat Butik</span>
      </div>

      <div className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors ${
              pathname === href
                ? "bg-bone/10 text-bone"
                : "text-bone/60 hover:text-bone hover:bg-bone/5"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}

        {role === "admin" && (
          <Link
            href="/admin/kullanicilar"
            data-testid="admin-users-link"
            className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors ${
              pathname === "/admin/kullanicilar"
                ? "bg-bone/10 text-bone"
                : "text-bone/60 hover:text-bone hover:bg-bone/5"
            }`}
          >
            <Users size={16} />
            Kullanıcılar
          </Link>
        )}
      </div>

      {/* Logout — yalnız gerçek (canlı) modda gösterilir */}
      {!isPreview && (
        <div className="border-bone/10 mt-4 border-t px-3 pt-4">
          <span className="text-bone/30 flex items-center gap-3 px-3 py-2.5 text-sm select-none">
            Yönetim
          </span>
        </div>
      )}
    </nav>
  );
}
