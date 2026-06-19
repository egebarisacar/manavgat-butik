import type { ColorRole } from "@/lib/queries";

interface FooterCtaProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  shopierUrl?: string | null;
  whatsappNumber?: string | null;
  ctaLabel: string;
}

export function FooterCta({
  variant,
  bg,
  fg,
  shopierUrl,
  whatsappNumber,
  ctaLabel,
}: FooterCtaProps) {
  const showWhatsapp = variant === "shopier_whatsapp" && whatsappNumber;
  const waUrl = whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}` : null;

  return (
    <section className={`bg-${bg} px-6 py-16 text-center`}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        {shopierUrl ? (
          <a
            href={shopierUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`border px-8 py-3 text-xs tracking-widest uppercase transition-colors text-${fg} border-${fg}/30 hover:bg-${fg} hover:text-${bg}`}
          >
            {ctaLabel}
          </a>
        ) : (
          <a
            href="#koleksiyon"
            className={`border px-8 py-3 text-xs tracking-widest uppercase transition-opacity hover:opacity-70 text-${fg} border-${fg}/30`}
          >
            {ctaLabel}
          </a>
        )}
        {showWhatsapp && waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm opacity-70 transition-opacity hover:opacity-100 text-${fg}`}
          >
            WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}
