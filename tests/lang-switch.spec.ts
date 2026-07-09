/**
 * 52 (B2/B3/B4) — Dil değiştirici testleri — YENİDEN YAZILDI
 *
 * K-8 FIX: body.textContent() RSC script verisini de içeriyordu; Next.js her
 * sayfaya gömdüğü 404 şablonu ("this page could not be found") hep oradaydı →
 * false positive. Yeni testler page.locator('main').not.toContainText() kullanır:
 * Playwright'ın toContainText() innerText'i okur, <script> verisi görünmez.
 *
 * K-9 FIX: aria-label / button:has-text seçicileri masaüstü+mobil çakışmasından
 * 30 sn timeout üretiyordu. Yeni seçiciler: data-testid (B1'de Header'a eklendi).
 *
 * B2 NEGATİF TEST: /de/en gibi gerçek 404 URL'sinde assertion doğru yanar.
 *
 * B4 K-10 REGRESYON: tr→en geçişi sonrası layout katmanı da EN olmalı
 * (header "Collection" görmeli; router.replace yerine window.location.assign —
 * A2 fix; bu test A2 olmadan KIRMIZI yanar).
 *
 * FAZ 16 (16E) NOTU: AutoLocaleRedirect artık varsayılan en-US Playwright
 * context'inde /tr → /en'e sessizce yönlendirir. Bu dosyadaki testler ya
 * context dilini tr-TR'ye sabitler (test.use) ya da goto ÖNCESİ
 * localStorage.mb_locale_pref'i tohumlar (addInitScript) — pref bekçisi
 * navigator'dan önceliklidir, otomatik yönlendirmeyi devre dışı bırakır.
 */

import { test, expect, type Page } from "@playwright/test";

// B1: data-testid seçicileri — K-9 kırılganlığını giderir
const LANG_BTN = '[data-testid="lang-btn"]';
const langOpt = (l: string) => `[data-testid="lang-option-${l}"]`;

// Sayfa geçerlilik yardımcısı — RSC verisi dahil etmez (K-8 fix)
// innerText tabanlı toContainText, <script> tag içeriğini görmez.
async function assertValidPage(page: Page) {
  await expect(page.locator("main h1, main h2").first()).toBeVisible({ timeout: 5000 });
  await expect(page.locator("main")).not.toContainText("could not be found");
}

// K-11 deseni (Hakkımızda testiyle aynı): domcontentloaded sonrası hydration
// bitmemişse onClick bağlanmamış butona tıklamak dropdown'ı açmaz → timeout.
// click+waitForSelector çifti toPass ile retry edilir.
async function openLangMenuAndPick(page: Page, locale: string) {
  await expect(async () => {
    await page.click(LANG_BTN);
    await page.waitForSelector(langOpt(locale), { state: "visible", timeout: 2000 });
  }).toPass({ timeout: 10000 });
  await page.click(langOpt(locale));
}

// ── Adım grubu A: Ardışık geçişler ───────────────────────────────────────────

