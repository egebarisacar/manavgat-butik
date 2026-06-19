import type { ColorRole } from "@/lib/queries";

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
      <section className={`bg-${bg}`}>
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
                : { backgroundColor: `var(--color-${bg})`, opacity: 0.3 }
            }
          />
          <div className="flex flex-col justify-center px-8 py-16 text-center md:text-left">
            <p className={`tracking-widest2 mb-6 text-xs uppercase opacity-60 text-${fg}`}>
              {eyebrow}
            </p>
            <h2 className={`font-display mb-6 text-4xl leading-snug md:text-5xl text-${fg}`}>
              {title}
            </h2>
            <p className={`mb-10 max-w-lg opacity-70 text-${fg}`}>{text}</p>
            <a
              href="#koleksiyon"
              className={`text-${fg} border-${fg}/40 hover:border-${fg} inline-flex items-center gap-2 self-start border-b pb-0.5 text-xs tracking-widest uppercase transition-colors`}
            >
              {cta}
            </a>
          </div>
        </div>
      </section>
    );
  }

  // default: text_only
  return (
    <section className={`bg-${bg} px-6 py-24 text-center`}>
      <p className={`tracking-widest2 mb-6 text-xs uppercase opacity-60 text-${fg}`}>{eyebrow}</p>
      <h2
        className={`font-display mx-auto mb-6 max-w-2xl text-4xl leading-snug md:text-5xl text-${fg}`}
      >
        {title}
      </h2>
      <p className={`mx-auto mb-10 max-w-lg opacity-70 text-${fg}`}>{text}</p>
      <a
        href="#koleksiyon"
        className={`text-${fg} border-${fg}/40 hover:border-${fg} inline-flex items-center gap-2 border-b pb-0.5 text-xs tracking-widest uppercase transition-colors`}
      >
        {cta}
      </a>
    </section>
  );
}
