"use client";

import { useState, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter, getPathname } from "@/i18n/navigation";
import { useSearchParams, useParams } from "next/navigation";
import { Menu, X, Search, ShoppingBag, ChevronDown } from "lucide-react";
import { routing } from "@/i18n/routing";
import { tContent } from "@/lib/i18n-content";
import { LOCALE_PREF_KEY } from "@/lib/geo-locale";

type Locale = (typeof routing.locales)[number];
// Typed pathnames defined in routing config — getPathname translates them per locale.
// routing.pathnames'ten türetilir; yeni sayfa eklenince liste otomatik güncel kalır.
type AppPathname = keyof typeof routing.pathnames;
const KNOWN_PATHNAMES = Object.keys(routing.pathnames) as AppPathname[];
const locales = routing.locales;

interface Category {
  id: string;
  slug: string;
  name: Record<string, string>;
}

interface HeaderProps {
  locale: string;
  shopierUrl?: string | null;
  categories?: Category[];
}

export function Header({ locale, shopierUrl, categories = [] }: HeaderProps) {
  const t = useTranslations();
  // A3 (K-4 fix): currentLocale tracks the live provider context, not just the initial RSC prop.
  // After A2 (locale prop added to NextIntlClientProvider), useLocale() is correct on every
  // soft navigation; used for active-state and Language display so they're reactive.
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useParams();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [aboutOpen, setAboutOpen] = useState(false);
  const [collOpen, setCollOpen] = useState(false);

  const aboutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const collTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // A2 (K-10 fix): tam sayfa yüklemesi — layout dahil TÜM ağaç yeni locale ile gelir.
  // router.replace yalnız sayfa RSC'sini yeniliyordu; layout locale'i bayatlıyordu.
  // getPathname: '/' ve '/hakkimizda' için locale'e göre çevrilmiş yol üretir;
  // diğer sayfalar için /<locale>/pathname kurgusu kullanılır.
  const switchLocale = (l: Locale) => {
    // Kullanıcı tercihi localStorage'a kaydet → geo-IP'yi ez (86.1/#1)
    try {
      localStorage.setItem(LOCALE_PREF_KEY, l);
    } catch {
      /* ignore */
    }
    const query = Object.fromEntries(searchParams.entries());
    const qs = new URLSearchParams(query).toString();
    // DİKKAT: pathnames config'li kurulumda usePathname() dinamik rotada ŞABLONU
    // döndürür ("/urun/[slug]", dolu hali değil) — şablon useParams değerleriyle
    // getPathname'de derlenir; aksi halde literal "/en/urun/[slug]" 404 üretir.
    const base = (KNOWN_PATHNAMES as string[]).includes(pathname)
      ? getPathname({
          href: { pathname, params: routeParams } as Parameters<typeof getPathname>[0]["href"],
          locale: l,
        })
      : `/${l}${pathname}`;
    // window.location.assign Next router'ı ATLAR (tam sayfa yükleme K-10 için şart)
    // → router'ın otomatik eklediği basePath'i (GH Pages alt yolu) elle ekleriz.
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    window.location.assign(basePath + base + (qs ? `?${qs}` : ""));
    setLangOpen(false);
    setOpen(false);
  };

  // K-3 fix: usePathname() from next-intl returns internal path without locale prefix
  const isAboutActive = pathname === "/hakkimizda";

  // Hover helpers — delay close to avoid flicker when moving to dropdown
  function openAbout() {
    if (aboutTimer.current) clearTimeout(aboutTimer.current);
    setAboutOpen(true);
  }
  function closeAbout() {
    aboutTimer.current = setTimeout(() => setAboutOpen(false), 120);
  }
  function openColl() {
    if (collTimer.current) clearTimeout(collTimer.current);
    setCollOpen(true);
  }
  function closeColl() {
    collTimer.current = setTimeout(() => setCollOpen(false), 120);
  }

  return (
    <header className="bg-bone/95 border-sand/40 sticky top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6">
        {/* Logo */}
        <Link
          href="/"
          locale={locale as Locale}
          className="font-display text-ink mr-auto text-xl tracking-wide"
        >
          Manavgat Butik
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* Koleksiyon — 46.1: split trigger: label=Link, chevron=button */}
          <div className="relative" onMouseEnter={openColl} onMouseLeave={closeColl}>
            <div className="flex items-center gap-0.5">
              <Link
                href="/"
                locale={locale as Locale}
                className={`text-xs tracking-widest uppercase transition-colors ${pathname === "/" ? "text-clay" : "text-charcoal hover:text-ink"}`}
              >
                {t("nav.shop")}
              </Link>
              <button
                onClick={() => setCollOpen((o) => !o)}
                aria-expanded={collOpen}
                aria-label="Alt menüyü aç"
                className={`p-0.5 transition-colors ${pathname === "/" ? "text-clay" : "text-charcoal hover:text-ink"}`}
              >
                <ChevronDown
                  size={11}
                  className={`transition-transform ${collOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {collOpen && (
              <div
                className="bg-bone border-sand absolute top-full left-0 mt-0 min-w-[400px] border shadow-sm"
                onMouseEnter={openColl}
                onMouseLeave={closeColl}
              >
                <div className="divide-sand/60 grid grid-cols-2 gap-0 divide-x p-6">
                  {/* Kadın column */}
                  <div className="pr-6">
                    <p className="text-taupe mb-3 text-[10px] tracking-widest uppercase">
                      {t("gender.kadin")}
                    </p>
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/?gender=kadin` as "/"}
                        locale={locale as Locale}
                        onClick={() => setCollOpen(false)}
                        className="text-taupe hover:text-clay text-xs tracking-widest uppercase transition-colors"
                      >
                        {t("gender.all")}
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/?gender=kadin&category=${cat.slug}` as "/"}
                          locale={locale as Locale}
                          onClick={() => setCollOpen(false)}
                          className="text-charcoal hover:text-clay text-xs tracking-widest uppercase transition-colors"
                        >
                          {tContent(cat.name, locale)}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Erkek column */}
                  <div className="pl-6">
                    <p className="text-taupe mb-3 text-[10px] tracking-widest uppercase">
                      {t("gender.erkek")}
                    </p>
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/?gender=erkek` as "/"}
                        locale={locale as Locale}
                        onClick={() => setCollOpen(false)}
                        className="text-taupe hover:text-clay text-xs tracking-widest uppercase transition-colors"
                      >
                        {t("gender.all")}
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/?gender=erkek&category=${cat.slug}` as "/"}
                          locale={locale as Locale}
                          onClick={() => setCollOpen(false)}
                          className="text-charcoal hover:text-clay text-xs tracking-widest uppercase transition-colors"
                        >
                          {tContent(cat.name, locale)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Hakkımızda — 46.1: split trigger: label=Link, chevron=button */}
          <div className="relative" onMouseEnter={openAbout} onMouseLeave={closeAbout}>
            <div className="flex items-center gap-0.5">
              <Link
                href="/hakkimizda"
                locale={locale as Locale}
                className={`text-xs tracking-widest uppercase transition-colors ${isAboutActive ? "text-clay" : "text-charcoal hover:text-ink"}`}
              >
                {t("nav.about")}
              </Link>
              <button
                onClick={() => setAboutOpen((o) => !o)}
                aria-expanded={aboutOpen}
                aria-label="Alt menüyü aç"
                className={`p-0.5 transition-colors ${isAboutActive ? "text-clay" : "text-charcoal hover:text-ink"}`}
              >
                <ChevronDown
                  size={11}
                  className={`transition-transform ${aboutOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {aboutOpen && (
              <div
                className="bg-bone border-sand absolute top-full right-0 mt-0 min-w-[160px] border shadow-sm"
                onMouseEnter={openAbout}
                onMouseLeave={closeAbout}
              >
                <Link
                  href="/hakkimizda"
                  locale={locale as Locale}
                  onClick={() => setAboutOpen(false)}
                  className="text-charcoal hover:bg-linen hover:text-clay block px-5 py-3 text-xs tracking-widest uppercase transition-colors"
                >
                  {t("nav.story")}
                </Link>
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={"/hakkimizda#iletisim" as any}
                  locale={locale as Locale}
                  onClick={() => setAboutOpen(false)}
                  className="text-charcoal hover:bg-linen hover:text-clay border-sand/40 block border-t px-5 py-3 text-xs tracking-widest uppercase transition-colors"
                >
                  {t("nav.contact")}
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Search toggle */}
          <button
            onClick={() => setSearch((s) => !s)}
            className="text-charcoal hover:text-ink transition-colors"
            aria-label="Ara"
          >
            {search ? <X size={18} /> : <Search size={18} />}
          </button>

          {/* Lang selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="text-charcoal hover:text-ink flex items-center gap-1 text-xs tracking-widest uppercase transition-colors"
              aria-expanded={langOpen}
              aria-label="Dil seçin"
              data-testid="lang-btn"
            >
              Language: {currentLocale.toUpperCase()} <ChevronDown size={12} />
            </button>
            {langOpen && (
              <div className="bg-bone border-sand absolute top-full right-0 mt-1 min-w-[80px] border shadow-sm">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLocale(l)}
                    data-umami-event="dil-degisimi"
                    data-umami-event-locale={l}
                    data-testid={`lang-option-${l}`}
                    className={`hover:bg-linen block w-full px-4 py-2 text-left text-xs tracking-widest uppercase transition-colors ${l === currentLocale ? "text-clay" : "text-charcoal"}`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Shopier desktop */}
          {shopierUrl && (
            <a
              href={shopierUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-ink hover:bg-ink hover:text-bone hidden items-center gap-1.5 border px-4 py-2 text-xs tracking-widest uppercase transition-colors md:flex"
            >
              <ShoppingBag size={13} />
              {t("shop.cta")}
            </a>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="text-charcoal hover:text-ink md:hidden"
            aria-label="Menü"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {search && (
        <div className="border-sand/40 bg-bone border-t">
          <div className="mx-auto max-w-7xl px-6 py-3">
            <input
              autoFocus
              type="search"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                e.preventDefault();
                const qs = searchVal.trim() ? `?q=${encodeURIComponent(searchVal.trim())}` : "";
                router.push(("/" + qs) as "/");
                setSearch(false);
                setSearchVal("");
              }}
              placeholder={t("search.placeholder")}
              className="text-ink placeholder-taupe border-sand focus:border-clay w-full border-b bg-transparent pb-2 text-sm focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {open && (
        <nav className="border-sand/40 bg-bone border-t md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6">
            {/* Koleksiyon — mobile: flat links */}
            <div>
              <p className="text-charcoal hover:text-ink mb-2 text-xs tracking-widest uppercase">
                {t("nav.shop")}
              </p>
              <div className="flex flex-col gap-2 pl-3">
                <Link
                  href={`/?gender=kadin` as "/"}
                  locale={locale as Locale}
                  onClick={() => setOpen(false)}
                  className="text-taupe hover:text-clay text-xs tracking-widest uppercase"
                >
                  {t("gender.kadin")}
                </Link>
                <Link
                  href={`/?gender=erkek` as "/"}
                  locale={locale as Locale}
                  onClick={() => setOpen(false)}
                  className="text-taupe hover:text-clay text-xs tracking-widest uppercase"
                >
                  {t("gender.erkek")}
                </Link>
                <Link
                  href="/"
                  locale={locale as Locale}
                  onClick={() => setOpen(false)}
                  className="text-taupe hover:text-clay text-xs tracking-widest uppercase"
                >
                  {t("gender.all")}
                </Link>
              </div>
            </div>

            {/* Hakkımızda — mobile: flat links */}
            <div>
              <p className="text-charcoal mb-2 text-xs tracking-widest uppercase">
                {t("nav.about")}
              </p>
              <div className="flex flex-col gap-2 pl-3">
                <Link
                  href="/hakkimizda"
                  locale={locale as Locale}
                  onClick={() => setOpen(false)}
                  className="text-taupe hover:text-clay text-xs tracking-widest uppercase"
                >
                  {t("nav.story")}
                </Link>
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={"/hakkimizda#iletisim" as any}
                  locale={locale as Locale}
                  onClick={() => setOpen(false)}
                  className="text-taupe hover:text-clay text-xs tracking-widest uppercase"
                >
                  {t("nav.contact")}
                </Link>
              </div>
            </div>

            {shopierUrl && (
              <a
                href={shopierUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal hover:text-ink text-xs tracking-widest uppercase"
              >
                {t("shop.cta")}
              </a>
            )}

            {/* Mobile lang switcher */}
            <div className="border-sand/40 border-t pt-2">
              <p className="text-taupe mb-2 text-[10px] tracking-widest uppercase">Language:</p>
              <div className="flex gap-4">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLocale(l)}
                    data-testid={`lang-option-${l}-m`}
                    className={`text-xs tracking-widest uppercase ${l === locale ? "text-clay" : "text-charcoal hover:text-ink"}`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
