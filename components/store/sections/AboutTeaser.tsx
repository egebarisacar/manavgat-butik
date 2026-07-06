import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { ColorRole } from "@/lib/queries";
import { sectionStyle, LABEL_CLASSES } from "./section-style";

interface AboutTeaserProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  imageUrl?: string;
  locale: string;
  title: string;
  cta: string;
}

export function AboutTeaser({ variant, bg, fg, imageUrl, locale, title, cta }: AboutTeaserProps) {
  if (variant === "hidden_inline") {
    return null;
  }

  // default: band
  return (
    <section
      className="relative flex min-h-[320px] items-center justify-center overflow-hidden"
      style={sectionStyle(
        bg,
        fg,
        imageUrl
          ? {
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined,
      )}
    >
      {imageUrl && <div className="absolute inset-0 bg-black/40" />}
      <div className={`relative z-10 text-center ${imageUrl ? "text-bone" : ""}`}>
        <h2 className="font-display mb-4 text-4xl">{title}</h2>
        <Link
          href="/hakkimizda"
          locale={locale as AppLocale}
          className={`border-b border-current/40 pb-0.5 text-xs transition-opacity hover:opacity-70 ${LABEL_CLASSES}`}
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}
