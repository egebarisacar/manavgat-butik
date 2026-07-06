import type { CSSProperties } from "react";
import type { ColorRole } from "@/lib/queries";

// Bölüm bg/fg renkleri allow-list'li token adlarından CSS değişkenine çevrilir.
// NEDEN inline style: `bg-${bg}` gibi dinamik Tailwind sınıfları v4 JIT taramasında
// üretilMEZ (literal olmayan sınıf adı) — taupe/linen gibi seçimler sessizce kırılırdı.
// Token adları sanitizeLayoutConfig ile 7 renk rolüne kısıtlıdır; serbest değer giremez.
export function sectionStyle(bg: ColorRole, fg: ColorRole, extra?: CSSProperties): CSSProperties {
  return {
    "--sec-bg": `var(--color-${bg})`,
    "--sec-fg": `var(--color-${fg})`,
    backgroundColor: "var(--sec-bg)",
    color: "var(--sec-fg)",
    ...extra,
  } as CSSProperties;
}

// CTA/buton etiketi: tracking + uppercase tema token'larından gelir
// (fallback'ler mevcut tasarımın birebir karşılığı: 0.1em + uppercase).
export const LABEL_CLASSES =
  "tracking-[var(--tracking-theme,0.1em)] [text-transform:var(--label-transform,uppercase)]";

// Başlık ölçeği: --hs faktörü (sm 0.85 / md 1 / lg 1.15; fallback 1 = mevcut boyutlar).
export const HEADING = {
  // text-5xl md:text-7xl karşılığı (Hero full_image/split)
  xl: "text-[calc(3rem*var(--hs,1))] md:text-[calc(4.5rem*var(--hs,1))]",
  // text-5xl md:text-6xl karşılığı
  lg: "text-[calc(3rem*var(--hs,1))] md:text-[calc(3.75rem*var(--hs,1))]",
  // text-4xl md:text-6xl karşılığı (Hero minimal)
  md: "text-[calc(2.25rem*var(--hs,1))] md:text-[calc(3.75rem*var(--hs,1))]",
  // text-4xl md:text-5xl karşılığı (EditorialBand)
  band: "text-[calc(2.25rem*var(--hs,1))] md:text-[calc(3rem*var(--hs,1))]",
  // text-3xl karşılığı (CollectionSection) — v4 varsayılan satır yüksekliği korunur
  section: "text-[calc(1.875rem*var(--hs,1))] leading-[1.2]",
} as const;

// Yoğunluk: bölüm dikey dolguları --density-scale ile ölçeklenir
// (airy 1.35 / balanced 1 / compact 0.65; fallback 1 = mevcut dolgular).
export const SECTION_PAD = {
  // py-24 karşılığı
  loose: "py-[calc(6rem*var(--density-scale,1))]",
  // py-16 karşılığı
  normal: "py-[calc(4rem*var(--density-scale,1))]",
  // py-12 karşılığı
  tight: "py-[calc(3rem*var(--density-scale,1))]",
  // pb-24 karşılığı
  bottomLoose: "pb-[calc(6rem*var(--density-scale,1))]",
} as const;

// %40 saydam alt çizgi rengi — currentColor üzerinden (border-`${fg}`/40 yerine)
export const UNDERLINE_STYLE: CSSProperties = {
  borderColor: "color-mix(in srgb, currentColor 40%, transparent)",
};
