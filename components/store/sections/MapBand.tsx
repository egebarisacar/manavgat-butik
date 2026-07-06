import type { ColorRole } from "@/lib/queries";
import { sectionStyle, SECTION_PAD } from "./section-style";

interface MapBandProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  address?: string | null;
  title: string;
}

export function MapBand({ variant, bg, fg, address, title }: MapBandProps) {
  if (variant === "static") {
    return (
      <section className={`px-6 ${SECTION_PAD.normal}`} style={sectionStyle(bg, fg)}>
        <div className="mx-auto max-w-7xl">
          <p className="font-display mb-2 text-xl">{title}</p>
          <p className="opacity-70">{address ?? "Kumköy Mah., Manavgat, Antalya"}</p>
        </div>
      </section>
    );
  }

  // default: embed
  return (
    <section className={`px-6 ${SECTION_PAD.tight}`} style={sectionStyle(bg, fg)}>
      <div className="mx-auto max-w-7xl">
        <div className="h-64 overflow-hidden grayscale filter">
          <iframe
            src="https://www.google.com/maps?q=Kumk%C3%B6y%2C+Manavgat%2C+Antalya&z=14&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={title}
          />
        </div>
      </div>
    </section>
  );
}
