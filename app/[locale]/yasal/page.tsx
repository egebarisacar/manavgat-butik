import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getStoreSettings, getSiteContentBulk } from "@/lib/queries";
import { tContent } from "@/lib/i18n-content";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

interface Props {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return { title: `${t("legal.title")} — Manavgat Butik` };
}

const LEGAL_KEYS = ["legal.kvkk", "legal.gizlilik", "legal.kullanim", "legal.satis"];

export default async function YasalPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const [settings, contentMap] = await Promise.all([
    getStoreSettings(),
    getSiteContentBulk(LEGAL_KEYS),
  ]);

  const sections: Array<{
    id: string;
    titleKey: keyof (typeof import("../../../messages/tr.json"))["legal"];
    dbKey: string;
  }> = [
    { id: "kvkk", titleKey: "kvkk", dbKey: "legal.kvkk" },
    { id: "gizlilik", titleKey: "gizlilik", dbKey: "legal.gizlilik" },
    { id: "kullanim", titleKey: "kullanim", dbKey: "legal.kullanim" },
    { id: "satis", titleKey: "satis", dbKey: "legal.satis" },
  ];

  return (
    <>
      {/* Banner */}
      <section className="bg-charcoal flex h-56 items-center px-6">
        <div className="mx-auto w-full max-w-7xl">
          <p className="tracking-widest2 text-bone/50 mb-3 text-xs uppercase">
            {t("legal.eyebrow")}
          </p>
          <h1 className="font-display text-bone text-5xl">{t("legal.title")}</h1>
        </div>
      </section>

      {/* Veri sorumlusu */}
      <section className="border-sand/40 mx-auto max-w-7xl border-b px-6 py-10">
        <p className="text-taupe text-sm">
          <strong className="text-charcoal font-medium">Veri Sorumlusu / Data Controller:</strong>{" "}
          Manavgat Butik &nbsp;·&nbsp; {settings?.address ?? "Kumköy Mah., Manavgat / Antalya"}
          {settings?.phone && <>&nbsp;·&nbsp;{settings.phone}</>}
        </p>
      </section>

      {/* Disclaimer */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <div className="bg-linen border-sand text-taupe border px-6 py-4 text-xs leading-relaxed">
          {t("legal.disclaimer")}
        </div>
      </div>

      {/* Quick nav */}
      <nav className="mx-auto flex max-w-7xl flex-wrap gap-4 px-6 pt-6 pb-2">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="text-taupe hover:text-clay border-sand/40 border-b pb-0.5 text-xs tracking-widest uppercase transition-colors"
          >
            {t(`legal.${s.titleKey}` as Parameters<typeof t>[0])}
          </a>
        ))}
      </nav>

      {/* Legal sections */}
      <div className="mx-auto max-w-7xl space-y-16 px-6 pt-4 pb-24">
        {sections.map((s) => {
          const row = contentMap[s.dbKey];
          const body = row ? tContent(row.value, locale) || tContent(row.value, "tr") : "";

          return (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-display text-ink border-sand/40 mb-6 border-b pb-3 text-2xl">
                {t(`legal.${s.titleKey}` as Parameters<typeof t>[0])}
              </h2>
              <div className="prose prose-sm text-charcoal/80 max-w-none leading-relaxed whitespace-pre-wrap">
                {body || <span className="text-taupe italic">İçerik henüz girilmemiş.</span>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
