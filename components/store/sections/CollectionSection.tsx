import { Suspense } from "react";
import type { ColorRole, LayoutConfig, ThemeTokens } from "@/lib/queries";
import { CollectionClient } from "@/components/store/CollectionClient";
import { Reveal } from "@/components/store/Reveal";
import { sectionStyle, HEADING, SECTION_PAD } from "./section-style";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecord = any;

interface CollectionSectionProps {
  bg: ColorRole;
  fg: ColorRole;
  locale: string;
  products: AnyRecord[];
  categories: AnyRecord[];
  filters: AnyRecord[];
  sortOptions: AnyRecord[];
  title: string;
  gridCols?: LayoutConfig["grid_cols"];
  cardStyle?: LayoutConfig["card_style"];
  buttonStyle?: NonNullable<ThemeTokens["typography"]>["button_style"];
  whatsappNumber?: string | null;
}

export function CollectionSection({
  bg,
  fg,
  locale,
  products,
  categories,
  filters,
  sortOptions,
  title,
  gridCols = 3,
  cardStyle = "bordered",
  buttonStyle = "outline",
  whatsappNumber,
}: CollectionSectionProps) {
  return (
    <section
      id="koleksiyon"
      className={`mx-auto max-w-7xl px-6 ${SECTION_PAD.bottomLoose}`}
      style={sectionStyle(bg, fg)}
    >
      <Reveal>
        <h2 className={`font-display mb-8 ${HEADING.section}`}>{title}</h2>
      </Reveal>
      <Suspense>
        <CollectionClient
          locale={locale}
          products={products}
          categories={categories}
          filters={filters}
          sortOptions={sortOptions}
          gridCols={gridCols}
          cardStyle={cardStyle}
          buttonStyle={buttonStyle}
          whatsappNumber={whatsappNumber}
        />
      </Suspense>
    </section>
  );
}
