import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ShoppingBag } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";

interface FooterProps {
  shopierUrl?: string | null;
  whatsappNumber?: string | null;
  locale?: string;
}

export function Footer({ shopierUrl, locale = "tr" }: FooterProps) {
  const t = useTranslations();
  const typedLocale = locale as AppLocale;

  return (
    <footer className="mt-auto">
      {/* CTA band */}
      <div className="bg-ink text-bone px-6 py-20 text-center">
        <p className="tracking-widest2 text-bone/50 mb-4 text-xs uppercase">
          {t("footer.cta.title")}
        </p>
        <p className="font-display mx-auto mb-8 max-w-xl text-3xl leading-snug md:text-4xl">
          {t("footer.cta.text")}
        </p>
        {shopierUrl && (
          <a
            href={shopierUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-bone/30 text-bone hover:bg-bone hover:text-ink inline-flex items-center gap-2 border px-8 py-3 text-xs tracking-widest uppercase transition-colors"
          >
            <ShoppingBag size={14} />
            {t("shop.cta")}
          </a>
        )}
      </div>

      {/* Legal links */}
      <div className="bg-ink border-bone/10 flex flex-wrap gap-x-5 gap-y-1 border-t px-6 py-3">
        {(["kvkk", "gizlilik", "kullanim", "satis"] as const).map((key) => (
          <Link
            key={key}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            href={`/yasal#${key}` as any}
            locale={typedLocale}
            className="text-bone/25 hover:text-bone/60 text-xs transition-colors"
          >
            {t(`legal.${key}`)}
          </Link>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="bg-ink border-bone/10 flex flex-wrap items-center justify-between gap-2 border-t px-6 py-4">
        <span className="font-display text-bone/40 text-sm">Manavgat Butik</span>
        <span className="text-bone/30 text-xs">
          &copy; {new Date().getFullYear()} {t("footer.rights")}
        </span>
      </div>
    </footer>
  );
}
