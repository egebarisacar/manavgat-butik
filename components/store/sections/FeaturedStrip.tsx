import type { LayoutConfig, ProductRow, ThemeTokens } from "@/lib/queries";
import { ProductCard } from "@/components/store/ProductCard";
import { Reveal } from "@/components/store/Reveal";
import { HEADING, SECTION_PAD } from "./section-style";

interface FeaturedStripProps {
  eyebrow: string;
  title: string;
  locale: string;
  products: ProductRow[];
  whatsappNumber?: string | null;
  cardStyle?: LayoutConfig["card_style"];
  buttonStyle?: NonNullable<ThemeTokens["typography"]>["button_style"];
}

// Öne çıkan ürünler şeridi — Studio'da "Öne çıkan" işaretlenen ürün varsa
// koleksiyon bölümünün hemen üstünde görünür; hiç yoksa render edilmez.
export function FeaturedStrip({
  eyebrow,
  title,
  locale,
  products,
  whatsappNumber,
  cardStyle = "bordered",
  buttonStyle = "outline",
}: FeaturedStripProps) {
  if (!products.length) return null;

  return (
    <section className={`mx-auto max-w-7xl px-6 ${SECTION_PAD.normal}`}>
      <Reveal>
        <p className="tracking-widest2 text-taupe mb-3 text-xs uppercase">{eyebrow}</p>
        <h2 className={`font-display ${HEADING.section}`}>{title}</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {products.slice(0, 4).map((p, i) => (
          <ProductCard
            key={p.id}
            product={p as Parameters<typeof ProductCard>[0]["product"]}
            locale={locale}
            index={i}
            cardStyle={cardStyle}
            buttonStyle={buttonStyle}
            whatsappNumber={whatsappNumber}
          />
        ))}
      </div>
    </section>
  );
}
