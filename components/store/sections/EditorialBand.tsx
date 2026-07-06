import type { ColorRole } from "@/lib/queries";
import { Reveal } from "@/components/store/Reveal";
import { sectionStyle, HEADING, SECTION_PAD, LABEL_CLASSES } from "./section-style";

interface EditorialBandProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  imageUrl?: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
}

const CTA_CLASSES = `inline-flex items-center gap-2 border-b border-(--sec-fg)/40 pb-0.5 text-xs transition-colors hover:border-(--sec-fg) ${LABEL_CLASSES}`;

export function EditorialBand({
  variant,
  bg,
  fg,
  imageUrl,
  eyebrow,
  title,
  text,
  cta,
}: EditorialBandProps) {
  if (variant === "image_left" || variant === "image_right") {
    return (
      <section style={sectionStyle(bg, fg)}>
        <div
          className={`mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-2 ${variant === "image_right" ? "md:[&>*:first-child]:order-2" : ""}`}
        >
          <div
            className="min-h-[320px]"
            style={
              imageUrl
                ? {
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : { backgroundColor: "var(--sec-fg)", opacity: 0.15 }
            }
          />
          <Reveal className="flex flex-col justify-center px-8 py-16 text-center md:text-left">
            <p className="tracking-widest2 mb-6 text-xs uppercase opacity-60">{eyebrow}</p>
            <h2 className={`font-display mb-6 leading-snug ${HEADING.band}`}>{title}</h2>
            <p className="mb-10 max-w-lg opacity-70">{text}</p>
            <a href="#koleksiyon" className={`self-start ${CTA_CLASSES}`}>
              {cta}
            </a>
          </Reveal>
        </div>
      </section>
    );
  }

  // default: text_only
  return (
    <section className={`px-6 text-center ${SECTION_PAD.loose}`} style={sectionStyle(bg, fg)}>
      <Reveal>
        <p className="tracking-widest2 mb-6 text-xs uppercase opacity-60">{eyebrow}</p>
        <h2 className={`font-display mx-auto mb-6 max-w-2xl leading-snug ${HEADING.band}`}>
          {title}
        </h2>
        <p className="mx-auto mb-10 max-w-lg opacity-70">{text}</p>
        <a href="#koleksiyon" className={CTA_CLASSES}>
          {cta}
        </a>
      </Reveal>
    </section>
  );
}
