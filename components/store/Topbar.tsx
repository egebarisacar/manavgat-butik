"use client";

import { useTranslations } from "next-intl";
import { ShoppingBag } from "lucide-react";

interface TopbarProps {
  shopierUrl?: string | null;
  // Studio İçerik sekmesindeki "announcement" anahtarından gelen duyuru;
  // boşsa sözlükteki varsayılan metin gösterilir.
  announcement?: string;
}

export function Topbar({ shopierUrl, announcement }: TopbarProps) {
  const t = useTranslations();

  if (!shopierUrl) return null;

  return (
    <div className="bg-ink text-bone flex w-full items-center justify-between gap-4 px-6 py-2 text-xs tracking-widest uppercase">
      <span className="text-bone/70 flex-1 text-center tracking-[0.15em]">
        {announcement ?? t("topbar.text")}
      </span>
      <a
        href={shopierUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-bone hover:text-sand flex items-center gap-1.5 whitespace-nowrap transition-colors"
      >
        <ShoppingBag size={13} />
        <span>{t("shop.cta")}</span>
      </a>
    </div>
  );
}
