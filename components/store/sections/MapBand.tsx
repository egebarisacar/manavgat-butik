import type { ColorRole } from "@/lib/queries";

interface MapBandProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  address?: string;
}

export function MapBand({ variant, bg, fg, address }: MapBandProps) {
  if (variant === "static") {
    return (
      <section className={`bg-${bg} px-6 py-16`}>
        <div className="mx-auto max-w-7xl">
          <p className={`font-display mb-2 text-xl text-${fg}`}>Konum</p>
          <p className={`opacity-70 text-${fg}`}>{address ?? "Kumkoy Mah., Manavgat, Antalya"}</p>
        </div>
      </section>
    );
  }

  // default: embed
  return (
    <section className={`bg-${bg} px-6 py-12`}>
      <div className="mx-auto max-w-7xl">
        <div className="h-64 overflow-hidden grayscale filter">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3183.0!2d31.44!3d36.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ2JzQ4LjAiTiAzMcKwMjYnMjQuMCJF!5e0!3m2!1str!2str!4v1!5m2!1str!2str"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Manavgat Butik konum"
          />
        </div>
      </div>
    </section>
  );
}
