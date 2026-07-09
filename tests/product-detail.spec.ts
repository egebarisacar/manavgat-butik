/**
 * Ürün detay sayfası + TR-duyarsız arama + öne çıkanlar şeridi testleri
 * (bakım oturumu 2, 2026-07-06).
 *
 * Önizleme fixture'larına dayanır: keten-midi-elbise (CAT_ELBISE, ilgili ürün:
 * bohem-maxi-elbise) ve "Hasır Omuz Çantası" (TR-katlama araması için).
 *
 * FAZ 16 (16E) NOTU: bu dosyadaki tüm testler /tr sayfalarını hedefler;
 * context dili tr-TR'ye sabitlenerek AutoLocaleRedirect'in (varsayılan en-US
 * context'te /tr'yi /en'e atmasının) testleri kırması engellenir.
 */

import { test, expect } from "@playwright/test";

test.use({ locale: "tr-TR" });

test.describe("Ürün detay sayfası", () => {
  test("/tr/urun/keten-midi-elbise yüklenir: h1 + fiyat + JSON-LD", async ({ page }) => {
    const res = await page.goto("/tr/urun/keten-midi-elbise", { waitUntil: "domcontentloaded" });
    expect(res?.status() ?? 200).toBeLessThan(400);

    await expect(page.locator("h1")).toHaveText("Keten Midi Elbise");

    // JSON-LD Product şeması basılmış olmalı
    const jsonLd = page.locator('script[type="application/ld+json"]').first();
    const raw = await jsonLd.textContent();
    expect(raw, "JSON-LD script içeriği boş").toBeTruthy();
    const parsed = JSON.parse(raw ?? "{}") as { "@type"?: string; offers?: { price?: string } };
    expect(parsed["@type"]).toBe("Product");
    expect(parsed.offers?.price).toBe("1290");
  });

  test("Benzer parçalar bölümü aynı kategoriden ürün gösterir", async ({ page }) => {
    await page.goto("/tr/urun/keten-midi-elbise", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Benzer Parçalar" })).toBeVisible();
    // CAT_ELBISE'deki diğer ürün
    await expect(page.getByText("Bohem Maxi Elbise")).toBeVisible();
  });

  test("Karttan detaya gidilir (SSR anchor — hidrasyon gerektirmez)", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    const firstCard = page.locator('#koleksiyon a[href*="/urun/"]').first();
    await firstCard.click();
    await expect(page).toHaveURL(/\/tr\/urun\//);
    await expect(page.locator("h1")).toBeVisible();
  });
});

test.describe("Öne çıkanlar şeridi (preview: ilk 2 fixture ürünü)", () => {
  test("Ana sayfada Öne Çıkanlar başlığı görünür", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Öne Çıkanlar" })).toBeVisible();
  });
});

test.describe("TR-duyarsız arama (foldSearch)", () => {
  test('"hasir" araması "Hasır Omuz Çantası"nı bulur', async ({ page }) => {
    await page.goto("/tr", { waitUntil: "networkidle" });
    const input = page.locator('input[type="search"]');

    // K-11 hidrasyon deseni: onChange bağlanmadan yazılan metin filtre uygulamaz;
    // toPass ile yaz→bekle→doğrula döngüsü kurulur.
    await expect(async () => {
      await input.fill("");
      await input.fill("hasir");
      await expect(page.locator("#koleksiyon article")).toHaveCount(1, { timeout: 3000 });
    }).toPass({ timeout: 20000 });

    await expect(page.locator("#koleksiyon").getByText("Hasır Omuz Çantası")).toBeVisible();
  });
});
