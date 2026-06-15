"use client";

import Link from "next/link";

// Sol altta sabit konumlu, zarif bir "ÖNİZLEME" rozeti.
// Yalnız NEXT_PUBLIC_PREVIEW=1 iken app/[locale]/layout.tsx tarafından render edilir.
export function PreviewBadge() {
  return (
    <div
      className="bg-bone border-sand fixed bottom-4 left-4 z-50 flex items-center gap-3 border px-3 py-1.5"
      aria-hidden="true"
    >
      <span className="text-taupe text-[10px] tracking-[0.18em] uppercase">
        ÖNİZLEME — ÖRNEK VERİLER
      </span>
      <Link
        href="/admin"
        className="text-clay hover:text-ink border-sand/60 border-l pl-3 text-[10px] tracking-[0.15em] uppercase transition-colors"
      >
        Admin Demo
      </Link>
    </div>
  );
}
