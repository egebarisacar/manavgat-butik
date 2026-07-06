import type { ColorRole } from "@/lib/queries";
import { sectionStyle, HEADING, SECTION_PAD } from "./section-style";

interface HeroProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  imageUrl?: string;
  eyebrow: string;
  title: string;
  sub: string;
}

const coverImage = (url: string): React.CSSProperties => ({
  backgroundImage: `url(${url})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
});

export function Hero({ variant, bg, fg, imageUrl, eyebrow, title, sub }: HeroProps) {
  if (variant === "minimal") {
    return (
      <section className={`px-6 ${SECTION_PAD.loose}`} style={sectionStyle(bg, fg)}>
        <div className="mx-auto max-w-7xl">
          <p className="tracking-widest2 mb-4 text-xs uppercase opacity-60">{eyebrow}</p>
          <h1 className={`font-display mb-4 leading-none ${HEADING.md}`}>{title}</h1>
          <p className="max-w-md text-base opacity-70">{sub}</p>
        </div>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section className="flex min-h-[480px] items-center" style={sectionStyle(bg, fg)}>
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-0 md:grid-cols-2">
          <div className="flex items-center px-6 py-16 md:px-16">
            <div>
              <p className="tracking-widest2 mb-4 text-xs uppercase opacity-60">{eyebrow}</p>
              <h1 className={`font-display mb-4 leading-none ${HEADING.lg}`}>{title}</h1>
              <p className="max-w-sm text-base opacity-70">{sub}</p>
            </div>
          </div>
          <div
            className="min-h-[340px]"
            style={
              imageUrl ? coverImage(imageUrl) : { backgroundColor: "var(--sec-fg)", opacity: 0.15 }
            }
          />
        </div>
      </section>
    );
  }

  // default: full_image — yükseklik --hero-h token'ından (fallback 80vh = parite);
  // görsel ayrı .hero-media katmanında (yavaş zoom animasyonu, globals.css)
  return (
    <section
      className="relative flex h-[var(--hero-h,80vh)] min-h-[520px] items-end overflow-hidden"
      style={sectionStyle(bg, fg)}
    >
      {imageUrl && <div className="hero-media absolute inset-0" style={coverImage(imageUrl)} />}
      <div className="from-charcoal/20 to-charcoal/80 absolute inset-0 z-10 bg-gradient-to-b" />
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-16">
        <p className="tracking-widest2 mb-4 text-xs uppercase opacity-60">{eyebrow}</p>
        <h1 className={`font-display mb-4 leading-none ${HEADING.xl}`}>{title}</h1>
        <p className="max-w-md text-base opacity-70">{sub}</p>
      </div>
    </section>
  );
}
