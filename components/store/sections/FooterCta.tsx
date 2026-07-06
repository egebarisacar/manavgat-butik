import type { ColorRole, ThemeTokens } from "@/lib/queries";
import { sectionStyle, SECTION_PAD, LABEL_CLASSES } from "./section-style";

type ButtonStyle = NonNullable<ThemeTokens["typography"]>["button_style"];

interface FooterCtaProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  shopierUrl?: string | null;
  whatsappNumber?: string | null;
  ctaLabel: string;
  buttonStyle?: ButtonStyle;
}

// button_style token'ı → JIT-güvenli literal sınıflar (--sec-bg/--sec-fg bölümden gelir)
const BUTTON_CLASSES: Record<NonNullable<ButtonStyle>, string> = {
  outline:
    "border border-(--sec-fg)/30 px-8 py-3 transition-colors hover:bg-(--sec-fg) hover:text-(--sec-bg)",
  solid: "bg-(--sec-fg) text-(--sec-bg) px-8 py-3 transition-opacity hover:opacity-85",
  ghost: "border-b border-(--sec-fg)/40 pb-1 transition-colors hover:border-(--sec-fg)",
};

export function FooterCta({
  variant,
  bg,
  fg,
  shopierUrl,
  whatsappNumber,
  ctaLabel,
  buttonStyle = "outline",
}: FooterCtaProps) {
  const showWhatsapp = variant === "shopier_whatsapp" && whatsappNumber;
  const waUrl = whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}` : null;
  const btnClasses = `text-xs ${LABEL_CLASSES} ${BUTTON_CLASSES[buttonStyle ?? "outline"]}`;

  return (
    <section className={`px-6 text-center ${SECTION_PAD.normal}`} style={sectionStyle(bg, fg)}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        {shopierUrl ? (
          <a href={shopierUrl} target="_blank" rel="noopener noreferrer" className={btnClasses}>
            {ctaLabel}
          </a>
        ) : (
          <a href="#koleksiyon" className={btnClasses}>
            {ctaLabel}
          </a>
        )}
        {showWhatsapp && waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm opacity-70 transition-opacity hover:opacity-100"
          >
            WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}
