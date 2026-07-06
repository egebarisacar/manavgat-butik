import Link from "next/link";
import type { ColorRole } from "@/lib/queries";
import { tContent } from "@/lib/i18n-content";
import { sectionStyle, SECTION_PAD } from "./section-style";

interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
}

interface CategoryTilesProps {
  variant: string;
  bg: ColorRole;
  fg: ColorRole;
  categories: Category[];
  locale: string;
  tileImages?: Record<string, string>;
}

const TILE_KEYS = ["tile_1", "tile_2", "tile_3"] as const;

const coverImage = (url: string): React.CSSProperties => ({
  backgroundImage: `url(${url})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
});

export function CategoryTiles({
  variant,
  bg,
  fg,
  categories,
  locale,
  tileImages = {},
}: CategoryTilesProps) {
  const items = categories.slice(0, 3);

  if (variant === "text") {
    return (
      <section
        className={`mx-auto max-w-7xl px-6 ${SECTION_PAD.normal}`}
        style={sectionStyle(bg, fg)}
      >
        <div className="grid grid-cols-3 gap-4">
          {items.map((cat) => (
            <Link
              key={cat.id}
              href={`?category=${cat.slug}#koleksiyon`}
              className="border p-8 text-center transition-opacity hover:opacity-70"
              style={{ borderColor: "currentcolor" }}
            >
              <span className="font-display text-xl">{tContent(cat.name, locale)}</span>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  if (variant === "overlay") {
    return (
      <section
        className={`mx-auto max-w-7xl px-6 ${SECTION_PAD.normal}`}
        style={sectionStyle(bg, fg)}
      >
        <div className="grid grid-cols-3 gap-4">
          {items.map((cat, i) => {
            const imgUrl = tileImages[TILE_KEYS[i]] ?? undefined;
            return (
              <Link
                key={cat.id}
                href={`?category=${cat.slug}#koleksiyon`}
                className="group relative flex aspect-[4/5] items-end overflow-hidden p-6"
                style={imgUrl ? coverImage(imgUrl) : undefined}
              >
                <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
                <span className="font-display text-bone relative z-10 text-xl">
                  {tContent(cat.name, locale)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    );
  }

  // default: image
  return (
    <section
      className={`mx-auto max-w-7xl px-6 ${SECTION_PAD.normal}`}
      style={sectionStyle(bg, fg)}
    >
      <div className="grid grid-cols-3 gap-4">
        {items.map((cat, i) => {
          const imgUrl = tileImages[TILE_KEYS[i]] ?? undefined;
          return (
            <Link
              key={cat.id}
              href={`?category=${cat.slug}#koleksiyon`}
              className="group relative flex aspect-[4/5] items-end overflow-hidden p-6"
              style={imgUrl ? coverImage(imgUrl) : undefined}
            >
              <div className="bg-ink/20 group-hover:bg-ink/30 absolute inset-0 transition-colors" />
              <span className="font-display relative z-10 text-xl">
                {tContent(cat.name, locale)}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
