import { Suspense } from "react";
import type { ColorRole } from "@/lib/queries";
import { CollectionClient } from "@/components/store/CollectionClient";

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
}: CollectionSectionProps) {
  return (
    <section id="koleksiyon" className={`bg-${bg} mx-auto max-w-7xl px-6 pb-24`}>
      <h2 className={`font-display text-${fg} mb-8 text-3xl`}>{title}</h2>
      <Suspense>
        <CollectionClient
          locale={locale}
          products={products}
          categories={categories}
          filters={filters}
          sortOptions={sortOptions}
        />
      </Suspense>
    </section>
  );
}