test.describe("Dil değiştirici — Header tıklama (K-4 + K-10 regresyon)", () => {
  // 16E: bu bloktaki her test /tr'den başlar — context dilini tr-TR'ye
  // sabitleyerek AutoLocaleRedirect'in ilk goto'yu /en'e atmasını engelliyoruz.
  // Sonraki geçişler switchLocale'in kendi mb_locale_pref yazımıyla korunur.
  test.use({ locale: "tr-TR" });

  test("tr → en → de ardışık geçişler 404 üretmez", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/tr/);

    // tr → en
    await openLangMenuAndPick(page, "en");
    await page.waitForURL(/\/en(?:\/|$|\?)/, { timeout: 8000 });
    expect(page.url()).toMatch(/\/en(?:\/|$|\?)/);
    await assertValidPage(page);

    // en → de  (K-4 regresy: /de/en üretilirdi)
    await openLangMenuAndPick(page, "de");
    await page.waitForURL(/\/de(?:\/|$|\?)/, { timeout: 8000 });
    expect(page.url()).not.toMatch(/\/de\/en/); // K-4 regresyon guard
    expect(page.url()).toMatch(/\/de(?:\/|$|\?)/);
    await assertValidPage(page);

    // de → ru  (üçüncü ardışık geçiş)
    await openLangMenuAndPick(page, "ru");
    await page.waitForURL(/\/ru(?:\/|$|\?)/, { timeout: 8000 });
    expect(page.url()).toMatch(/\/ru(?:\/|$|\?)/);
    await assertValidPage(page);
  });

  test("Hakkımızda sayfasında dil değişimi — URL doğru", async ({ page }) => {
    // NOT (2026-07-06): /en/about gibi dil-başına path'ler GH Pages statik
    // sunucuda middleware olmadığı için canlıda 404 üretiyordu → routing.ts'te
    // tüm diller /hakkimizda'ya birleştirildi; test yeni davranışı doğrular.
    await page.goto("/tr/hakkimizda", { waitUntil: "domcontentloaded" });

    // K-11 fix: Hakkımızda sayfası anasayfadan ağır (daha fazla RSC bileşeni).
    // domcontentloaded sonrası React hydration bitmemiş olabilir; onClick henüz
    // bağlanmamış düğmeye tıklamak dropdown'ı açmaz → 5 sn timeout'a yol açar.
    // Çözüm: click+waitForSelector çiftini toPass ile retry'a bırak (10 sn içinde).
    await expect(async () => {
      await page.click(LANG_BTN);
      await page.waitForSelector(langOpt("en"), { state: "visible", timeout: 2000 });
    }).toPass({ timeout: 10000 });
    await page.click(langOpt("en"));
    await page.waitForURL(/\/en\/hakkimizda/, { timeout: 8000 });
    expect(page.url()).toMatch(/\/en\/hakkimizda/);
    await assertValidPage(page);

    await expect(async () => {
      await page.click(LANG_BTN);
      await page.waitForSelector(langOpt("de"), { state: "visible", timeout: 2000 });
    }).toPass({ timeout: 10000 });
    await page.click(langOpt("de"));
    await page.waitForURL(/\/de\/hakkimizda/, { timeout: 8000 });
    expect(page.url()).toMatch(/\/de\/hakkimizda/);
    await assertValidPage(page);
  });

  test("Ürün detay sayfasında dil değişimi — şablon URL regresyonu", async ({ page }) => {
    // REGRESYON (2026-07-06): pathnames config'li usePathname() dinamik rotada
    // "/urun/[slug]" ŞABLONUNU döndürür; switchLocale şablonu literal basıp
    // /en/urun/[slug] 404'üne düşüyordu. Fix: getPathname + useParams derlemesi.
    await page.goto("/tr/urun/keten-midi-elbise", { waitUntil: "domcontentloaded" });

    await openLangMenuAndPick(page, "en");
    await page.waitForURL(/\/en\/urun\/keten-midi-elbise/, { timeout: 8000 });
    expect(page.url()).not.toContain("[slug]");
    await assertValidPage(page);

    await openLangMenuAndPick(page, "de");
    await page.waitForURL(/\/de\/urun\/keten-midi-elbise/, { timeout: 8000 });
    expect(page.url()).not.toContain("[slug]");
    await assertValidPage(page);
  });

  // B4 — K-10 regresyon testi (layout katmanı tazeleme)
  // A2 fix (window.location.assign) OLMADAN KIRMIZI yanar:
  // layout RSC yenilenmez → header hâlâ Türkçe nav gösterir.
  test("B4 — K-10: tr→en sonrası layout katmanı EN olmalı", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });

    // K-11 deseni: bu test daha önce elle click+waitForSelector yapıyordu
    // (hydration bitmeden tıklama → dropdown açılmadan 5sn timeout, Faz 16
    // TEST_P koşusunda kırmızı yandı) — dosyanın diğer testleriyle tutarlı
    // olarak toPass retry helper'ına taşındı.
    await openLangMenuAndPick(page, "en");
    await page.waitForURL(/\/en(?:\/|$|\?)/, { timeout: 8000 });

    // Tam sayfa yüklemesi (A2) sayesinde header nav EN locale ile gelir
    await expect(page.locator("header")).not.toContainText("Koleksiyon"); // TR nav.shop
    await expect(page.locator("header")).toContainText("Collection"); // EN nav.shop
    // Lang butonu doğru locale'i yansıtıyor
    await expect(page.locator(LANG_BTN)).toContainText("EN");
  });
});

// ── Adım grubu B: URL doğrulama + negatif test (K-8) ────────────────────────

test.describe("Dil değiştirici — URL doğrulama + B2 negatif kanıt", () => {
  const PAGES = [
    { name: "Anasayfa", trPath: "/tr" },
    { name: "Hakkımızda", trPath: "/tr/hakkimizda" },
  ];

  for (const pg of PAGES) {
    test(`${pg.name}: tüm dillere doğrudan geçiş 200 döndürür`, async ({ page: pw }) => {
      for (const locale of ["tr", "en", "de", "ru", "uk"] as const) {
        const targetPath = pg.trPath.replace("/tr", `/${locale}`);
        // 16E: her iterasyonda hedef locale'i pref olarak tohumla — böylece
        // AutoLocaleRedirect hiç devreye girmez, test her dilin KENDİ sayfasını
        // (bir öncekine bounce olmadan) doğrular.
        await pw.addInitScript((loc) => {
          try {
            localStorage.setItem("mb_locale_pref", loc);
          } catch {
            /* ignore */
          }
        }, locale);
        const response = await pw.goto(targetPath, { waitUntil: "domcontentloaded" });
        expect(
          response?.status() ?? 200,
          `${pg.name} → /${locale} HTTP 4xx/5xx olmamalı`,
        ).toBeLessThan(400);

        // K-8 fix: RSC verisi içermeyen innerText tabanlı kontrol
        await expect(
          pw.locator("main"),
          `${pg.name} → /${locale} 404 içermemeli`,
        ).not.toContainText("could not be found");
      }
    });
  }

  // B2 negatif kanıt: assertion mantığı gerçek 404'ü doğru yakalar.
  // Bu test K-8 fix'inin tersini kanıtlar: gerçek 404 URL'sinde body
  // "not found" içerir, yani NOT toContainText assertion'ı anlamlıdır.
  // (body.textContent() ile aynı URL "not found" üretirdi ama false-positive
  // olduğu için 'main' üzerinden kullandık; negatif test body ile yapılır
  // çünkü Next.js 404'te main elementi olmayabilir.)
  test("B2 — gerçek 404 (/de/en) assertion doğru yakalar", async ({ page }) => {
    // 16E: "de" segmenti geçerli bir locale olduğundan [locale]/layout.tsx render
    // olur ve AutoLocaleRedirect mount edilir — pref="de" tohumlayıp saf 404
    // davranışını (bounce'suz) doğruluyoruz.
    await page.addInitScript(() => {
      try {
        localStorage.setItem("mb_locale_pref", "de");
      } catch {
        /* ignore */
      }
    });
    await page.goto("/de/en", { waitUntil: "domcontentloaded" });
    // K-15 fix: Next.js 404 sayfası "could not be found" içerir (case-insensitive)
    await expect(page.locator("body")).toContainText(/could not be found/i);
  });
});
