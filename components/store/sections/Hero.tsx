import type { ColorRole } from "@/lib/queries";

interface HeroProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  imageUrl?: string;
  eyebrow: string;
  title: string;
  sub: string;
}

export function Hero({ variant, bg, fg, imageUrl, eyebrow, title, sub }: HeroProps) {
  const bgClass = variant === "full_image" && imageUrl ? `bg-${bg}` : `bg-${bg}`;
  const fgClass = `text-${fg}`;

  if (variant === "minimal") {
    return (
      <section className={`bg-${bg} px-6 py-24`}>
        <div className="mx-auto max-w-7xl">
          <p className={`tracking-widest2 mb-4 text-xs uppercase opacity-60 text-${fg}`}>
            {eyebrow}
          </p>
          <h1 className={`font-display mb-4 text-4xl leading-none md:text-6xl text-${fg}`}>
            {title}
          </h1>
          <p className={`max-w-md text-base opacity-70 text-${fg}`}>{sub}</p>
        </div>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section className={`bg-${bg} flex min-h-[480px] items-center`}>
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-0 md:grid-cols-2">
          <div className="flex items-center px-6 py-16 md:px-16">
            <div>
              <p className={`tracking-widest2 mb-4 text-xs uppercase opacity-60 text-${fg}`}>
                {eyebrow}
              </p>
              <h1 className={`font-display mb-4 text-5xl leading-none md:text-6xl text-${fg}`}>
                {title}
              </h1>
              <p className={`max-w-sm text-base opacity-70 text-${fg}`}>{sub}</p>
            </div>
          </div>
          <div
            className="min-h-[340px]"
            style={
              imageUrl
                ? {
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : { backgroundColor: `var(--color-${bg})`, opacity: 0.4 }
            }
          />
        </div>
      </section>
    );
  }

  // default: full_image
  return (
    <section
      className={`${bgClass} relative flex h-[80vh] min-h-[520px] items-end overflow-hidden`}
      style={
        imageUrl
          ? {
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <div className="from-charcoal/20 to-charcoal/80 absolute inset-0 z-10 bg-gradient-to-b" />
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-16">
        <p className={`tracking-widest2 mb-4 text-xs uppercase opacity-60 ${fgClass}`}>{eyebrow}</p>
        <h1 className={`font-display mb-4 text-5xl leading-none md:text-7xl ${fgClass}`}>
          {title}
        </h1>
        <p className={`max-w-md text-base opacity-70 ${fgClass}`}>{sub}</p>
      </div>
    </section>
  );
}
