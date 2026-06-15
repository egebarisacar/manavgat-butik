"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { tContent } from "@/lib/i18n-content";

interface Product {
  id: string;
  slug: string;
  name: Record<string, string>;
  price: number;
  currency: string;
  images: string[];
  shopier_url: string | null;
}

interface ProductCardProps {
  product: Product;
  locale: string;
  index?: number;
}

export function ProductCard({ product, locale, index = 0 }: ProductCardProps) {
  const t = useTranslations();
  const [hover, setHover] = useState(false);

  const displayName = tContent(product.name, locale);
  const coverImg = product.images[0] ?? null;
  const hoverImg = product.images[1] ?? null;
  const activeImg = hover && hoverImg ? hoverImg : coverImg;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group flex flex-col"
    >
      {/* Image */}
      <div
        className="bg-linen relative aspect-[3/4] w-full overflow-hidden"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {activeImg ? (
          <Image
            src={activeImg}
            alt={displayName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="text-taupe absolute inset-0 flex items-center justify-center text-xs tracking-widest">
            {t("product.noImage")}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 pt-4 pb-2">
        <h3 className="font-display text-ink text-base leading-snug">{displayName}</h3>
        <p className="text-taupe text-sm">
          {product.price.toLocaleString("tr-TR", { style: "currency", currency: product.currency })}
        </p>

        {product.shopier_url && (
          <a
            href={product.shopier_url}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event={`satin-al-tiklama-${product.slug}`}
            className="border-charcoal/25 text-charcoal hover:bg-ink hover:text-bone hover:border-ink mt-3 inline-flex items-center gap-2 self-start border px-5 py-2 text-xs tracking-widest uppercase transition-colors"
          >
            {t("product.buy")}
            <ArrowUpRight size={12} />
          </a>
        )}
      </div>
    </motion.article>
  );
}
