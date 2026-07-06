"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { tContent } from "@/lib/i18n-content";

interface Product {
  id: string;
  slug: string;
  name: Record<string, string>;
  price: number;
  currency: string;
  images: string[];
  shopier_url: string | null;
  created_at?: string;
  stock_quantity?: number;
}

type CardStyle = "bordered" | "borderless" | "overlay";
type ButtonStyle = "outline" | "solid" | "ghost";

interface ProductCardProps {
  product: Product;
  locale: string;
  index?: number;
  cardStyle?: CardStyle;
  buttonStyle?: ButtonStyle;
  whatsappNumber?: string | null;
}

// button_style token'ı → literal sınıflar; "outline" mevcut butonun birebir karşılığı.
const BUY_BUTTON_CLASSES: Record<ButtonStyle, string> = {
  outline:
    "border-charcoal/25 text-charcoal hover:bg-ink hover:text-bone hover:border-ink inline-flex items-center gap-2 border px-5 py-2 text-xs transition-colors",
  solid:
    "bg-ink text-bone hover:bg-charcoal inline-flex items-center gap-2 px-5 py-2 text-xs transition-colors",
  ghost:
    "text-charcoal hover:text-ink border-charcoal/40 hover:border-ink inline-flex items-center gap-2 border-b pb-0.5 text-xs transition-colors",
};

const LABEL =
  "tracking-[var(--tracking-theme,0.1em)] [text-transform:var(--label-transform,uppercase)]";

// Kart görsel oranı --card-ratio token'ından (fallback 3/4 = mevcut tasarım paritesi)
const RATIO = "aspect-[var(--card-ratio,3/4)]";

// "YENİ" rozeti penceresi: son 14 gün
const NEW_WINDOW_MS = 14 * 24 * 60 * 60 * 1000;

function isNewProduct(createdAt?: string): boolean {
  if (!createdAt) return false;
  const ts = new Date(createdAt).getTime();
  return Number.isFinite(ts) && Date.now() - ts < NEW_WINDOW_MS;
}

export function ProductCard({
  product,
  locale,
  index = 0,
  cardStyle = "bordered",
  buttonStyle = "outline",
  whatsappNumber,
}: ProductCardProps) {
  const t = useTranslations();
  const [hover, setHover] = useState(false);

  const displayName = tContent(product.name, locale);
  const coverImg = product.images[0] ?? null;
  const hoverImg = product.images[1] ?? null;
  const activeImg = hover && hoverImg ? hoverImg : coverImg;
  const priceLabel = product.price.toLocaleString("tr-TR", {
    style: "currency",
    currency: product.currency,
  });

  const soldOut = product.stock_quantity === 0;
  const showNew = !soldOut && isNewProduct(product.created_at);
  const detailHref = { pathname: "/urun/[slug]", params: { slug: product.slug } } as const;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manavgatbutik.com";
  const waHref = whatsappNumber
    ? `https://wa.me/${String(whatsappNumber).replace(/\D/g, "")}?text=${encodeURIComponent(
        t("product.whatsappText", {
          name: displayName,
          url: `${siteUrl}/${locale}/urun/${product.slug}`,
        }),
      )}`
    : null;

  const badge = (soldOut || showNew) && (
    <span
      className={`absolute top-2 left-2 z-10 px-2 py-1 text-[10px] tracking-widest uppercase ${
        soldOut ? "bg-ink/80 text-bone" : "bg-bone/90 text-ink"
      }`}
    >
      {soldOut ? t("product.soldOut") : t("product.new")}
    </span>
  );

  const imageBlock = activeImg ? (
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
  );

  const waIconLink = waHref && (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event={`whatsapp-urun-${product.slug}`}
      aria-label={t("product.ask")}
      title={t("product.ask")}
      className="border-charcoal/25 text-charcoal hover:bg-ink hover:text-bone hover:border-ink inline-flex items-center justify-center border p-2 transition-colors"
    >
      <MessageCircle size={14} />
    </a>
  );

  // card_style = overlay: ad/fiyat görselin üzerinde (gradyanla)
  if (cardStyle === "overlay") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.06 }}
        className="group flex flex-col"
      >
        <div
          className={`bg-linen relative ${RATIO} w-full overflow-hidden`}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {badge}
          <Link href={detailHref} className="absolute inset-0" aria-label={displayName}>
            {imageBlock}
          </Link>
          <div className="from-ink/70 pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t to-transparent px-4 pt-12 pb-4">
            <h3 className="font-display text-bone text-base leading-snug">
              <Link href={detailHref} className="pointer-events-auto hover:underline">
                {displayName}
              </Link>
            </h3>
            <p className="text-bone/70 text-sm">{priceLabel}</p>
            {product.shopier_url && !soldOut && (
              <a
                href={product.shopier_url}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event={`satin-al-tiklama-${product.slug}`}
                className={`text-bone border-bone/40 hover:border-bone pointer-events-auto mt-2 inline-flex items-center gap-2 border-b pb-0.5 text-xs transition-colors ${LABEL}`}
              >
                {t("product.buy")}
                <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    );
  }

  // bordered (varsayılan — mevcut tasarım) ve borderless (buton yerine sade bağlantı)
  const buyClasses =
    cardStyle === "borderless"
      ? BUY_BUTTON_CLASSES.ghost
      : (BUY_BUTTON_CLASSES[buttonStyle] ?? BUY_BUTTON_CLASSES.outline);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group flex flex-col"
    >
      {/* Image → ürün detayına gider */}
      <Link
        href={detailHref}
        className={`bg-linen relative block ${RATIO} w-full overflow-hidden`}
        aria-label={displayName}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {badge}
        {imageBlock}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 pt-4 pb-2">
        <h3 className="font-display text-ink text-base leading-snug">
          <Link href={detailHref} className="hover:underline">
            {displayName}
          </Link>
        </h3>
        <p className="text-taupe text-sm">{priceLabel}</p>

        <div className="mt-3 flex items-stretch gap-2">
          {product.shopier_url && !soldOut && (
            <a
              href={product.shopier_url}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event={`satin-al-tiklama-${product.slug}`}
              className={`${buyClasses} ${LABEL}`}
            >
              {t("product.buy")}
              <ArrowUpRight size={12} />
            </a>
          )}
          {waIconLink}
        </div>
      </div>
    </motion.article>
  );
}
