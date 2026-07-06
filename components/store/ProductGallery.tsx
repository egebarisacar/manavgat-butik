"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryLabels {
  zoom: string;
  close: string;
  prev: string;
  next: string;
  noImage: string;
}

interface ProductGalleryProps {
  images: string[];
  alt: string;
  labels: GalleryLabels;
}

// Ürün detay galerisi: büyük görsel + küçük resim şeridi + tam ekran lightbox.
// Bağımlılıksız (yalnız next/image + lucide); ESC/ok tuşları desteklenir.
export function ProductGallery({ images, alt, labels }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const count = images.length;

  const prev = useCallback(() => setActive((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, prev, next]);

  if (count === 0) {
    return (
      <div className="bg-linen text-taupe flex aspect-[var(--card-ratio,3/4)] w-full items-center justify-center text-xs tracking-widest uppercase">
        {labels.noImage}
      </div>
    );
  }

  return (
    <div>
      {/* Ana görsel — tıklayınca lightbox */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={labels.zoom}
        className="bg-linen relative block aspect-[var(--card-ratio,3/4)] w-full cursor-zoom-in overflow-hidden"
      >
        <Image
          src={images[active]}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </button>

      {/* Küçük resimler */}
      {count > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={`${img}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${alt} ${i + 1}/${count}`}
              className={`relative h-20 w-16 shrink-0 overflow-hidden border transition-colors ${
                i === active ? "border-ink" : "border-sand hover:border-taupe"
              }`}
            >
              <Image src={img} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {open && (
        <div
          className="bg-ink/95 fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={labels.close}
            className="text-bone/70 hover:text-bone absolute top-5 right-5 z-10 p-2 transition-colors"
          >
            <X size={22} />
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={labels.prev}
                className="text-bone/70 hover:text-bone absolute left-3 z-10 p-2 transition-colors"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={labels.next}
                className="text-bone/70 hover:text-bone absolute right-3 z-10 p-2 transition-colors"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}
          <div className="pointer-events-none relative h-[85vh] w-[90vw]">
            <Image src={images[active]} alt={alt} fill sizes="90vw" className="object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
