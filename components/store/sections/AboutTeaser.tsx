import Link from "next/link";
import type { ColorRole } from "@/lib/queries";

interface AboutTeaserProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  imageUrl?: string;
  locale: string;
}

export function AboutTeaser({ variant, bg, fg, imageUrl, locale }: AboutTeaserProps) {
  if (variant === "hidden_inline") {
    return null;
  }

  // default: band
  return (
    <section
      className={`bg-${bg} relative flex min-h-[320px] items-center justify-center overflow-hidden`}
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
      {imageUrl && <div className="absolute inset-0 bg-black/40" />}
      <div className="relative z-10 text-center">
        <h2 className={`font-display mb-4 text-4xl text-${imageUrl ? "bone" : fg}`}>Hakkimizda</h2>
        <Link
          href={`/${locale}/hakkimizda`}
          className={`border-b pb-0.5 text-xs tracking-widest uppercase transition-opacity hover:opacity-70 text-${imageUrl ? "bone" : fg} border-${imageUrl ? "bone" : fg}/40`}
        >
          Daha Fazla
        </Link>
      </div>
    </section>
  );
}
